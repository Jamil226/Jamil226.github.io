<script setup>
import { content as D } from "../content.js";
import PageHero from "../components/PageHero.vue";
import PageSection from "../components/PageSection.vue";
const P = D.profile;
const SECTIONS = [["journey", "Experience"], ["education", "Education"], ["honors", "Honours and Awards"], ["skills", "Technical Skills"], ["certifications", "Certificates and Languages"]];
</script>

<template>
  <PageHero :sections="SECTIONS" :title="D.aboutPage.title" :lead="`${P.role}, ${P.affiliation}.`" />
  <div class="wrap about">
    <div class="bio"><p v-for="p in P.bio" :key="p">{{ p }}</p><p class="actions"><SmartLink class="btn" :href="P.cv">Download My CV</SmartLink><a :href="`mailto:${P.email}`">Email Me</a></p></div>
    <figure><img :src="P.photo" :alt="P.name" width="440" height="550" /><figcaption>Based in {{ P.location }}.</figcaption></figure>
  </div>
  <PageSection id="journey" :title="D.journey.title">
    <ol class="timeline"><li v-for="j in D.experience" :key="j.role + j.start" class="row jstep"><span class="row__side">{{ j.period }}</span><div><h3>{{ j.role }}</h3><p class="row__org">{{ j.org.replaceAll(" · ", ", ") }}</p><ul v-if="j.points.length > 1" class="list"><li v-for="p in j.points" :key="p">{{ p }}</li></ul><p v-else>{{ j.points[0] }}</p></div></li></ol>
  </PageSection>
  <PageSection id="education" title="Education">
    <ul class="rows"><li v-for="e in D.education" :key="e.degree" class="row"><span class="row__side">{{ e.years }}</span><div><h3>{{ e.degree }}</h3><p class="row__org">{{ e.school }}</p><p>{{ e.note }}. Supervisor: <SmartLink :href="e.supervisor.url">{{ e.supervisor.name }}</SmartLink><template v-if="e.supervisor.role">, {{ e.supervisor.role }}</template></p><p>{{ e.detail }}</p><p v-if="e.link"><SmartLink :href="e.link.url">{{ e.link.label }}</SmartLink></p></div></li></ul>
  </PageSection>
  <PageSection id="honors" title="Honours and Awards">
    <ul class="rows"><li v-for="h in D.honors" :key="h.title" class="row"><span class="row__side">{{ h.year }}</span><div><h3>{{ h.title }}</h3><p class="row__org">{{ h.org }}</p><p>{{ h.text }}</p></div></li></ul>
  </PageSection>
  <PageSection id="skills" title="Technical Skills">
    <dl class="rows"><div v-for="s in D.skills" :key="s.group" class="row row--even"><dt>{{ s.group }}</dt><dd>{{ s.items.join(", ") }}</dd></div></dl>
  </PageSection>
  <PageSection id="certifications" title="Certificates and Languages">
    <ul class="rows"><li v-for="c in D.certifications" :key="c.group" class="row row--even"><h3>{{ c.group }}</h3><p>{{ c.items }}<br />{{ c.when }}</p></li>
      <li v-for="l in D.languages" :key="l.name" class="row row--even"><h3>{{ l.name }}</h3><p>{{ l.level }}<template v-if="l.note"><br />{{ l.note }}</template></p></li></ul>
  </PageSection>
</template>
