<script setup>
defineProps({ posts: Array, full: Boolean });
const target = p => (p.body ? `blog/${p.id}` : p.url);
</script>

<template>
  <TransitionGroup tag="ul" name="list" class="rows">
    <li v-for="p in posts" :id="`b-${p.id}`" :key="p.id" class="row nitem">
      <span class="row__side">{{ p.date }}{{ ' ' }}<br />{{ p.tag }}</span>
      <div><h3><SmartLink v-if="target(p)" :href="target(p)">{{ p.title }}</SmartLink><template v-else>{{ p.title }}</template></h3><p v-if="full && p.summary">{{ p.summary }}</p></div>
    </li>
  </TransitionGroup>
</template>
