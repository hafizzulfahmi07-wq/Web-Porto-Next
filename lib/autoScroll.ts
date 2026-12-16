"use client";

function getOffsetInScroller(el: HTMLElement, scroller: HTMLElement): { top: number; height: number } {
  let top = 0;
  let cur: HTMLElement | null = el;
  while (cur && cur !== scroller) {
    top += cur.offsetTop;
    cur = cur.offsetParent as HTMLElement | null;
  }
  if (cur !== scroller) {
    const sr = scroller.getBoundingClientRect();
    const er = el.getBoundingClientRect();
    return { top: er.top - sr.top + scroller.scrollTop, height: el.offsetHeight };
  }
  return { top, height: el.offsetHeight };
}

/**
 * Menggulir halus container `.os-window-body` saat elemen baru muncul dari klik tombol,
 * menggunakan offsetTop/offsetHeight agar kebal terhadap animasi transform WAAPI.
 */
export function scrollRevealedIntoView(el: HTMLElement | null): void {
  if (!el || typeof window === "undefined") return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.requestAnimationFrame(() => {
    const scroller = el.closest<HTMLElement>(".os-window-body");
    if (!scroller) {
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
      return;
    }

    const { top, height } = getOffsetInScroller(el, scroller);
    const elBottom = top + height;
    const pad = 20;
    const viewTop = scroller.scrollTop + pad;
    const viewBottom = scroller.scrollTop + scroller.clientHeight - pad;

    if (elBottom > viewBottom) {
      const needed = elBottom - viewBottom;
      const maxShift = Math.max(0, top - viewTop);
      const shift = Math.min(needed, maxShift);
      if (shift > 1) {
        scroller.scrollTo({
          top: scroller.scrollTop + shift,
          behavior: reduced ? "auto" : "smooth",
        });
        return;
      }
    }

    if (top < viewTop) {
      scroller.scrollTo({
        top: Math.max(0, top - pad),
        behavior: reduced ? "auto" : "smooth",
      });
    }
  });
}
