<script setup>
defineProps({ title: String, blurb: String });
</script>

<template>
  <div class="split-head">
    <h2 v-rv class="rv h-xl">{{ title }}</h2>
    <p v-if="blurb" v-rv class="rv lead">{{ blurb }}</p>
    <slot />
  </div>
</template>
