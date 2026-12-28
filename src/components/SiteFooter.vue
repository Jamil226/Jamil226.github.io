<script setup>
import { content } from "../content.js";
import { NAV } from "./nav.js";
const P = content.profile, year = new Date().getFullYear();
const toTop = () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
</script>

<template>
  <footer class="footer">
    <div class="wrap">
      <div class="footer__cols">
        <nav aria-label="Pages"><h2>Pages</h2><RouterLink v-for="[to, name] in [['/', 'Home'], ...NAV]" :key="to" :to="to">{{ name }}</RouterLink></nav>
        <nav aria-label="Profiles"><h2>Profiles</h2><SmartLink v-for="s in P.socials" :key="s.url" :href="s.url">{{ s.label }}</SmartLink></nav>
        <address><h2>Contact</h2><a :href="`mailto:${P.email}`">{{ P.email }}</a><SmartLink :href="P.whatsapp.url">WhatsApp: {{ P.whatsapp.number }}</SmartLink><span>{{ P.affiliation }}</span><span>{{ P.location }}</span><SmartLink :href="P.cv">Download CV</SmartLink></address>
      </div>
      <span class="footer__big" aria-hidden="true"><span v-for="(c, i) in P.shortName" :key="i" :style="{ '--i': i }">{{ c }}</span><b :style="{ '--i': P.shortName.length }">.</b></span>
      <div class="footer__end"><span>© {{ year }} {{ P.name }}</span><button class="linkbtn" @click="toTop">Back to Top</button></div>
    </div>
  </footer>
</template>
