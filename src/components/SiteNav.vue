<script setup>
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { content } from "../content.js";
import { toggleTheme, ui } from "../lib/ui.js";
import { NAV } from "./nav.js";

const route = useRoute(), menuOpen = ref(false);
const current = computed(() => "/" + route.path.split("/")[1]);
watch(() => route.fullPath, () => (menuOpen.value = false));
</script>

<template>
  <header class="nav navy">
    <div class="wrap nav__in">
      <RouterLink to="/" class="nav__name">{{ content.profile.name }}</RouterLink>
      <nav id="menu" class="nav__links" :class="{ 'is-open': menuOpen }" aria-label="Main">
        <RouterLink v-for="[to, name] in NAV" :key="to" :to="to" :class="{ 'is-active': current === to }">{{ name }}</RouterLink>
        <RouterLink to="/#contact" class="nav__contact">Contact</RouterLink>
      </nav>
      <div class="nav__tools">
        <button id="cmdOpen" class="iconbtn" aria-label="Search the site" title="Search (Ctrl K or ⌘K)" @click="ui.searchOpen = true">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        </button>
        <button class="iconbtn" aria-label="Switch between light and dark" title="Light or Dark" @click="toggleTheme">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5" /><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" /></svg>
        </button>
        <button class="nav__menu" :aria-expanded="menuOpen" aria-controls="menu" @click="menuOpen = !menuOpen">{{ menuOpen ? "Close" : "Menu" }}</button>
      </div>
    </div>
  </header>
</template>
