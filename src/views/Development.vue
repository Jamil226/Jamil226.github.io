<script setup>
import { content as D } from "../content.js";
import PageHero from "../components/PageHero.vue";
import PageSection from "../components/PageSection.vue";
const domain = url => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const SECTIONS = [["products", "Products"], ["clients", "Other Distinguished Projects"]];
</script>

<template>
  <PageHero :sections="SECTIONS" :title="D.devPage.title" :lead="D.devPage.lead" />
  <PageSection id="products" title="Products">
    <ul class="rows"><li v-for="v in D.products" :key="v.name" class="row"><span class="row__side">{{ v.period }}</span><div><h3>{{ v.name }}</h3><p class="row__org">{{ v.field.replaceAll(" · ", ", ") }}</p><p>{{ v.blurb }}</p><p v-if="v.url"><SmartLink :href="v.url">{{ v.linkLabel || "Visit Site" }}</SmartLink></p></div></li></ul>
  </PageSection>
  <PageSection id="clients" title="Other Distinguished Projects" note="A selection of the commercial sites I've developed.">
    <ul class="rows rows--two"><li v-for="c in D.clients" :key="c.url" class="client"><h3><SmartLink :href="c.url">{{ c.name }}</SmartLink></h3><p>{{ c.what || domain(c.url) }}</p></li></ul>
  </PageSection>
</template>
