<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { search } from "../lib/search.js";
import { tokens } from "../lib/text.js";
import { copyEmail, toggleTheme, ui } from "../lib/ui.js";
import MarkText from "./MarkText.vue";

const router = useRouter(), q = ref(""), sel = ref(0), input = ref(null), list = ref(null);
const results = computed(() => (ui.searchOpen ? search(q.value) : []));
const shown = computed(() => results.value.slice(0, 60));
const toks = computed(() => tokens(q.value));
const count = computed(() => (q.value.trim() ? `${results.value.length} result${results.value.length === 1 ? "" : "s"}` : "type to search"));
let returnFocus;

watch(q, () => (sel.value = 0));
watch(sel, async () => { await nextTick(); list.value?.querySelector(".is-sel")?.scrollIntoView({ block: "nearest" }); });
watch(() => ui.searchOpen, async open => {
  document.body.classList.toggle("no-scroll", open);
  if (open) { returnFocus = document.activeElement; q.value = ""; sel.value = 0; await nextTick(); input.value.focus(); }
  else returnFocus?.focus({ preventScroll: true });
});

const close = () => (ui.searchOpen = false);
function go(item) {
  close();
  if (item.url === "action:copy-email") copyEmail();
  else if (item.url === "action:toggle-theme") toggleTheme();
  else if (/^https?:|\.pdf$/.test(item.url)) window.open(item.url, "_blank", "noopener");
  else router.push("/" + item.url.replace(/^\.\//, ""));
}
function searchPapers() {
  const text = q.value.trim();
  close();
  router.push({ path: "/research", query: { q: text } });
}
function onKey(e) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); ui.searchOpen = !ui.searchOpen; return; }
  const typing = /input|textarea|select/i.test(document.activeElement.tagName);
  if (e.key === "/" && !ui.searchOpen && !typing) {
    e.preventDefault();
    const papers = document.getElementById("pubSearch");
    if (papers) papers.select(); else ui.searchOpen = true;
    return;
  }
  if (!ui.searchOpen) return;
  if (e.key === "Escape") close();
  else if (e.key === "ArrowDown") { e.preventDefault(); sel.value = Math.min(shown.value.length - 1, sel.value + 1); }
  else if (e.key === "ArrowUp") { e.preventDefault(); sel.value = Math.max(0, sel.value - 1); }
  else if (e.key === "Tab") { e.preventDefault(); input.value.focus(); }
  else if (e.key === "Enter") {
    e.preventDefault();
    if (e.shiftKey || !shown.value.length) { if (q.value.trim()) searchPapers(); }
    else go(shown.value[sel.value]);
  }
}
onMounted(() => document.addEventListener("keydown", onKey));
onBeforeUnmount(() => document.removeEventListener("keydown", onKey));
</script>

<template>
  <div class="cmd" :hidden="!ui.searchOpen">
    <div class="cmd__backdrop" @click="close"></div>
    <div class="cmd__panel" role="dialog" aria-modal="true" aria-label="Search the site">
      <div class="cmd__bar">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input id="cmdInput" ref="input" v-model="q" class="cmd__input" placeholder="Search papers, projects, courses, skills…" autocomplete="off" spellcheck="false" aria-controls="cmdList" />
        <kbd class="mono">esc</kbd>
      </div>
      <ul id="cmdList" ref="list" class="cmd__list" role="listbox">
        <li v-for="(it, i) in shown" :key="it.type + it.url + it.title" role="option" :class="{ 'is-sel': i === sel }" :aria-selected="i === sel" @click="go(it)" @mousemove="sel = i">
          <span class="cmd__t"><MarkText :text="it.title" :tokens="toks" /><small v-if="it.sub"><MarkText :text="it.sub" :tokens="toks" /></small></span><span class="cmd__k">{{ it.type }}</span>
        </li>
        <li v-if="q.trim() && !shown.length" class="cmd__empty">No results for “{{ q }}”.</li>
        <li v-if="q.trim()" class="cmd__all" @click="searchPapers"><span class="cmd__t">Search all publications for “{{ q }}”</span><span class="cmd__k">↵ ⇧</span></li>
      </ul>
      <div class="cmd__foot mono"><span>↑↓ move</span><span>↵ open</span><span>{{ count }}</span></div>
    </div>
  </div>
</template>
