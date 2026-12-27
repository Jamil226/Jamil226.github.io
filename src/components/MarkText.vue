<script setup>
import { highlight } from "../lib/text.js";
defineProps({ text: { type: [String, Number], default: "" }, tokens: { type: Array, default: () => [] } });
</script>

<template><template v-for="(part, i) in highlight(text, tokens)" :key="i"><mark v-if="part.hit">{{ part.text }}</mark><template v-else>{{ part.text }}</template></template></template>
