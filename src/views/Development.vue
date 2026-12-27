<script setup>
import { ref } from "vue";
import { content as D } from "../content.js";
import { pad2 } from "../lib/ui.js";
import PageHero from "../components/PageHero.vue";
import SectionHead from "../components/SectionHead.vue";
import StatTiles from "../components/StatTiles.vue";

const open = ref(0), heights = [100, 90, 82, 94, 86, 96];
const stats = [
  { prefix: "~£", value: 1, suffix: "M", label: "Software work delivered" }, { value: 20, suffix: "+", label: "Commercial apps" },
  { value: D.products.length, label: "Featured products" }, { value: D.clients.length, label: "Client sites listed" }, { value: 8, suffix: "+", label: "Years of experience" },
];
const initials = name => name.split(/\s+/).map(w => w[0]).join("").slice(0, 2);
const domain = url => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
</script>

<template>
  <PageHero :title="D.devPage.title" :lead="D.devPage.lead" crumb="Development"><StatTiles :items="stats" /></PageHero>
  <section id="products" class="section"><div class="wrap">
    <SectionHead title="Featured products" blurb="Select a product to read about it." />
    <div v-rv class="rv shelf">
      <div v-for="(v, i) in D.products" :key="v.name" class="spine" :class="[`spine--${v.color}`, { 'is-on': i === open }]" :style="{ '--h': `${heights[i % heights.length]}%` }" role="button" :tabindex="i === open ? -1 : 0" :aria-expanded="i === open" :aria-label="v.name" @click="open = i" @keydown.enter.self.prevent="open = i" @keydown.space.self.prevent="open = i">
        <span class="spine__b">{{ v.badge }}</span><span class="spine__v">{{ v.name }}</span>
        <div class="spine__c">
          <span class="spine__no">{{ pad2(i + 1) }}</span><span class="mono">{{ v.field }} · {{ v.period }}</span><h3>{{ v.name }}</h3><p>{{ v.blurb }}</p>
          <SmartLink v-if="v.url" class="btn btn--ink btn--sm" :href="v.url" :tabindex="i === open ? 0 : -1">{{ v.linkLabel || "Visit" }} <span class="arr">↗</span></SmartLink>
        </div>
      </div>
    </div>
  </div></section>
  <section id="clients" class="section"><div class="wrap">
    <SectionHead title="Client websites and portals" blurb="A selection of the commercial sites I've developed." />
    <div class="clients">
      <SmartLink v-for="(c, i) in D.clients" :key="c.url" v-rv class="rv client" :style="{ '--d': `${(i % 4) * 0.05}s` }" :href="c.url">
        <span class="client__i">{{ initials(c.name) }}</span><span><b>{{ c.name }}</b><small v-if="c.what">{{ c.what }}</small></span><span class="client__d mono">{{ domain(c.url) }} ↗</span>
      </SmartLink>
    </div>
  </div></section>
</template>
