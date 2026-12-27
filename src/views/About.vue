<script setup>
import { ref } from "vue";
import { content as D } from "../content.js";
import { copyEmail, useScroll } from "../lib/ui.js";
import CareerMap from "../components/CareerMap.vue";
import PageHero from "../components/PageHero.vue";
import SectionHead from "../components/SectionHead.vue";

const P = D.profile, current = ref("");
const sections = [["journey", "Experience"], ["education", "Education"], ["honors", "Honours"], ["skills", "Skills"], ["certifications", "Languages & certificates"]];
useScroll(vh => {
  current.value = sections.map(s => s[0]).filter(id => document.getElementById(id)?.getBoundingClientRect().top < vh * 0.35).at(-1) || "";
});
</script>

<template>
  <PageHero class="phero--about" :title="D.aboutPage.title" crumb="About">
    <div v-rv class="rv bio" style="--d: 0.15s"><p v-for="p in P.bio" :key="p">{{ p }}</p></div>
    <div v-rv class="rv hero__cta hero__cta--left" style="--d: 0.2s">
      <SmartLink class="btn btn--cy btn--lg" :href="P.cv">Download CV <span class="arr">↓</span></SmartLink>
      <button class="btn btn--ghost btn--lg" @click="copyEmail">Copy email</button>
    </div>
    <div v-rv class="rv idlinks" style="--d: 0.25s"><SmartLink v-for="s in P.socials" :key="s.url" :href="s.url">{{ s.label }} ↗</SmartLink></div>
    <template #side>
      <figure v-rv class="rv aphoto" style="--d: 0.15s"><img :src="P.photo" :alt="P.name" width="440" height="550" /><figcaption class="mono">{{ P.role }}<br />{{ P.affiliation }}<br /><span class="aphoto__loc">Based in {{ P.location }}</span></figcaption></figure>
    </template>
  </PageHero>
  <nav class="subnav" aria-label="On this page">
    <RouterLink v-for="[id, name] in sections" :key="id" :to="`/about#${id}`" :class="{ 'is-on': id === current }">{{ name }}</RouterLink>
    <RouterLink to="/teaching">Teaching →</RouterLink>
  </nav>
  <section id="journey" class="section"><CareerMap /></section>
  <section id="education" class="section"><div class="wrap">
    <SectionHead title="Education" />
    <div class="edu edu--3">
      <article v-for="(e, i) in D.education" :key="e.degree" v-rv class="rv ecard" :style="{ '--d': `${i * 0.08}s` }">
        <span class="ecard__y">{{ e.years }}</span><h3>{{ e.degree }}</h3>
        <p class="ecard__s">{{ e.school }}</p><p class="ecard__note">{{ e.note }}</p><p class="ecard__d">{{ e.detail }}</p>
        <SmartLink v-if="e.link" class="ecard__link" :href="e.link.url">{{ e.link.label }} ↗</SmartLink>
      </article>
    </div>
  </div></section>
  <section id="honors" class="section"><div class="wrap">
    <SectionHead title="Honours and awards" />
    <ul class="hons"><li v-for="h in D.honors" :key="h.title" v-rv class="rv hon"><span class="hon__y">{{ h.year }}</span><div><b>{{ h.title }}</b><p>{{ h.text }}</p></div><span class="hon__o">{{ h.org }}</span></li></ul>
  </div></section>
  <section id="skills" class="section"><div class="wrap">
    <SectionHead title="Technical skills" />
    <div class="skills"><div v-for="(s, i) in D.skills" :key="s.group" v-rv class="rv skill" :style="{ '--d': `${(i % 3) * 0.06}s` }"><h3>{{ s.group }}</h3><div class="chips chips--static"><span v-for="x in s.items" :key="x" class="chip">{{ x }}</span></div></div></div>
  </div></section>
  <section id="certifications" class="section"><div class="wrap twocol">
    <div id="languages"><p v-rv class="rv label">Languages</p><ul v-rv class="rv langs"><li v-for="l in D.languages" :key="l.name"><b>{{ l.name }}</b><span>{{ l.level }}</span><small v-if="l.note" class="mono">{{ l.note }}</small></li></ul></div>
    <div><p v-rv class="rv label">Certifications</p><ul v-rv class="rv certs"><li v-for="c in D.certifications" :key="c.group"><span class="mono">{{ c.when }}</span><b>{{ c.group }}</b><p>{{ c.items }}</p></li></ul></div>
  </div></section>
</template>
