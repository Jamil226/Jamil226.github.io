// Shared browser behaviour: theme, clipboard, toast, scrolling. Safe to import on the server.
import { nextTick, onBeforeUnmount, onMounted, reactive } from "vue";
import { content } from "../content.js";

const browser = typeof window !== "undefined";
const media = q => browser && matchMedia(q).matches;
export const reducedMotion = () => media("(prefers-reduced-motion: reduce)");
export const finePointer = () => media("(hover: hover) and (pointer: fine)");
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const pad2 = n => String(n).padStart(2, "0");

export const ui = reactive({ toast: "", searchOpen: false });

let toastTimer;
export function toast(message) {
  ui.toast = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (ui.toast = ""), 2200);
}

export async function copyText(text, message = "Copied") {
  try { await navigator.clipboard.writeText(text); toast(`${message} ✓`); }
  catch { toast("Couldn't copy"); }
}
export const copyEmail = () => copyText(content.profile.email, "Email copied");

export function toggleTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch { /* private mode */ }
}

/** Run fn(viewportHeight) on mount and on every scroll or resize, while the component is mounted. */
export function useScroll(fn) {
  let queued = false;
  const run = () => { queued = false; fn(innerHeight); };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
  onMounted(() => { addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue); run(); });
  onBeforeUnmount(() => { removeEventListener("scroll", queue); removeEventListener("resize", queue); });
}

/** Scroll to an element by id; single items also flash. */
export async function focusTarget(id) {
  await nextTick();
  const el = document.getElementById(id);
  if (!el) return;
  const isSection = el.matches("section");
  el.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: isSection ? "start" : "center" });
  if (!isSection) { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
}
