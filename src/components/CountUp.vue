<script setup>
// Counts up to the number inside a value such as "£300K" or "61.1" the first time it is seen.
import { onBeforeUnmount, onMounted, ref } from "vue";
import { reducedMotion } from "../lib/ui.js";
const props = defineProps({ value: { type: String, required: true } });
const shown = ref(props.value), el = ref(null), [, before, number, after] = props.value.match(/^(\D*)([\d.]+)(.*)$/) || [];
let io, frame;
onMounted(() => {
  if (!number || reducedMotion()) return;
  const digits = (number.split(".")[1] || "").length;
  io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    let began;
    const tick = now => {
      began ??= now;
      const k = Math.min(1, (now - began) / 1500);
      shown.value = k < 1 ? before + (number * (1 - (1 - k) ** 4)).toFixed(digits) + after : props.value;
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  });
  io.observe(el.value);
});
onBeforeUnmount(() => { io?.disconnect(); cancelAnimationFrame(frame); });
</script>

<template><b ref="el">{{ shown }}</b></template>
