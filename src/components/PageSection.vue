<script setup>
// Heading on the left, content on the right. "stacked" puts the content below at full width.
defineProps({ title: String, note: String, stacked: Boolean });
</script>

<template>
  <section class="sec">
    <div class="wrap sec__in" :class="{ 'sec__in--stacked': stacked }">
      <div class="sec__head"><h2>{{ title }}</h2><p v-if="note">{{ note }}</p></div>
      <div class="sec__body"><slot /></div>
    </div>
  </section>
</template>
