<script setup>
defineProps({ title: String, lead: String, label: String });
</script>

<template>
  <header class="phero">
    <div class="wrap">
      <p v-if="label" class="phero__label">{{ label }}</p>
      <h1>{{ title }}</h1>
      <p v-if="lead" class="lead">{{ lead }}</p>
      <slot />
    </div>
  </header>
</template>
