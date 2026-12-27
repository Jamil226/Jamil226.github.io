<script setup>
// Experience list next to a map that follows the role being read.
import { computed, ref } from "vue";
import { content } from "../content.js";
import { pad2, reducedMotion, useScroll } from "../lib/ui.js";

const E = content.experience, places = content.journey.places, H = 62.5;
const used = [...new Set(E.map(e => e.place))].filter(p => places[p]);
const span = key => { const v = used.map(p => places[p][key]); return [Math.min(...v), Math.max(...v)]; };
const [la0, la1] = span("lat"), [lo0, lo1] = span("lon");
const pos = name => { const p = places[name]; return { x: 17 + ((p.lon - lo0) / (lo1 - lo0 || 1)) * 66, y: 20 + ((la1 - p.lat) / (la1 - la0 || 1)) * 60 }; };
const pins = used.map(name => {
  const a = pos(name);
  // where pins sit close together, the upper one gets its label above
  const crowded = used.some(o => { const b = pos(o); return o !== name && Math.abs(a.x - b.x) < 14 && Math.abs(a.y - b.y) < 22 && b.y > a.y; });
  return { name, city: places[name].city || name, up: crowded, l: a.x < 30, style: { left: `${a.x}%`, top: `${a.y}%` } };
});
const route = [];
E.map((e, i) => ({ place: e.place, i })).reverse().forEach(s => { if (route.at(-1)?.place !== s.place) route.push(s); });
const drawn = new Set();
const arcs = route.slice(1).map((s, k) => {
  const key = [route[k].place, s.place].sort().join("|"), again = drawn.has(key); drawn.add(key);
  const a = pos(route[k].place), b = pos(s.place), ay = (a.y * H) / 100, by = (b.y * H) / 100;
  const top = Math.min(ay, by) - Math.abs(b.x - a.x) * 0.25 - (again ? 8 : 3);
  return { to: s.i, d: `M${a.x} ${ay} Q${(a.x + b.x) / 2} ${top} ${b.x} ${by}` };
});

const active = ref(0), stepEls = ref([]);
const place = computed(() => places[E[active.value].place] || {});
const label = computed(() => `${place.value.city || E[active.value].place}${place.value.lat != null ? ` · ${place.value.lat.toFixed(2)}°, ${place.value.lon.toFixed(2)}°` : ""}`);
const wide = () => innerWidth > 960;
useScroll(vh => {
  if (!wide()) return;
  let i = 0;
  stepEls.value.forEach((el, j) => { if (el.getBoundingClientRect().top < vh * 0.5) i = j; });
  active.value = i;
});
function jump(i) {
  if (wide()) scrollTo({ top: stepEls.value[i].getBoundingClientRect().top + scrollY - innerHeight * 0.4, behavior: reducedMotion() ? "auto" : "smooth" });
}
</script>

<template>
  <div class="journey">
    <div class="journey__list">
      <h2 v-rv class="rv h-xl">{{ content.journey.title }}</h2>
      <ol class="steps">
        <li v-for="(j, i) in E" :key="j.role + j.start" ref="stepEls" class="jstep" :class="{ 'is-on': i === active }">
          <button class="jstep__h" @click="jump(i)"><span class="jstep__n">{{ pad2(i + 1) }}</span><span class="jstep__r">{{ j.role }}</span><span class="jstep__p">{{ j.period }}</span></button>
          <div class="jstep__b"><div><p class="jstep__org">{{ j.org }}</p><ul><li v-for="p in j.points" :key="p">{{ p }}</li></ul></div></div>
        </li>
      </ol>
    </div>
    <div class="journey__stage" aria-hidden="true"><div class="stage">
      <span class="stage__year">{{ E[active].start }}</span>
      <div class="stage__card">
        <div class="globe">
          <svg :viewBox="`0 0 100 ${H}`" preserveAspectRatio="none"><path v-for="a in arcs" :key="a.to" class="route" :class="{ done: a.to >= active }" :d="a.d" /></svg>
          <span v-for="p in pins" :key="p.name" class="gpin" :class="{ up: p.up, l: p.l, on: p.name === E[active].place }" :style="p.style"><i></i><span>{{ p.city }}</span></span>
        </div>
        <div class="stage__meta mono"><span>{{ label }}</span><span>{{ E[active].kind }}</span></div>
      </div>
    </div></div>
  </div>
</template>
