<script setup>
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { content as D } from "../content.js";
import { bibtex, isFirstAuthor, published, pubs, q1Count, totalIF, typeLabel } from "../lib/publications.js";
import { norm, tokens } from "../lib/text.js";
import { reducedMotion, toast } from "../lib/ui.js";
import PageHero from "../components/PageHero.vue";
import PaperItem from "../components/PaperItem.vue";
import SectionHead from "../components/SectionHead.vue";
import StatTiles from "../components/StatTiles.vue";

const route = useRoute(), router = useRouter(), tools = ref(null), input = ref(null);
const count = f => pubs.filter(f).length;
const stats = [
  { value: published.length, label: "Published" }, { value: q1Count, label: "SCIE-Q1" }, { value: totalIF, label: "Cumulative IF" },
  { value: count(p => p.type !== "thesis" && isFirstAuthor(p)), label: "First-author" }, { value: count(p => p.type === "review"), label: "Under review" },
];
const types = [["all", "All"], ["journal", "Journals"], ["conference", "Conferences"], ["review", "Under review"], ["thesis", "Thesis"]].map(([key, name]) => ({ key, name, n: count(p => key === "all" || p.type === key) }));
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
  return [...(heading ? [{ year: p.year, n: list.value.filter(x => x.year === p.year).length }] : []), { p, n: i + 1 }];
}));
const active = computed(() => [f.q && `“${f.q}”`, f.type !== "all" && typeLabel[f.type], f.topic && `#${f.topic}`, f.year, f.q1 && "Q1 only", f.first && "First author"].filter(Boolean));

const toTools = () => tools.value.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
const pickYear = y => { f.year = f.year === String(y) ? "" : String(y); toTools(); };
const pickTopic = t => { f.topic = t; toTools(); };
function exportBib() {
  const url = URL.createObjectURL(new Blob([list.value.map(bibtex).join("\n\n") + "\n"], { type: "application/x-bibtex" }));
  Object.assign(document.createElement("a"), { href: url, download: "muhammad-jamil-publications.bib" }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`Exported ${list.value.length} entries`);
}
</script>

<template>
  <PageHero :title="D.pubPage.title" :lead="D.pubPage.lead" crumb="Research"><StatTiles :items="stats" /></PageHero>

  <section id="grants" class="section section--tight"><div class="wrap">
    <SectionHead title="Funded and accepted projects" blurb="International, national and university research projects." />
    <div class="grants">
      <article v-for="(g, i) in D.grants" :key="g.code" v-rv class="rv grant" :style="{ '--d': `${(i % 2) * 0.08}s` }">
        <div class="grant__top"><span class="mono">{{ g.code }}</span><span class="mono">{{ g.period }}</span></div>
        <h3>{{ g.title }}</h3><p>{{ g.text }}</p>
        <div class="grant__foot"><b>{{ g.role }}</b><span>{{ g.funder }}</span><span>{{ g.amount }}</span></div>
      </article>
    </div>
  </div></section>

  <section id="publications" class="section"><div class="wrap">
    <SectionHead title="Publications" blurb="Search, filter by topic or year, and copy a citation or BibTeX in one click." />
    <div v-rv class="rv chart" :class="{ 'has-year': f.year }">
      <div class="chart__bars">
        <button v-for="y in years" :key="y.year" class="chart__col" :class="{ 'is-on': f.year === String(y.year) }" :aria-label="`${y.year}: ${y.total} papers`" :title="`${y.year}: ${y.j} journal, ${y.c} conference, ${y.r} other`" @click="pickYear(y.year)">
          <span class="chart__stack" :style="{ height: `${(y.total / tallest) * 100}%` }"><template v-for="k in ['r', 'c', 'j']" :key="k"><i v-if="y[k]" :class="k" :style="{ flex: y[k] }"></i></template></span>
          <b>{{ y.total }}</b><span class="mono">{{ y.year }}</span>
        </button>
      </div>
      <div class="chart__key mono"><span><i class="j"></i>Journal</span><span><i class="c"></i>Conference</span><span><i class="r"></i>Review / thesis</span><span class="chart__hint">Click a year to filter</span></div>
    </div>
    <div ref="tools" v-rv class="rv ptools">
      <div class="ptools__row">
        <label class="search search--big"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input id="pubSearch" ref="input" v-model.trim="f.q" type="search" placeholder="Search title, author, venue, DOI or topic" aria-label="Search publications" autocomplete="off" spellcheck="false" @keydown.esc="f.q = ''" />
          <kbd class="mono">/</kbd>
          <button v-if="f.q" class="search__x" type="button" aria-label="Clear search" @click="f.q = ''; input.focus()">×</button>
        </label>
        <div class="seg" role="group" aria-label="Publication type"><button v-for="t in types" :key="t.key" class="seg__b" :class="{ 'is-on': f.type === t.key }" :aria-pressed="f.type === t.key" @click="f.type = t.key">{{ t.name }}<sup>{{ t.n }}</sup></button></div>
      </div>
      <div class="chips chips--scroll" role="group" aria-label="Topics"><button class="chip" :class="{ 'is-on': !f.topic }" @click="f.topic = ''">All topics</button><button v-for="t in topics" :key="t.name" class="chip" :class="{ 'is-on': f.topic === t.name }" @click="f.topic = t.name">{{ t.name }} <sup>{{ t.n }}</sup></button></div>
      <div class="ptools__row ptools__row--3">
        <div class="toggles">
          <button class="tgl" :aria-pressed="f.q1" @click="f.q1 = !f.q1"><i></i>Q1 only</button>
          <button class="tgl" :aria-pressed="f.first" @click="f.first = !f.first"><i></i>First author</button>
          <label class="sel"><span class="mono">Sort</span><select v-model="f.sort"><option value="new">Newest first</option><option value="old">Oldest first</option><option value="if">Impact factor</option></select></label>
        </div>
        <div class="ptools__right"><span id="pubCount" class="mono" aria-live="polite">Showing {{ list.length }} of {{ pubs.length }}</span><button class="btn btn--ghost btn--sm" @click="exportBib">Export .bib <span class="arr">↓</span></button></div>
      </div>
      <div v-if="active.length" class="pactive"><span class="mono">Filters:</span><span v-for="a in active" :key="a" class="tag">{{ a }}</span><button class="link-btn" @click="reset">Reset all</button></div>
    </div>
    <ol class="plist">
      <template v-for="r in rows" :key="r.p ? r.p.id : r.year">
        <PaperItem v-if="r.p" :p="r.p" :n="r.n" :tokens="toks" @topic="pickTopic" />
        <li v-else class="pyear"><span>{{ r.year }}</span><i></i><span class="mono">{{ r.n }} item{{ r.n > 1 ? "s" : "" }}</span></li>
      </template>
    </ol>
    <div v-if="!list.length" class="empty"><p class="h-md">Nothing matches those filters.</p><button class="btn btn--cy btn--sm" @click="reset">Reset filters</button></div>
  </div></section>
</template>
