<script setup>
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { content } from "../content.js";
import { toggleTheme, ui, useScroll } from "../lib/ui.js";
import { NAV_LEFT, NAV_RIGHT } from "./nav.js";

const P = content.profile, words = P.name.split(" ");
const first = words.slice(0, -1).join(" "), last = words.at(-1);
const route = useRoute(), menuOpen = ref(false), hidden = ref(false), progress = ref(0);
const current = computed(() => "/" + route.path.split("/")[1]);
watch(() => route.fullPath, () => { menuOpen.value = false; hidden.value = false; });

let lastY = 0;
useScroll(vh => {
  const y = scrollY, max = document.documentElement.scrollHeight - vh;
  progress.value = max > 0 ? y / max : 0;
  if (y > 300 && y > lastY + 6 && !menuOpen.value) hidden.value = true;
  else if (y < lastY - 6 || y < 300) hidden.value = false;
  lastY = y;
});
</script>

<template>
  <div class="progress" :style="{ transform: `scaleX(${progress})` }"></div>
  <header class="nav" :class="{ 'is-hidden': hidden }">
    <nav class="nav__side nav__side--l" aria-label="Primary">
      <RouterLink v-for="[to, name] in NAV_LEFT" :key="to" :to="to" :class="{ 'is-active': current === to }">{{ name }}</RouterLink>
    </nav>
    <RouterLink to="/" class="nav__logo" :aria-label="`${P.name}, home`">
      <span class="logo-mark">{{ P.initials }}</span><span class="nav__name">{{ first }} <b>{{ last }}</b></span>
    </RouterLink>
    <div class="nav__right">
      <nav class="nav__side nav__side--r" aria-label="Secondary">
        <RouterLink v-for="[to, name] in NAV_RIGHT" :key="to" :to="to" :class="{ 'is-active': current === to }">{{ name }}</RouterLink>
      </nav>
      <div class="nav__actions">
        <RouterLink to="/#contact" class="btn btn--cy btn--sm nav__cta">Let's talk <span class="arr">↗</span></RouterLink>
        <button id="cmdOpen" class="iconbtn" aria-label="Search the site (Ctrl K)" title="Search  ⌘K" @click="ui.searchOpen = true">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        </button>
        <button class="iconbtn" aria-label="Toggle dark mode" @click="toggleTheme">
          <svg class="i-sun" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          <svg class="i-moon" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
        </button>
        <button class="iconbtn nav__burger" aria-label="Menu" :aria-expanded="menuOpen" aria-controls="mnav" @click="menuOpen = !menuOpen"><span></span><span></span></button>
      </div>
    </div>
  </header>
  <div id="mnav" class="mnav" :class="{ 'is-open': menuOpen }" :inert="!menuOpen">
    <RouterLink v-for="[to, name] in [...NAV_LEFT, ...NAV_RIGHT]" :key="to" :to="to">{{ name }}</RouterLink>
    <RouterLink to="/#contact" class="mnav__cta">Let's talk ↗</RouterLink>
  </div>
</template>
