// Shared browser behaviour: theme, clipboard, toast, scrolling. Safe to import on the server.
import { nextTick, reactive } from "vue";
import { content } from "../content.js";

const browser = typeof window !== "undefined";
const media = q => browser && matchMedia(q).matches;
export const reducedMotion = () => media("(prefers-reduced-motion: reduce)");

export const ui = reactive({ toast: "", searchOpen: false });

let toastTimer;
export function toast(message) {
  ui.toast = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (ui.toast = ""), 2200);
}

export async function copyText(text, message = "Copied") {
  try { await navigator.clipboard.writeText(text); toast(message); }
  catch { toast("Couldn't Copy"); }
}
export const copyEmail = () => copyText(content.profile.email, "Email Copied");

export function toggleTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch { /* private mode */ }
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
