<script setup>
// The paper network beside each page title. Dots fly out to their rings, turn slowly, lean towards the pointer,
// and name their paper on hover. Decorative: every paper is also listed on the Research page.
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { paperLayout } from "../lib/paperLayout.js";
import { reducedMotion } from "../lib/ui.js";

const C = 320, { nodes, links } = paperLayout(), router = useRouter();
const start = nodes.map(n => ({ x: n.x, y: n.y })), lineStart = links.map(([a, b]) => ({ x1: a.x, y1: a.y, x2: b.x, y2: b.y }));
const svg = ref(null), dotEls = ref([]), lineEls = ref([]), tip = ref(null);
let frame, io, visible = false, began, last, turn = 0, pointer = null;

function draw(now) {
  began ??= now;
  const t = (now - began) / 1000, dt = Math.min(50, now - (last ?? now));
  last = now;
  if (!tip.value) turn += dt * 0.00004; // stop turning while a paper is being read
  nodes.forEach((n, i) => {
    const k = 1 - (1 - Math.min(1, Math.max(0, (t - i * 0.014) / 1.2))) ** 4, a = n.a + turn - (1 - k) * 1.4, r = n.r * k;
    n.x = C + Math.cos(a) * r; n.y = C + Math.sin(a) * r;
    if (pointer) {
      const dx = pointer.x - n.x, dy = pointer.y - n.y, d = Math.hypot(dx, dy);
      if (d < 130) { const pull = 0.24 * (1 - d / 130); n.x += dx * pull; n.y += dy * pull; }
    }
    dotEls.value[i].setAttribute("transform", `translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})`);
  });
  links.forEach(([a, b], i) => { const l = lineEls.value[i]; l.setAttribute("x1", a.x); l.setAttribute("y1", a.y); l.setAttribute("x2", b.x); l.setAttribute("y2", b.y); });
  if (visible) frame = requestAnimationFrame(draw);
}
function onMove(e) {
  const r = svg.value.getBoundingClientRect();
  pointer = { x: ((e.clientX - r.left) / r.width) * 640, y: ((e.clientY - r.top) / r.height) * 640 };
}
function show(i, e) {
  const box = svg.value.parentElement.getBoundingClientRect(), p = nodes[i].p;
  const x = e.clientX - box.left, y = e.clientY - box.top;
  const style = x + 300 < box.width ? { left: `${x - 24}px` } : { right: `${Math.max(16, box.width - x - 24)}px` };
  style[y > box.height / 2 ? "bottom" : "top"] = `${y > box.height / 2 ? box.height - y + 20 : y + 20}px`;
  tip.value = { i, title: p.title, venue: `${p.venue}, ${p.year}`, style };
}
onMounted(() => {
  if (reducedMotion()) return;
  io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !visible) { visible = true; last = undefined; frame = requestAnimationFrame(draw); }
    visible = e.isIntersecting;
  });
  io.observe(svg.value);
});
onBeforeUnmount(() => { visible = false; cancelAnimationFrame(frame); io?.disconnect(); });
</script>

<template>
  <svg ref="svg" class="phero__art" viewBox="0 0 640 640" aria-hidden="true" @pointermove="onMove" @pointerleave="pointer = tip = null">
    <circle class="phero__area" cx="320" cy="320" r="318" />
    <circle v-for="r in [198, 246, 294]" :key="r" class="phero__ring" cx="320" cy="320" :r="r" />
    <line v-for="(l, i) in lineStart" :key="i" ref="lineEls" class="map__ln" v-bind="l" />
    <g v-for="(n, i) in nodes" :key="n.p.id" ref="dotEls" class="map__n" :class="[`g-${n.field}`, { 'is-on': tip?.i === i }]" :transform="`translate(${start[i].x} ${start[i].y})`" @pointerenter="show(i, $event)" @pointerleave="tip = null" @click="router.push(`/research#p-${n.p.id}`)">
      <circle class="map__hit" r="18" /><circle class="map__dot" :r="n.size" />
    </g>
  </svg>
  <p v-if="tip" class="phero__tip" aria-hidden="true" :style="tip.style"><b>{{ tip.title }}</b>{{ tip.venue }}</p>
</template>
