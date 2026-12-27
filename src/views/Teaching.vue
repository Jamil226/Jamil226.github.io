<script setup>
import { content as D } from "../content.js";
import { pad2 } from "../lib/ui.js";
import PageHero from "../components/PageHero.vue";
import SectionHead from "../components/SectionHead.vue";
import StatTiles from "../components/StatTiles.vue";

const stats = [
  { value: 1000, suffix: "+", label: "Students & professionals mentored" }, { value: 14, suffix: "+", label: "FYPs supervised" },
  { value: D.courses.length, label: "Courses taught" }, { value: D.committees.length, label: "Committee roles" },
];
</script>

<template>
  <PageHero :title="D.teachingPage.title" :lead="D.teachingPage.lead" crumb="Teaching"><StatTiles :items="stats" /></PageHero>
  <section id="courses" class="section"><div class="wrap">
    <SectionHead title="Courses" blurb="Courses at COMSATS University Islamabad (Sahiwal), the University of Sahiwal and Government Postgraduate College Sahiwal." />
    <div class="courses">
      <article v-for="(c, i) in D.courses" :key="c.title" v-rv class="rv course" :style="{ '--d': `${(i % 2) * 0.08}s` }" :class="`course--${c.color}`">
        <div class="course__top"><span class="mono">{{ c.where }}</span><span class="mono">{{ c.when }}</span></div>
        <h3>{{ c.title }}</h3><p class="course__sub">{{ c.sub }}</p><p v-if="c.text">{{ c.text }}</p>
        <div v-if="c.repos.length" class="course__repos"><SmartLink v-for="r in c.repos" :key="r.url" :href="r.url"><svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z" /></svg>{{ r.label }}</SmartLink></div>
      </article>
    </div>
  </div></section>
  <section id="methods" class="section section--tight"><div class="wrap">
    <p v-rv class="rv label">Teaching methodology</p>
    <ol class="methods"><li v-for="(m, i) in D.methods" :key="m.title" v-rv class="rv method" :style="{ '--d': `${i * 0.08}s` }"><span class="method__n">{{ pad2(i + 1) }}</span><b>{{ m.title }}</b><p v-if="m.text">{{ m.text }}</p></li></ol>
  </div></section>
  <section id="fyps" class="section"><div class="wrap">
    <SectionHead title="Supervised final‑year projects"><SmartLink v-rv class="rv btn btn--ghost" :href="D.fypArchive">Project archive <span class="arr">↗</span></SmartLink></SectionHead>
    <ul class="fyps"><li v-for="(f, i) in D.fyps" :key="f.name" v-rv class="rv fyp" :style="{ '--d': `${(i % 4) * 0.04}s` }"><span class="fyp__k mono">{{ f.kind }}</span><b>{{ f.name }}</b><span>{{ f.what }}</span></li></ul>
  </div></section>
  <section id="committees" class="section"><div class="wrap">
    <SectionHead title="Committees and governance"><SmartLink v-rv class="rv btn btn--ghost" :href="D.committeeArchive">Notifications <span class="arr">↗</span></SmartLink></SectionHead>
    <ul class="coms"><li v-for="c in D.committees" :key="c.name" v-rv class="rv com"><span class="tag" :class="{ 'tag--cy': c.role !== 'Member' }">{{ c.role }}</span><b>{{ c.name }}</b><span class="mono">{{ c.level }} level</span></li></ul>
  </div></section>
</template>
