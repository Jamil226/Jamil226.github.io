<script setup>
import InlineText from "../components/InlineText.js";
import PageHero from "../components/PageHero.vue";
defineProps({ post: { type: Object, required: true } });
</script>

<template>
  <PageHero :label="`${post.tag}, ${post.date}`" :title="post.title" :lead="post.summary" />
  <article class="wrap post">
    <p v-for="p in post.body" :key="p"><InlineText :text="p" /></p>
    <p v-if="post.url"><SmartLink :href="post.url">Source</SmartLink></p>
    <p><RouterLink to="/blog">All Posts</RouterLink></p>
  </article>
</template>
