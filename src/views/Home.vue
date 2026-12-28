<script setup>
import { content as D } from "../content.js";
import { pubs } from "../lib/publications.js";
import { copyEmail } from "../lib/ui.js";
import CountUp from "../components/CountUp.vue";
import RiseText from "../components/RiseText.js";
import PaperMap from "../components/PaperMap.vue";
import WhatsAppLink from "../components/WhatsAppLink.vue";
import PageSection from "../components/PageSection.vue";
import PostList from "../components/PostList.vue";

const P = D.profile, short = s => s.split(" · ")[0];
const papers = pubs.filter(p => p.card).sort((a, b) => b.year - a.year);
const note = p => [p.venue, p.award || (p.q && `SCIE-${p.q}`), p.ifv && `IF ${p.ifv}`].filter(Boolean).join(" · ");
const areas = D.areas.items.map(a => ({ ...a, count: pubs.filter(p => p.type !== "review" && (p.tags || []).some(t => a.match.includes(t))).length }));
</script>

<template>
  <header class="hero">
    <div class="wrap">
      <div class="hero__in">
        <div>
          <h1><RiseText :text="P.heroTitle" /></h1>
          <p class="hero__sub">{{ P.heroSub }}</p>
          <p class="actions"><RouterLink to="/consultancy" class="btn">Work with Me</RouterLink><SmartLink :href="P.cv" class="btn btn--line">Download CV</SmartLink></p>
        </div>
        <PaperMap />
      </div>
      <ul class="facts"><li v-for="f in D.facts" :key="f.value"><CountUp :value="f.value" /><span>{{ f.text }}</span></li></ul>
    </div>
  </header>

  <PageSection id="expertise" :title="D.expertise.title">
    <ul class="rows"><li v-for="x in D.expertise.items" :key="x.title" class="row row--even"><h3>{{ x.title }}</h3><div><p>{{ x.text }}</p><p><SmartLink :href="x.link.href">{{ x.link.label }}</SmartLink></p></div></li></ul>
  </PageSection>

  <section id="now" class="band"><div class="wrap">
    <h2>{{ D.now.title }}</h2><p>{{ D.now.text }}</p>
    <p class="actions"><SmartLink v-for="l in D.now.links" :key="l.href" :href="l.href">{{ l.label }}</SmartLink></p>
  </div></section>

  <PageSection id="featured" :title="D.featured.title">
    <ul class="rows"><li v-for="p in papers" :key="p.id" class="row"><span class="row__side">{{ p.year }}</span><div><h3><RouterLink :to="`/research#p-${p.id}`">{{ p.title }}</RouterLink></h3><p>{{ note(p) }}</p></div></li></ul>
    <p class="more"><RouterLink to="/research">All {{ pubs.length }} Papers</RouterLink></p>
  </PageSection>

  <PageSection id="areas" :title="D.areas.title">
    <ul class="rows"><li v-for="a in areas" :key="a.title" class="row row--even area"><h3><RouterLink :to="{ path: '/research', query: { topic: a.match[0] } }">{{ a.title }}</RouterLink></h3><p>{{ a.text }}{{ a.count ? ` ${a.count} Paper${a.count > 1 ? "s" : ""}.` : "" }}</p></li></ul>
  </PageSection>

  <PageSection id="funding" :title="D.funding.title">
    <ul class="rows"><li v-for="g in D.grants" :key="g.code" class="row row--even"><h3><RouterLink to="/research#grants">{{ g.title }}</RouterLink></h3><p>{{ short(g.funder) }}<br />{{ short(g.role) }}</p></li></ul>
  </PageSection>

  <PageSection id="latest" title="News">
    <PostList :posts="D.posts.slice(0, 4)" />
    <p class="more"><RouterLink to="/blog">All News</RouterLink></p>
  </PageSection>

  <PageSection id="contact" :title="D.contact.title">
    <p class="big">{{ D.contact.text }}</p>
    <p class="mail"><a :href="`mailto:${P.email}`">{{ P.email }}</a><button class="linkbtn" @click="copyEmail">Copy Address</button></p>
    <WhatsAppLink />
  </PageSection>
</template>
