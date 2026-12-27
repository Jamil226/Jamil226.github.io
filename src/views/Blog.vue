<script setup>
import { computed, ref } from "vue";
import { content as D } from "../content.js";
import PageHero from "../components/PageHero.vue";
import PageSection from "../components/PageSection.vue";
import PostList from "../components/PostList.vue";

const tag = ref("All"), tags = ["All", ...new Set(D.posts.map(p => p.tag))];
const posts = computed(() => D.posts.filter(p => tag.value === "All" || p.tag === tag.value));
</script>

<template>
  <PageHero :title="D.blogPage.title" :lead="D.blogPage.lead" />
  <PageSection id="list" title="Posts">
    <div class="tabs" role="group" aria-label="Filter posts"><button v-for="t in tags" :key="t" class="tabs__b" :aria-pressed="t === tag" @click="tag = t">{{ t }}</button></div>
    <PostList :posts="posts" full />
  </PageSection>
</template>
