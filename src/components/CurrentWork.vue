<script setup>
// Tabs that advance on their own until the visitor picks one.
import { onBeforeUnmount, onMounted, ref } from "vue";
import { content } from "../content.js";
import { reducedMotion } from "../lib/ui.js";
import InlineText from "./InlineText.js";

const N = content.now, HOLD = 7000, current = ref(0), auto = ref(false), root = ref(null);
let timer, picked = false, io;
const stop = () => { clearInterval(timer); timer = null; auto.value = false; };
const pick = i => { picked = true; stop(); current.value = i; };
onMounted(() => {
  if (reducedMotion()) return;
  io = new IntersectionObserver(([e]) => {
    if (picked) return;
    if (!e.isIntersecting) return stop();
    if (!timer) { auto.value = true; timer = setInterval(() => (current.value = (current.value + 1) % N.tabs.length), HOLD); }
  }, { threshold: 0.3 });
  io.observe(root.value);
});
onBeforeUnmount(() => { stop(); io?.disconnect(); });
</script>

<template>
  <section id="now" ref="root" class="now">
    <div class="now__inner wrap">
      <div class="now__text">
        <h2 v-rv class="rv h-xl">{{ N.title }}</h2>
        <p v-rv class="rv now__p">{{ N.text }}</p>
        <div v-rv class="rv now__cta">
          <SmartLink class="btn btn--cy btn--lg" :href="N.primary.href">{{ N.primary.label }} <span class="arr">→</span></SmartLink>
          <SmartLink class="link-ul" :href="N.secondary.href">{{ N.secondary.label }} ↗</SmartLink>
        </div>
      </div>
      <div v-rv class="rv now__term">
        <div id="tabs" class="tabs" :class="{ 'is-auto': auto }" role="tablist" :style="{ '--tab-ms': `${HOLD}ms` }">
          <button v-for="(t, i) in N.tabs" :key="t.name" class="tab" :class="{ 'is-on': i === current }" role="tab" :aria-selected="i === current" @click="pick(i)"><b>{{ t.name }}</b></button>
        </div>
        <ol id="flow" :key="current" class="flow"><li v-for="(s, i) in N.tabs[current].steps" :key="s" :style="{ '--i': i }">{{ s }}</li></ol>
        <p class="term__cap"><InlineText :text="N.tabs[current].caption" /></p>
      </div>
    </div>
  </section>
</template>
