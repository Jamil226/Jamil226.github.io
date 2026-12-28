<script setup>
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { content as D } from "../content.js";
import { bibtex, isFirstAuthor, published, pubs, q1Count, totalIF, typeLabel } from "../lib/publications.js";
import { norm, tokens } from "../lib/text.js";
import { reducedMotion, toast } from "../lib/ui.js";
import PageHero from "../components/PageHero.vue";
import PaperItem from "../components/PaperItem.vue";
import PageSection from "../components/PageSection.vue";

const route = useRoute(), router = useRouter(), tools = ref(null), input = ref(null);
const count = f => pubs.filter(f).length;
const first = count(p => p.type !== "thesis" && isFirstAuthor(p)), waiting = count(p => p.type === "review");
const summary = `${published.length} published papers, ${q1Count} of them in SCIE-Q1 journals, with a cumulative impact factor of ${totalIF}. I'm first author on ${first} of my papers, and ${waiting} are currently under review.`;
const types = [["all", "All"], ["journal", "Journals"], ["conference", "Conferences"], ["review", "Under Review"], ["thesis", "Thesis"]].map(([key, name]) => ({ key, name, n: count(p => key === "all" || p.type === key) }));
const topics = [...new Set(pubs.flatMap(p => p.tags || []))].map(name => ({ name, n: count(p => p.tags?.includes(name)) })).sort((a, b) => b.n - a.n);
const years = [...new Set(pubs.map(p => p.year))].sort().map(year => {
  const n = t => count(p => p.year === year && t.includes(p.type));
  return { year, total: count(p => p.year === year), j: n(["journal"]), c: n(["conference"]), r: n(["review", "thesis"]) };
});
const tallest = Math.max(...years.map(y => y.total));

/* filters, kept in the address bar so a filtered list can be shared */
const DEFAULTS = { q: "", type: "all", topic: "", year: "", q1: false, first: false, sort: "new" };
const f = reactive({ ...DEFAULTS });
const reset = () => Object.assign(f, DEFAULTS);
const toQuery = () => Object.fromEntries(Object.keys(DEFAULTS).filter(k => f[k] !== DEFAULTS[k]).map(k => [k, f[k] === true ? "1" : String(f[k])]));
const fromQuery = q => Object.keys(DEFAULTS).forEach(k => (f[k] = typeof DEFAULTS[k] === "boolean" ? q[k] === "1" : q[k] || DEFAULTS[k]));
const same = (a, b) => new URLSearchParams(a).toString() === new URLSearchParams(b).toString();
let keepHash = false;
onMounted(() => {
  watch(() => route.query, q => { if (route.path === "/research" && !same(q, toQuery())) fromQuery(q); }, { immediate: true });
  watch(f, () => { const query = toQuery(); if (!same(query, route.query)) router.replace({ path: "/research", query, hash: keepHash ? route.hash : "" }); keepHash = false; });
  // a link to one paper must show it even if the current filters hide it
  watch(() => route.hash, h => { if (h.startsWith("#p-") && !list.value.some(p => `#p-${p.id}` === h)) { keepHash = true; reset(); } }, { immediate: true });
});

const text = new Map(pubs.map(p => [p, norm([p.title, p.authors, p.venue, p.details, p.year, ...(p.tags || []), p.doi, p.award, p.status, p.q, typeLabel[p.type]].join(" "))]));
const toks = computed(() => tokens(f.q));
const order = { journal: 0, conference: 1, review: 2, thesis: 3 };
const sorters = {
  new: (a, b) => b.year - a.year || order[a.type] - order[b.type],
  old: (a, b) => a.year - b.year || order[a.type] - order[b.type],
  if: (a, b) => (b.ifv || 0) - (a.ifv || 0) || b.year - a.year,
};
const list = computed(() => pubs.filter(p =>
  (f.type === "all" || p.type === f.type) && (!f.topic || p.tags?.includes(f.topic)) && (!f.year || String(p.year) === f.year) &&
  (!f.q1 || p.q === "Q1") && (!f.first || isFirstAuthor(p)) && toks.value.every(t => text.get(p).includes(t)),
).sort(sorters[f.sort] || sorters.new));
// papers in order, with a year heading before each new year
const rows = computed(() => list.value.flatMap((p, i) => {
  const heading = f.sort !== "if" && p.year !== list.value[i - 1]?.year;
  return [...(heading ? [{ year: p.year }] : []), { p }];
}));
const active = computed(() => [f.q && `“${f.q}”`, f.type !== "all" && typeLabel[f.type], f.topic, f.year, f.q1 && "Q1 Only", f.first && "First Author"].filter(Boolean));

const toTools = () => tools.value.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
const pickYear = y => { f.year = f.year === String(y) ? "" : String(y); toTools(); };
const pickTopic = t => { f.topic = t; toTools(); };
function exportBib() {
  const url = URL.createObjectURL(new Blob([list.value.map(bibtex).join("\n\n") + "\n"], { type: "application/x-bibtex" }));
  Object.assign(document.createElement("a"), { href: url, download: "muhammad-jamil-publications.bib" }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`Exported ${list.value.length} entries`);
}
const SECTIONS = [["interests", "Research Interests"], ["grants", "Funded Projects"], ["publications", "Publications"]];
</script>

<template>
  <PageHero :sections="SECTIONS" :title="D.pubPage.title" :lead="D.pubPage.lead"><p class="lead lead--2">{{ summary }}</p></PageHero>

  <PageSection id="interests" title="Research Interests">
    <ul class="list list--two"><li v-for="i in D.interests" :key="i">{{ i }}</li></ul>
  </PageSection>

  <PageSection id="grants" title="Funded Projects">
    <ul class="rows"><li v-for="g in D.grants" :key="g.code" class="row"><span class="row__side">{{ g.period }}</span><div><h3>{{ g.title }}</h3><p class="row__org">{{ g.role }}. {{ g.funder }}.</p><p v-if="g.text">{{ g.text }}</p><p>{{ g.amount }}</p></div></li></ul>
  </PageSection>

  <PageSection id="publications" title="Publications" stacked>
    <div class="chart" :class="{ 'has-year': f.year }">
      <div class="chart__bars">
        <button v-for="(y, i) in years" :key="y.year" :style="{ '--i': i }" class="chart__col" :class="{ 'is-on': f.year === String(y.year) }" :aria-label="`${y.year}: ${y.total} papers`" :title="`${y.year}: ${y.j} journal, ${y.c} conference, ${y.r} other`" @click="pickYear(y.year)">
          <b>{{ y.total }}</b><span class="chart__stack" :style="{ height: `${(y.total / tallest) * 100}%` }"><template v-for="k in ['r', 'c', 'j']" :key="k"><i v-if="y[k]" :class="k" :style="{ flex: y[k] }"></i></template></span><span>{{ y.year }}</span>
        </button>
      </div>
      <div class="chart__key"><span><i class="j"></i>Journal</span><span><i class="c"></i>Conference</span><span><i class="r"></i>Under Review or Thesis</span></div>
    </div>
    <div ref="tools" class="tools">
      <input id="pubSearch" ref="input" v-model.trim="f.q" type="search" placeholder="Search Title, Author, Venue, DOI or Topic" aria-label="Search publications" autocomplete="off" spellcheck="false" @keydown.esc="f.q = ''" />
      <div class="tabs" role="group" aria-label="Publication type"><button v-for="t in types" :key="t.key" class="tabs__b" :aria-pressed="f.type === t.key" @click="f.type = t.key">{{ t.name }} ({{ t.n }})</button></div>
      <div class="tools__row">
        <label>Topic <select id="topic" v-model="f.topic"><option value="">All</option><option v-for="t in topics" :key="t.name" :value="t.name">{{ t.name }} ({{ t.n }})</option></select></label>
        <label>Sort <select v-model="f.sort"><option value="new">Newest First</option><option value="old">Oldest First</option><option value="if">Impact Factor</option></select></label>
        <label><input id="onlyQ1" v-model="f.q1" type="checkbox" /> Q1 Only</label>
        <label><input v-model="f.first" type="checkbox" /> First Author</label>
      </div>
      <div class="tools__row tools__row--count"><span id="pubCount" aria-live="polite">Showing {{ list.length }} of {{ pubs.length }}</span><button class="linkbtn" @click="exportBib">Export as BibTeX</button>
        <span v-if="active.length" class="pactive">Filtered by {{ active.join(", ") }} <button class="linkbtn" @click="reset">Clear Filters</button></span></div>
    </div>
    <TransitionGroup tag="ol" name="list" class="plist">
      <template v-for="r in rows" :key="r.p ? r.p.id : r.year">
        <PaperItem v-if="r.p" :p="r.p" :tokens="toks" @topic="pickTopic" />
        <li v-else class="pyear">{{ r.year }}</li>
      </template>
    </TransitionGroup>
    <p v-if="!list.length">No papers match those filters.</p>
  </PageSection>
</template>
