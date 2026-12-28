<script setup>
// Navy banner at the top of every inner page: breadcrumb, title, and links to the page's sections that stay in view.
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import BannerArt from "./BannerArt.vue";
import RiseText from "./RiseText.js";
import { NAV } from "./nav.js";

const props = defineProps({ title: String, lead: String, label: String, sections: { type: Array, default: () => [] } });
const route = useRoute(), path = route.path;
const crumbs = computed(() => {
  const parent = NAV.find(([to]) => path.startsWith(to + "/")), here = NAV.find(([to]) => to === path.replace(/\/$/, ""));
  return { parent, here: here ? here[1] : props.title };
});

const active = ref(""), bar = ref(null), marker = ref({ left: 0, width: 0 });
function spy() {
  let now = "";
  for (const [id] of props.sections) if (document.getElementById(id)?.getBoundingClientRect().top <= 190) now = id;
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) now = props.sections.at(-1)[0];
  if (now === active.value) return;
  active.value = now;
  nextTick(() => {
    const el = bar.value?.querySelector(".is-active"), box = bar.value;
    if (!box) return;
    marker.value = el ? { left: el.offsetLeft, width: el.offsetWidth } : { ...marker.value, width: 0 };
    box.scrollTo({ left: el ? el.offsetLeft - 24 : 0 });
  });
}
onMounted(() => { if (props.sections.length) { addEventListener("scroll", spy, { passive: true }); spy(); } });
onBeforeUnmount(() => removeEventListener("scroll", spy));
</script>

<template>
  <header class="phero navy">
    <BannerArt />
    <div class="wrap phero__in">
      <nav class="crumbs" aria-label="Breadcrumb"><ol>
        <li><RouterLink to="/">Home</RouterLink></li>
        <li v-if="crumbs.parent"><RouterLink :to="crumbs.parent[0]">{{ crumbs.parent[1] }}</RouterLink></li>
        <li aria-current="page">{{ crumbs.here }}</li>
      </ol></nav>
      <p v-if="label" class="phero__label">{{ label }}</p>
      <h1><RiseText :text="title" /></h1>
      <p v-if="lead" class="lead">{{ lead }}</p>
      <slot />
    </div>
  </header>
  <nav v-if="sections.length" class="subnav navy" aria-label="On this page">
    <div ref="bar" class="wrap subnav__in">
      <RouterLink v-for="[id, name] in sections" :key="id" :to="{ query: route.query, hash: `#${id}` }" :class="{ 'is-active': active === id }" :aria-current="active === id ? 'location' : null">{{ name }}</RouterLink>
      <i class="subnav__mark" :style="{ width: `${marker.width}px`, transform: `translateX(${marker.left}px)` }"></i>
    </div>
  </nav>
</template>
