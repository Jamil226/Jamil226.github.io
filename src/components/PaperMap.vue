<script setup>
// Every paper as a dot around the portrait: colour = field, size = impact factor.
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { content } from "../content.js";
import { pubs } from "../lib/publications.js";
import { clamp, reducedMotion } from "../lib/ui.js";

const FIELDS = [
  ["health", "Healthcare AI", ["Medical AI", "Nutrition", "Medical Imaging", "RAG"]],
  ["secure", "Networks and security", ["Security", "V2X", "Networks", "IoT"]],
  ["vision", "Computer vision", ["Computer Vision", "Forensics"]],
  ["edu", "Education and language", ["Education", "NLP", "LLM"]],
];
const CENTRE = 320, INNER = 150, RINGS = [198, 246, 294], GAP = 0.16;
const fieldOf = p => (FIELDS.find(f => (p.tags || []).some(t => f[2].includes(t))) || FIELDS[3])[0];
const fields = FIELDS.map(([key, name]) => ({ key, name, papers: pubs.filter(p => fieldOf(p) === key) })).filter(f => f.papers.length);

const nodes = [], links = [];
const step = (Math.PI * 2 - GAP * fields.length) / pubs.length;
let angle = -Math.PI * 0.75;
fields.forEach(f => {
  f.papers.forEach((p, j) => {
    const n = { p, field: f.key, a: angle + step * (j + 0.5), r: RINGS[(j * 2) % 3], size: +(5.5 + Math.sqrt(p.ifv || 0) * 2.1).toFixed(1), phase: nodes.length * 1.7 };
    n.x = +(CENTRE + Math.cos(n.a) * n.r).toFixed(1); n.y = +(CENTRE + Math.sin(n.a) * n.r).toFixed(1);
    if (j) links.push([nodes.at(-1), n]);
    if (j > 2) links.push([nodes.at(-3), n]);
    nodes.push(n);
  });
  angle += step * f.papers.length + GAP;
});
const start = nodes.map(n => ({ x: n.x, y: n.y }));
const lineStart = links.map(([a, b]) => ({ x1: a.x, y1: a.y, x2: b.x, y2: b.y }));

const selected = ref(Math.max(0, nodes.findIndex(n => n.p.id === "aidcare-2026")));
const field = ref(""), live = ref(false);
const root = ref(null), stage = ref(null), ray = ref(null), dotEls = ref([]), lineEls = ref([]);
const paper = computed(() => nodes[selected.value].p);
const paperMeta = computed(() => { const p = paper.value; return [p.award || (p.type === "review" ? p.status : p.q && `SCIE-${p.q}`), p.venue, p.year].filter(Boolean).join(" · "); });
const inField = n => !field.value || n.field === field.value;

function toggleField(key) {
  field.value = field.value === key ? "" : key;
  if (!inField(nodes[selected.value])) select(nodes.findIndex(inField));
}
function select(i) { selected.value = i; if (still) draw(0); }

let still = true, visible = false, busy = false, pointer = null, began = 0, frame, timer, io;
const setLine = (el, a, b) => { el.setAttribute("x1", a.x); el.setAttribute("y1", a.y); el.setAttribute("x2", b.x); el.setAttribute("y2", b.y); };
function draw(now) {
  began ||= now;
  const t = (now - began) / 1000;
  nodes.forEach((n, i) => {
    const k = still ? 1 : 1 - (1 - clamp((t - 0.1 - i * 0.022) / 1.1)) ** 4, drift = still ? 0 : 5, r = INNER + (n.r - INNER) * k;
    n.x = CENTRE + Math.cos(n.a) * r + Math.sin(t * 0.7 + n.phase) * drift;
    n.y = CENTRE + Math.sin(n.a) * r + Math.cos(t * 0.55 + n.phase) * drift;
    if (pointer && !still) {
      const dx = pointer.x - n.x, dy = pointer.y - n.y, d = Math.hypot(dx, dy);
      if (d < 110) { const pull = 0.22 * (1 - d / 110); n.x += dx * pull; n.y += dy * pull; }
    }
    dotEls.value[i].setAttribute("transform", `translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})`);
  });
  links.forEach(([a, b], i) => setLine(lineEls.value[i], a, b));
  const n = nodes[selected.value], l = Math.hypot(n.x - CENTRE, n.y - CENTRE) || 1;
  setLine(ray.value, { x: CENTRE + ((n.x - CENTRE) / l) * INNER, y: CENTRE + ((n.y - CENTRE) / l) * INNER }, n);
  if (visible && !still) frame = requestAnimationFrame(draw);
}
function onPointer(e) {
  const r = stage.value.getBoundingClientRect();
  pointer = { x: ((e.clientX - r.left) / r.width) * 640, y: ((e.clientY - r.top) / r.height) * 640 };
}

onMounted(() => {
  still = reducedMotion();
  live.value = true;
  if (still) return draw(0);
  io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !visible) { visible = true; frame = requestAnimationFrame(draw); }
    visible = e.isIntersecting;
  });
  io.observe(root.value);
  // walk through the featured papers, or the chosen field, while nobody is interacting
  timer = setInterval(() => {
    if (busy || !visible) return;
    const pool = nodes.map((_, i) => i).filter(i => (field.value ? inField(nodes[i]) : nodes[i].p.card));
    select(pool[(pool.indexOf(selected.value) + 1) % pool.length]);
  }, 4200);
});
onBeforeUnmount(() => { visible = false; cancelAnimationFrame(frame); clearInterval(timer); io?.disconnect(); });
</script>

<template>
  <div ref="root" class="map" :class="{ 'has-group': field, 'is-live': live }" @pointerenter="busy = true" @pointerleave="busy = false" @focusin="busy = true" @focusout="busy = false">
    <div ref="stage" class="map__stage" @pointermove="onPointer" @pointerleave="pointer = null">
      <img class="map__photo" :src="content.profile.photo" :alt="`Portrait of ${content.profile.name}`" width="880" height="1100" />
      <svg viewBox="0 0 640 640" aria-hidden="true">
        <line v-for="(l, i) in lineStart" :key="i" ref="lineEls" class="map__ln" v-bind="l" />
        <line ref="ray" class="map__ray" />
        <g v-for="(n, i) in nodes" :key="n.p.id" ref="dotEls" class="map__n" :class="[`g-${n.field}`, { 'is-on': i === selected, in: inField(n) }]" :transform="`translate(${start[i].x} ${start[i].y})`" @pointerenter="select(i)" @click="$router.push(`/research#p-${n.p.id}`)">
          <circle class="map__hit" r="17" /><circle class="map__dot" :r="n.size" />
        </g>
      </svg>
    </div>
    <RouterLink id="mapCard" class="map__card" :to="`/research#p-${paper.id}`">
      <span><b>{{ paper.title }}</b><small>{{ paperMeta }}</small></span><span aria-hidden="true">→</span>
    </RouterLink>
    <div class="map__key" role="group" aria-label="Highlight papers by field">
      <button v-for="f in fields" :key="f.key" :class="`g-${f.key}`" :data-g="f.key" :aria-pressed="field === f.key" @click="toggleField(f.key)"><i></i>{{ f.name }} {{ f.papers.length }}</button>
    </div>
  </div>
</template>
