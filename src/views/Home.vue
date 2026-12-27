<script setup>
import { content as D } from "../content.js";
import { pubs } from "../lib/publications.js";
import { copyEmail, pad2 } from "../lib/ui.js";
import CurrentWork from "../components/CurrentWork.vue";
import PaperCarousel from "../components/PaperCarousel.vue";
import PaperMap from "../components/PaperMap.vue";
import PostList from "../components/PostList.vue";
import SectionHead from "../components/SectionHead.vue";

const P = D.profile, short = s => s.split(" · ")[0];
const areas = D.areas.items.map(a => ({ ...a, count: pubs.filter(p => p.type !== "review" && (p.tags || []).some(t => a.match.includes(t))).length }));
</script>

<template>
  <section class="hero">
    <div class="wrap">
      <div class="hero__in">
        <div>
          <h1 class="hero__title"><span v-for="line in P.heroTitle" :key="line" class="ln"><span>{{ line }}</span></span></h1>
          <p v-rv class="rv hero__sub" style="--d: 0.3s">{{ P.heroSub }}</p>
          <div v-rv class="rv hero__cta hero__cta--left" style="--d: 0.4s">
            <RouterLink v-magnetic to="/consultancy" class="btn btn--cy btn--lg">Work with me <span class="arr">→</span></RouterLink>
            <SmartLink v-magnetic :href="P.cv" class="btn btn--ghost btn--lg">Download CV</SmartLink>
          </div>
        </div>
        <PaperMap />
      </div>
      <div class="facts"><div v-for="f in D.facts" :key="f.value" class="fact"><b>{{ f.value }}</b><span>{{ f.text }}</span></div></div>
    </div>
  </section>

  <section id="expertise" class="section">
    <div class="wrap">
      <h2 v-rv class="rv h-xl">{{ D.expertise.title }}</h2>
      <div class="expertise">
        <article v-for="(x, i) in D.expertise.items" :key="x.title" v-rv class="rv exp" :style="{ '--d': `${i * 0.08}s` }">
          <h3>{{ x.title }}</h3><p>{{ x.text }}</p>
          <ul><li v-for="p in x.points" :key="p">{{ p }}</li></ul>
          <SmartLink :href="x.link.href">{{ x.link.label }} <span class="arr">→</span></SmartLink>
        </article>
      </div>
    </div>
  </section>

  <section id="funding" class="section">
    <div class="wrap">
      <h2 v-rv class="rv h-xl">{{ D.funding.title }}</h2>
      <ul class="funds">
        <li v-for="g in D.grants" :key="g.code" v-rv class="rv fund"><RouterLink to="/research#grants"><b>{{ g.title }}</b><span>{{ short(g.funder) }}</span><span>{{ short(g.role) }}</span></RouterLink></li>
      </ul>
    </div>
  </section>

  <section id="featured" class="section"><PaperCarousel :title="D.featured.title" /></section>
  <CurrentWork />

  <section id="areas" class="section">
    <div class="wrap">
      <SectionHead :title="D.areas.title" :blurb="D.areas.blurb" />
      <ol class="areas">
        <li v-for="(a, i) in areas" :key="a.title" v-rv class="rv area">
          <RouterLink class="area__row" :to="{ path: '/research', query: { topic: a.match[0] } }">
            <span class="area__n">{{ pad2(i + 1) }}</span><span class="area__t">{{ a.title }}</span>
            <span class="area__p">{{ a.text }} <em v-if="a.count" class="area__c mono">{{ a.count }} paper{{ a.count > 1 ? "s" : "" }}</em></span>
            <span class="area__go" aria-hidden="true">→</span>
          </RouterLink>
        </li>
      </ol>
    </div>
  </section>

  <section id="latest" class="section">
    <div class="wrap">
      <SectionHead title="Latest updates"><RouterLink v-rv class="rv btn btn--ghost" to="/blog">All posts <span class="arr">→</span></RouterLink></SectionHead>
      <PostList :posts="D.posts.slice(0, 4)" :newest="D.posts[0].id" />
    </div>
  </section>

  <section id="contact" class="contact">
    <div class="wrap contact__inner">
      <h2 v-rv class="rv contact__title">{{ D.contact.title }}</h2>
      <p v-rv class="rv lead">{{ D.contact.text }} Based in {{ P.location }}.</p>
      <div v-rv class="rv contact__mailrow">
        <button class="mailcard" @click="copyEmail"><span class="mailcard__k mono">email</span><span class="mailcard__v">{{ P.email }}</span><span class="mailcard__c mono">copy</span></button>
      </div>
      <div v-rv class="rv socials"><SmartLink v-for="s in P.socials" :key="s.url" :href="s.url">{{ s.label }} ↗</SmartLink></div>
    </div>
  </section>
</template>
