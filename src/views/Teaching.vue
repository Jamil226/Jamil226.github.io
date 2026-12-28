<script setup>
import { content as D } from "../content.js";
import PageHero from "../components/PageHero.vue";
import PageSection from "../components/PageSection.vue";
const SECTIONS = [["courses", "Courses"], ["methods", "How I Teach"], ["fyps", "Final-Year Projects"], ["committees", "Committees"]];
</script>

<template>
  <PageHero :sections="SECTIONS" :title="D.teachingPage.title" :lead="D.teachingPage.lead" />
  <PageSection id="courses" title="Courses">
    <ul class="rows"><li v-for="c in D.courses" :key="c.title" class="row"><span class="row__side">{{ c.when }}</span><div><h3>{{ c.title }}</h3><p class="row__org">{{ c.sub }}, {{ c.where }}</p><p v-if="c.text">{{ c.text }}</p><p v-if="c.repos.length">Code on GitHub: <template v-for="(r, i) in c.repos" :key="r.url">{{ i ? ", " : "" }}<SmartLink :href="r.url">{{ r.label }}</SmartLink></template></p></div></li></ul>
  </PageSection>
  <PageSection id="methods" title="How I Teach">
    <ul class="rows"><li v-for="m in D.methods" :key="m.title" class="row row--even"><h3>{{ m.title }}</h3><p>{{ m.text }}</p></li></ul>
  </PageSection>
  <PageSection id="fyps" title="Final-Year Projects I Supervised">
    <ul class="rows rows--two"><li v-for="f in D.fyps" :key="f.name" class="client"><h3>{{ f.name }}</h3><p>{{ f.what }}</p></li></ul>
    <p class="more"><SmartLink :href="D.fypArchive">Project Archive on Google Drive</SmartLink></p>
  </PageSection>
  <PageSection id="committees" title="Committees">
    <ul class="rows"><li v-for="c in D.committees" :key="c.name" class="row"><span class="row__side">{{ c.role }}</span><div><h3>{{ c.name }}</h3><p>{{ c.level }} Level</p></div></li></ul>
    <p class="more"><SmartLink :href="D.committeeArchive">Official Notifications on Google Drive</SmartLink></p>
  </PageSection>
</template>
