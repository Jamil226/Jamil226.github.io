<script setup>
import { content } from "../content.js";
import { NAV } from "./nav.js";
const P = content.profile, year = new Date().getFullYear();
const academic = ["Google Scholar", "ORCID", "Web of Science"];
const groups = [
  { title: "Research Profiles", links: P.socials.filter(s => academic.includes(s.label)) },
  { title: "Professional", links: P.socials.filter(s => !academic.includes(s.label)) },
];
</script>

<template>
  <footer class="footer">
    <div class="wrap">
      <div class="footer__cols">
        <address>
          <b>{{ P.name }}</b>
          <span>{{ P.role }}</span>
          <span>{{ P.affiliation }}</span>
          <span>{{ P.location }}</span>
          <a :href="`mailto:${P.email}`">{{ P.email }}</a>
        </address>
        <nav class="footer__pages" aria-label="Pages"><h2>Pages</h2><RouterLink v-for="[to, name] in NAV" :key="to" :to="to">{{ name }}</RouterLink></nav>
        <nav v-for="g in groups" :key="g.title" :aria-label="g.title"><h2>{{ g.title }}</h2><SmartLink v-for="s in g.links" :key="s.url" :href="s.url">{{ s.label }}</SmartLink></nav>
      </div>
      <div class="footer__end"><span>© {{ year }} {{ P.name }}</span><SmartLink :href="P.cv">Curriculum Vitae (PDF)</SmartLink></div>
    </div>
  </footer>
</template>
