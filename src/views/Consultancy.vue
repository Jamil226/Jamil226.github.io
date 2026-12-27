<script setup>
import { content as D } from "../content.js";
import { totalIF } from "../lib/publications.js";
import { pad2 } from "../lib/ui.js";
import PageHero from "../components/PageHero.vue";
import SectionHead from "../components/SectionHead.vue";
import StatTiles from "../components/StatTiles.vue";

const email = D.profile.email, mail = `mailto:${email}?subject=${encodeURIComponent("Consultancy enquiry")}`;
const stats = [
  { prefix: "~£", value: 1, suffix: "M", label: "Software work delivered" }, { value: totalIF, label: "Cumulative impact factor" },
  { value: 1000, suffix: "+", label: "Students & professionals mentored" }, { value: 8, suffix: "+", label: "Years of experience" },
];
</script>

<template>
  <PageHero :title="D.consultPage.title" :lead="D.consultPage.lead" crumb="Consultancy">
    <StatTiles :items="stats" />
    <div v-rv class="rv hero__cta hero__cta--left" style="--d: 0.25s"><a class="btn btn--cy btn--lg" :href="mail">Start a conversation <span class="arr">→</span></a><RouterLink class="btn btn--ghost btn--lg" to="/consultancy#services">See services</RouterLink></div>
  </PageHero>
  <section id="services" class="section"><div class="wrap">
    <SectionHead title="Services" blurb="Each service is backed by published work or shipped products. Click an item to see the evidence." />
    <div class="svcs">
      <article v-for="(v, i) in D.services" :key="v.title" v-rv class="rv svc" :style="{ '--d': `${(i % 2) * 0.08}s` }" :class="[`svc--${v.color}`, { 'svc--wide': v.wide }]">
        <div class="svc__top"><span class="svc__badge">{{ v.n }}</span></div>
        <h3>{{ v.title }}</h3><p>{{ v.text }}</p>
        <ul class="svc__list"><li v-for="d in v.deliver" :key="d">{{ d }}</li></ul>
        <div class="svc__proof"><span class="mono">Backed by</span><SmartLink v-for="p in v.proof" :key="p.label" :href="p.href">{{ p.label }}</SmartLink></div>
      </article>
    </div>
  </div></section>
  <section id="process" class="section"><div class="wrap">
    <SectionHead title="How an engagement works" />
    <ol class="methods methods--4"><li v-for="(m, i) in D.process" :key="m.title" v-rv class="rv method" :style="{ '--d': `${i * 0.08}s` }"><span class="method__n">{{ pad2(i + 1) }}</span><b>{{ m.title }}</b><p>{{ m.text }}</p></li></ol>
  </div></section>
  <section id="engagement" class="section"><div class="wrap twocol">
    <div><p v-rv class="rv label">Ways to engage</p><div class="engs"><div v-for="(e, i) in D.engagements" :key="e.title" v-rv class="rv eng" :style="{ '--d': `${i * 0.08}s` }"><h3>{{ e.title }}</h3><p>{{ e.text }}</p></div></div></div>
    <div><p v-rv class="rv label">Sectors I've worked in</p><div id="sectorList" v-rv class="rv chips chips--static"><span v-for="x in D.sectors" :key="x" class="chip">{{ x }}</span></div></div>
  </div></section>
  <section id="enquire" class="section"><div class="wrap"><div v-rv class="rv fcta fcta--big"><p class="fcta__t">Tell me about your proposal or project.</p><a class="btn btn--cy btn--lg" :href="mail">{{ email }} <span class="arr">↗</span></a></div></div></section>
</template>
