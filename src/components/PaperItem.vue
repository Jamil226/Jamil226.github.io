<script setup>
import { computed, ref } from "vue";
import { apa, authorsOf, bibtex, isFirstAuthor, isMe, pubLink, typeLabel } from "../lib/publications.js";
import { copyText, pad2 } from "../lib/ui.js";
import MarkText from "./MarkText.vue";

const props = defineProps({ p: Object, n: Number, tokens: Array });
defineEmits(["topic"]);
const link = computed(() => pubLink(props.p)), showBib = ref(false);
</script>

<template>
  <li :id="`p-${p.id}`" class="pc">
    <span class="pc__n mono">{{ pad2(n) }}</span>
    <div class="pc__body">
      <div class="pc__badges">
        <span v-if="!p.status" class="tag">{{ typeLabel[p.type] }}</span>
        <span v-if="p.q" class="tag tag--cy">{{ p.index }} {{ p.q }}</span>
        <span v-if="p.ifv" class="tag tag--ink">IF {{ p.ifv }}</span>
        <span v-if="p.award" class="tag tag--sun">★ {{ p.award }}</span>
        <span v-if="p.status" class="tag tag--warn">{{ p.status }}</span>
        <span v-if="isFirstAuthor(p)" class="tag">First author</span>
        <span class="pc__y mono">{{ p.year }}</span>
      </div>
      <h3 class="pc__t"><SmartLink v-if="link" :href="link"><MarkText :text="p.title" :tokens="tokens" /></SmartLink><MarkText v-else :text="p.title" :tokens="tokens" /></h3>
      <p class="pc__a"><template v-for="(a, i) in authorsOf(p)" :key="i">{{ i ? ", " : "" }}<component :is="isMe(a) ? 'b' : 'span'"><MarkText :text="a" :tokens="tokens" /></component></template></p>
      <p class="pc__v"><em><MarkText :text="p.venue" :tokens="tokens" /></em><template v-if="p.details">, <MarkText :text="p.details" :tokens="tokens" /></template><template v-if="p.doi"> · <span class="mono pc__doi">doi:<MarkText :text="p.doi" :tokens="tokens" /></span></template></p>
      <div class="pc__tags"><button v-for="t in p.tags" :key="t" class="pc__tag" @click="$emit('topic', t)">#{{ t }}</button></div>
      <div v-if="showBib" class="pc__bib"><pre class="mono">{{ bibtex(p) }}</pre><button class="pbtn pbtn--cy" @click="copyText(bibtex(p), 'BibTeX copied')">Copy BibTeX</button></div>
    </div>
    <div class="pc__act">
      <SmartLink v-if="link" class="pbtn pbtn--cy" :href="link">{{ p.doi ? "DOI" : "Read" }} ↗</SmartLink>
      <button class="pbtn" @click="copyText(apa(p), 'Citation copied')">Cite</button>
      <button class="pbtn" :class="{ 'is-on': showBib }" :aria-expanded="showBib" @click="showBib = !showBib">BibTeX</button>
    </div>
  </li>
</template>
