<script setup>
import { ui } from "../lib/ui.js";
</script>

<template>
  <section class="notfound"><div class="wrap">
    <h1 class="h-xxl">Page not found</h1>
    <p class="lead">The link may be old, or the page moved. Try the search, or head back home.</p>
    <div class="hero__cta hero__cta--left"><RouterLink class="btn btn--cy btn--lg" to="/">Go home <span class="arr">→</span></RouterLink><button class="btn btn--ghost btn--lg" @click="ui.searchOpen = true">Search the site</button></div>
  </div></section>
</template>
