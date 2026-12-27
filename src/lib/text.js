/** Lower-case and strip accents, so "dogru" matches "Doğru". */
export const norm = s => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").toLowerCase();
export const tokens = q => norm(q).split(/\s+/).filter(Boolean);

/** Split text into [{ text, hit }] around every search token. */
export function highlight(text, toks) {
  const s = String(text ?? ""), n = norm(s), ranges = [];
  toks.filter(t => t.length > 1).forEach(t => { for (let i = n.indexOf(t); i >= 0; i = n.indexOf(t, i + t.length)) ranges.push([i, i + t.length]); });
  if (!ranges.length) return [{ text: s, hit: false }];
  ranges.sort((a, b) => a[0] - b[0]);
  const out = []; let last = 0;
  ranges.forEach(([a, b]) => {
    a = Math.max(a, last);
    if (b <= a) return;
    if (a > last) out.push({ text: s.slice(last, a), hit: false });
    out.push({ text: s.slice(a, b), hit: true });
    last = b;
  });
  if (last < s.length) out.push({ text: s.slice(last), hit: false });
  return out;
}
