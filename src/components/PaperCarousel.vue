<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { pubs, typeLabel } from "../lib/publications.js";
import { pad2 } from "../lib/ui.js";
defineProps({ title: String });

const papers = pubs.filter(p => p.card), track = ref(null), bar = ref({ width: "20%" }), dragging = ref(false);
const venue = p => p.venue.split(",")[0].replace(/^IEEE Transactions on /, "IEEE T-");
const move = dir => track.value.scrollBy({ left: dir * (track.value.querySelector(".rcard").offsetWidth + 22), behavior: "smooth" });
function update() {
  const el = track.value, share = el.clientWidth / el.scrollWidth, max = el.scrollWidth - el.clientWidth;
  bar.value = { width: `${share * 100}%`, transform: `translateX(${max > 0 ? (el.scrollLeft / max) * (1 / share - 1) * 100 : 0}%)` };
}
// drag with the mouse; a drag must not count as a click
let from = null, moved = false;
const down = e => { if (e.pointerType === "mouse") { from = { x: e.clientX, left: track.value.scrollLeft }; moved = false; } };
const drag = e => { if (!from) return; const dx = e.clientX - from.x; if (Math.abs(dx) > 5) moved = dragging.value = true; if (moved) track.value.scrollLeft = from.left - dx; };
const up = () => { from = null; dragging.value = false; };
const click = e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
onMounted(() => { update(); addEventListener("resize", update); addEventListener("pointermove", drag); addEventListener("pointerup", up); });
onBeforeUnmount(() => { removeEventListener("resize", update); removeEventListener("pointermove", drag); removeEventListener("pointerup", up); });
</script>

<template>
  <div class="wrap sec-top">
    <h2 v-rv class="rv h-xl">{{ title }}</h2>
    <div v-rv class="rv car-ctrl">
      <button class="roundbtn" aria-label="Previous papers" @click="move(-1)">←</button>
      <button class="roundbtn" aria-label="Next papers" @click="move(1)">→</button>
    </div>
  </div>
  <div ref="track" class="carousel" :class="{ 'is-drag': dragging }" @scroll.passive="update" @pointerdown="down" @click.capture="click" @dragstart.prevent>
    <div class="carousel__track">
      <RouterLink v-for="(p, i) in papers" :key="p.id" class="rcard" :class="`rcard--${p.card.color}`" :to="`/research#p-${p.id}`">
        <div class="rcard__media">
          <span class="rcard__circ"></span><span class="rcard__pill">{{ venue(p) }}</span><span class="rcard__no">{{ pad2(i + 1) }}</span>
          <span class="rcard__big">{{ p.card.short }}</span><span class="rcard__year">{{ p.year }}</span>
        </div>
        <div class="rcard__body">
          <h3>{{ p.card.line }}</h3>
          <p class="rcard__venue"><template v-if="p.q"><b>{{ p.q }}</b> · </template><template v-if="p.ifv">IF {{ p.ifv }} · </template>{{ p.award ? `★ ${p.award}` : typeLabel[p.type] }}</p>
          <div class="rcard__foot"><span class="mono">{{ (p.tags || []).slice(0, 3).join(" · ") }}</span><span class="rcard__go">↗</span></div>
        </div>
      </RouterLink>
      <RouterLink class="rcard rcard--more" to="/research">
        <span class="rcard__morenum">{{ pubs.length }}</span><span class="rcard__moretxt">papers in total.<br /><b>See them all →</b></span>
      </RouterLink>
    </div>
  </div>
  <div class="wrap"><div class="car-progress"><span :style="bar"></span></div></div>
</template>
