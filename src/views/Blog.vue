<script setup>
import { computed, ref } from "vue";
import { content as D } from "../content.js";
import PageHero from "../components/PageHero.vue";
import PostList from "../components/PostList.vue";

const tag = ref("All"), tags = ["All", ...new Set(D.posts.map(p => p.tag))];
const withTag = t => D.posts.filter(p => t === "All" || p.tag === t);
const posts = computed(() => withTag(tag.value));
</script>

<template>
  <PageHero :title="D.blogPage.title" :lead="D.blogPage.lead" crumb="Blog" />
  <section id="list" class="section section--tight"><div class="wrap">
    <div v-rv class="rv chips"><button v-for="t in tags" :key="t" class="chip" :class="{ 'is-on': t === tag }" :aria-pressed="t === tag" @click="tag = t">{{ t }} <sup>{{ withTag(t).length }}</sup></button></div>
    <PostList :posts="posts" :newest="D.posts[0].id" full />
  </div></section>
</template>
