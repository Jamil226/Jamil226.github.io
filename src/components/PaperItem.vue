<script setup>
import { computed, ref } from "vue";
import { apa, authorsOf, bibtex, isFirstAuthor, isMe, pubLink, typeLabel } from "../lib/publications.js";
import { copyText } from "../lib/ui.js";
import MarkText from "./MarkText.vue";

const props = defineProps({ p: Object, tokens: Array });
defineEmits(["topic"]);
const link = computed(() => pubLink(props.p)), showBib = ref(false);
const facts = computed(() => { const p = props.p; return [p.status || typeLabel[p.type], p.q && `${p.index} ${p.q}`, p.ifv && `IF ${p.ifv}`, isFirstAuthor(p) && "First Author"].filter(Boolean).join(" · "); });
</script>

<template>
  <li :id="`p-${p.id}`" class="pc">
    <h3 class="pc__t"><SmartLink v-if="link" :href="link"><MarkText :text="p.title" :tokens="tokens" /></SmartLink><MarkText v-else :text="p.title" :tokens="tokens" /></h3>
    <p class="pc__a"><template v-for="(a, i) in authorsOf(p)" :key="i">{{ i ? ", " : "" }}<component :is="isMe(a) ? 'b' : 'span'"><MarkText :text="a" :tokens="tokens" /></component></template></p>
    <p class="pc__v"><em><MarkText :text="p.venue" :tokens="tokens" /></em><template v-if="p.details">, <MarkText :text="p.details" :tokens="tokens" /></template>, {{ p.year }}</p>
    <p class="pc__f"><b v-if="p.award">{{ p.award }} · </b>{{ facts }}</p>
    <p class="pc__act">
      <SmartLink v-if="link" :href="link">{{ p.doi ? "DOI" : "Read" }}</SmartLink>
      <button @click="copyText(apa(p), 'Citation Copied')">Copy Citation</button>
      <button :aria-expanded="showBib" @click="showBib = !showBib">BibTeX</button>
      <span class="pc__tags">Topics: <template v-for="(t, i) in p.tags" :key="t">{{ i ? ", " : "" }}<button @click="$emit('topic', t)">{{ t }}</button></template></span>
    </p>
    <div v-if="showBib" class="pc__bib"><pre>{{ bibtex(p) }}</pre><button class="btn btn--sm" @click="copyText(bibtex(p), 'BibTeX Copied')">Copy BibTeX</button></div>
  </li>
</template>
