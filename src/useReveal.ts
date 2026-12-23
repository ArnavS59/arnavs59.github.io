import { useEffect } from "react";

// Fades each `.reveal` element in the first time it scrolls into view.
// Fail-safe: whatever is on screen at load shows at once, and without
// IntersectionObserver everything shows, so content is never left hidden.
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.in)"));
    const show = (el: Element) => el.classList.add("in");

    if (!("IntersectionObserver" in window)) {
      els.forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const el of els) {
      if (el.getBoundingClientRect().top < window.innerHeight) show(el);
      else io.observe(el);
    }
    return () => io.disconnect();
  }, []);
}
