<script setup>
// One link for everything in content.js: "research#grants" goes through the router,
// while web addresses, email and the CV are ordinary links.
import { computed } from "vue";
const props = defineProps({ href: { type: String, required: true } });
const external = computed(() => /^https?:|\.pdf$/.test(props.href));
const plain = computed(() => external.value || props.href.startsWith("mailto:"));
const to = computed(() => "/" + props.href.replace(/^\.?\//, ""));
</script>

<template>
  <a v-if="plain" :href="href" :target="external ? '_blank' : undefined" :rel="external ? 'noopener' : undefined"><slot /></a>
  <RouterLink v-else :to="to"><slot /></RouterLink>
</template>
