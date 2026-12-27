<script setup>
import PageHero from "../components/PageHero.vue";
import { ui } from "../lib/ui.js";
</script>

<template>
  <PageHero title="Page Not Found" lead="The link may be old, or the page may have moved.">
    <p class="actions"><RouterLink class="btn" to="/">Home Page</RouterLink><button class="linkbtn" @click="ui.searchOpen = true">Search the Site</button></p>
  </PageHero>
</template>
