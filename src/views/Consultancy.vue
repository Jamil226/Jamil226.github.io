<script setup>
import { content as D } from "../content.js";
import PageHero from "../components/PageHero.vue";
import WhatsAppLink from "../components/WhatsAppLink.vue";
import PageSection from "../components/PageSection.vue";
const email = D.profile.email, mail = `mailto:${email}?subject=${encodeURIComponent("Consultancy Enquiry")}`;
const SECTIONS = [["current", "Current Work"], ["services", "Services"], ["process", "How It Works"], ["engagement", "Ways to Work Together"], ["enquire", "Enquiries"]];
</script>

<template>
  <PageHero :sections="SECTIONS" :title="D.consultPage.title" :lead="D.consultPage.lead"><p class="actions"><a class="btn" :href="mail">Email Me About a Project</a></p></PageHero>
  <PageSection id="current" title="Current Work">
    <ul class="rows"><li v-for="c in D.consulting" :key="c.title" class="row row--even"><div><h3><SmartLink v-if="c.url" :href="c.url">{{ c.title }}</SmartLink><template v-else>{{ c.title }}</template></h3><p>{{ c.role }}</p></div><p>{{ c.text }}</p></li></ul>
  </PageSection>
  <PageSection id="services" title="Services">
    <ul class="rows"><li v-for="v in D.services" :key="v.title" class="svc">
      <h3>{{ v.title }}</h3><p>{{ v.text }}</p>
      <ul class="list list--two"><li v-for="d in v.deliver" :key="d">{{ d }}</li></ul>
      <p class="svc__proof">Related Work: <template v-for="(p, i) in v.proof" :key="p.label">{{ i ? ", " : "" }}<SmartLink :href="p.href">{{ p.label.replace(" · ", " (") + (p.label.includes(" · ") ? ")" : "") }}</SmartLink></template></p>
    </li></ul>
  </PageSection>
  <PageSection id="process" title="How It Works">
    <ol class="rows"><li v-for="m in D.process" :key="m.title" class="row row--even"><h3>{{ m.title }}</h3><p>{{ m.text }}</p></li></ol>
  </PageSection>
  <PageSection id="engagement" title="Ways to Work Together">
    <ul class="rows"><li v-for="e in D.engagements" :key="e.title" class="row row--even"><h3>{{ e.title }}</h3><p>{{ e.text }}</p></li>
      <li class="row row--even"><h3>Sectors I've Worked In</h3><p>{{ D.sectors.join(", ") }}</p></li></ul>
  </PageSection>
  <PageSection id="enquire" title="Enquiries"><p class="big">Send me a few lines about your proposal or project, including any deadline.</p><p class="mail"><a :href="mail">{{ email }}</a></p><WhatsAppLink /></PageSection>
</template>
