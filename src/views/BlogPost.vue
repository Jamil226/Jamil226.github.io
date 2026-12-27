<script setup>
import InlineText from "../components/InlineText.js";
import PageHero from "../components/PageHero.vue";
defineProps({ post: { type: Object, required: true } });
</script>

<template>
  <PageHero :label="`${post.tag} · ${post.date}`" :title="post.title" :lead="post.summary"><template #crumb><RouterLink to="/blog">Blog</RouterLink></template></PageHero>
  <section class="section section--tight"><div class="wrap"><article v-rv class="rv post">
    <p v-for="p in post.body" :key="p"><InlineText :text="p" /></p>
    <p v-if="post.url"><SmartLink class="btn btn--ghost btn--sm" :href="post.url">Source <span class="arr">↗</span></SmartLink></p>
    <p><RouterLink class="link-btn" to="/blog">← All posts</RouterLink></p>
  </article></div></section>
</template>
