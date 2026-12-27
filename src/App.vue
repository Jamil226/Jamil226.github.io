<script setup>
import { onMounted } from "vue";
import SiteNav from "./components/SiteNav.vue";
import SiteFooter from "./components/SiteFooter.vue";
import SearchPalette from "./components/SearchPalette.vue";
import { ui } from "./lib/ui.js";

onMounted(async () => {
  await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]);
  document.body.classList.add("is-ready");
});
</script>

<template>
  <a class="skip" href="#main">Skip to content</a>
  <SiteNav />
  <main id="main" tabindex="-1">
    <RouterView v-slot="{ Component, route }">
      <div :key="route.path" class="page"><component :is="Component" /></div>
    </RouterView>
  </main>
  <SiteFooter />
  <SearchPalette />
  <div class="toast" :class="{ on: ui.toast }" role="status" aria-live="polite">{{ ui.toast }}</div>
</template>
