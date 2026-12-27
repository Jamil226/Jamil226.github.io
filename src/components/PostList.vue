<script setup>
defineProps({ posts: Array, full: Boolean, newest: String });
const target = p => (p.body ? `blog/${p.id}` : p.url);
</script>

<template>
  <ul class="news" :class="{ 'news--full': full }">
    <li v-for="p in posts" :id="`b-${p.id}`" :key="p.id" v-rv class="rv nitem" :class="{ 'nitem--link': target(p) }">
      <component :is="target(p) ? 'SmartLink' : 'div'" :href="target(p)">
        <span class="nitem__d">{{ p.date }}</span><span class="tag">{{ p.tag }}</span>
        <span class="nitem__t">{{ p.title }}<span v-if="p.id === newest" class="newb">new</span><small v-if="full && p.summary">{{ p.summary }}</small></span>
        <span v-if="target(p)" class="nitem__a">{{ p.body ? "→" : "↗" }}</span><span v-else></span>
      </component>
    </li>
  </ul>
</template>
