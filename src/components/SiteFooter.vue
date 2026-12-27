<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { content } from "../content.js";
import { NAV_LEFT, NAV_RIGHT } from "./nav.js";
const P = content.profile, route = useRoute(), year = new Date().getFullYear();
// these two pages already end with their own contact block
const showCta = computed(() => !["/", "/consultancy"].includes(route.path));
const toTop = () => scrollTo({ top: 0, behavior: "smooth" });
</script>

<template>
  <footer class="footer">
    <div class="wrap">
      <div v-if="showCta" class="fcta">
        <p class="fcta__t">Have a proposal, project or paper in mind?</p>
        <a class="btn btn--cy btn--lg" :href="`mailto:${P.email}`">{{ P.email }} <span class="arr">↗</span></a>
      </div>
      <div class="fcols">
        <div><h4 class="mono">Pages</h4><RouterLink v-for="[to, name] in [...NAV_LEFT, ...NAV_RIGHT]" :key="to" :to="to">{{ name }}</RouterLink></div>
        <div><h4 class="mono">Profiles</h4><SmartLink v-for="s in P.socials" :key="s.url" :href="s.url">{{ s.label }} ↗</SmartLink></div>
        <div><h4 class="mono">Contact</h4><a :href="`mailto:${P.email}`">{{ P.email }}</a><span>{{ P.affiliation }}</span><span>{{ P.location }}</span><SmartLink :href="P.cv">Download CV ↗</SmartLink></div>
      </div>
    </div>
    <span class="footer__big" aria-hidden="true">{{ P.shortName }}<b>.</b></span>
    <div class="wrap footer__row mono"><span>© {{ year }} {{ P.name }}</span><span>Design · Develop · Deploy</span><button @click="toTop">Back to top ↑</button></div>
  </footer>
</template>
