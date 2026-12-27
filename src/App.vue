<script setup>
import SiteNav from "./components/SiteNav.vue";
import SiteFooter from "./components/SiteFooter.vue";
import SearchPalette from "./components/SearchPalette.vue";
import { ui } from "./lib/ui.js";
</script>

<template>
  <a class="skip" href="#main">Skip to Content</a>
  <SiteNav />
  <main id="main" tabindex="-1">
    <RouterView v-slot="{ Component, route }">
      <div :key="route.path"><component :is="Component" /></div>
    </RouterView>
  </main>
  <SiteFooter />
  <SearchPalette />
  <div class="toast" :class="{ on: ui.toast }" role="status" aria-live="polite">{{ ui.toast }}</div>
</template>
