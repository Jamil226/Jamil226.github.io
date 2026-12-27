import { finePointer, reducedMotion } from "./ui.js";

/* v-rv, used with class="rv": fade in when scrolled into view. Set --d for a delay. */
let observer;
const watch = el => {
  observer ??= new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target._seen = true;
    e.target.classList.add("is-in");
    observer.unobserve(e.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
  observer.observe(el);
};
export const rv = {
  mounted: watch,
  // a changed :class binding rewrites className, so put ours back
  updated(el) { if (el._seen) el.classList.add("is-in"); },
  unmounted(el) { observer?.unobserve(el); },
};

/* v-magnetic: the button leans towards the pointer */
export const magnetic = {
  mounted(el) {
    if (!finePointer() || reducedMotion()) return;
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    el.addEventListener("mouseleave", () => (el.style.transform = ""));
  },
};
