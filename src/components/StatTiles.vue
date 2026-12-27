<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { clamp, reducedMotion } from "../lib/ui.js";
const props = defineProps({ items: { type: Array, required: true } }); // [{ value, label, prefix, suffix }]

const progress = ref(1), root = ref(null);
const show = v => { const n = v * progress.value; return Number.isInteger(v) ? Math.round(n).toLocaleString("en-US") : n.toFixed(1); };
let io, frame;
onMounted(() => {
  if (reducedMotion()) return;
  progress.value = 0;
  io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const start = performance.now();
    const tick = now => { const k = clamp((now - start) / 1400); progress.value = 1 - (1 - k) ** 4; if (k < 1) frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
  });
  io.observe(root.value);
});
onBeforeUnmount(() => { io?.disconnect(); cancelAnimationFrame(frame); });
</script>

<template>
  <div ref="root" v-rv class="rv tiles" style="--d: 0.2s">
    <div v-for="s in props.items" :key="s.label" class="tile"><b>{{ s.prefix }}{{ show(s.value) }}<small v-if="s.suffix">{{ s.suffix }}</small></b><span class="mono">{{ s.label }}</span></div>
  </div>
</template>
