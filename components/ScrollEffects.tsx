"use client";

import { useEffect } from "react";

interface RevealTarget {
  el: HTMLElement;
  mode: "i" | "t";
  plain: boolean;
  skip: boolean;
  u: number;
  ru: number;
  done: boolean;
  tx: number;
  tw: number;
  y0: number;
  y1: number;
  y2: number;
  rc: string;
}

interface SlotInfo {
  type: "st" | "dg" | "c";
  w: number;
  h: number;
  x: number;
  y: number;
  rgb: [number, number, number] | null;
}

interface Actor {
  type: "st" | "dg" | "c";
  birth: number;
  last: number | undefined;
  st: Record<number, SlotInfo>;
  offIn?: SlotInfo;
  offOut?: SlotInfo;
  amp: number;
  dir: number;
  el: HTMLElement | null;
  w: number;
  h: number;
  tr: string;
  ro: string;
  sc: string;
  bg: string;
  op: string;
  hid: boolean | null;
}

interface Box {
  l: number;
  t: number;
  r: number;
  b: number;
}

function boxDist(al: number, at: number, ar: number, ab: number, b: Box): number {
  const dx = al > b.r ? al - b.r : b.l > ar ? b.l - ar : 0;
  const dy = at > b.b ? at - b.b : b.t > ab ? b.t - ab : 0;
  return dx === 0 || dy === 0 ? Math.max(dx, dy) : Math.hypot(dx, dy);
}

function parseRGB(c: string): [number, number, number] | null {
  const m = c && c.match(/[\d.]+/g);
  return m && m.length >= 3 ? [Number(m[0]), Number(m[1]), Number(m[2])] : null;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smooth(u: number): number {
  return u * u * (3 - 2 * u);
}

export function ScrollEffects() {
  // v8: Efek singkap saat scroll
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("js")) return;

    const IMG =
      "#skills .wide,#tentang .orb img,#tentang ul.tools,#skills .skills-bar,#pengalaman .exp,#karya .shot,#karya .pair img,#kontak .collab";
    const TXT =
      "#tentang h2,#tentang .two p,#skills h2,#pengalaman h2,#karya h2,#karya .wrap>p,#karya .proj>div:not(.pair),footer";
    const TOP = ".hero h1,.hero .chip,.hero .lead,.hero .arch";
    const EXT = 8;

    const list: RevealTarget[] = [];
    const seen: HTMLElement[] = [];
    const timers: number[] = [];

    const add = (sel: string, mode: "i" | "t", plain?: boolean) => {
      document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
        if (seen.includes(el)) return;
        seen.push(el);
        list.push({
          el,
          mode,
          plain: Boolean(plain),
          skip: false,
          u: 0,
          ru: Number.NaN,
          done: false,
          tx: 0,
          tw: 1,
          y0: 0,
          y1: 1,
          y2: 2,
          rc: "",
        });
      });
    };

    add(TOP, "i", true);
    add(IMG, "i");
    add(TXT, "t");
    if (!list.length) return;

    let VH = 0;
    let maxS = 0;
    let raf = 0;
    let last = 0;
    let pend = 0;

    const measure = () => {
      const sy = window.pageYOffset;
      VH = window.innerHeight;
      maxS = Math.max(0, root.scrollHeight - VH);
      list.forEach((e) => {
        if (e.plain || e.skip) return;
        const r = e.el.getBoundingClientRect();
        const bh = Math.max(1, r.height);
        const T = r.top + sy;
        const LY = (e.mode === "i" ? 0.82 : 0.88) * VH;
        let D: number;
        if (e.mode === "t") {
          const rg = document.createRange();
          rg.selectNodeContents(e.el);
          let tr = rg.getBoundingClientRect();
          if (!(tr.width > 1 && tr.height > 1)) tr = r;
          e.tx = Math.max(0, tr.left - r.left);
          e.tw = Math.max(1, Math.min(tr.width, Math.max(1, r.width) - e.tx));
          D = Math.max(0.2 * VH, 120);
        } else {
          D = Math.max(bh, 90);
        }
        let y0 = T - VH;
        let y1 = T - LY;
        let y2 = y1 + D;
        if (y2 > maxS) {
          const span = y2 - y0;
          const f = (y1 - y0) / span;
          const n0 = Math.min(y0, maxS - Math.min(0.35 * VH, span));
          y1 = n0 + (maxS - n0) * f;
          y0 = n0;
          y2 = maxS;
        }
        e.y0 = y0;
        e.y1 = y1;
        e.y2 = y2;
      });
    };

    const uOf = (e: RevealTarget, y: number) => {
      if (y <= e.y0) return 0;
      if (y < e.y1) return (y - e.y0) / Math.max(1, e.y1 - e.y0);
      if (y < e.y2) return 1 + (y - e.y1) / Math.max(1, e.y2 - e.y1);
      return 2;
    };

    const apply = (e: RevealTarget) => {
      const u = e.u;
      const cs = e.el.style;
      if (u >= 1.999) {
        if (!e.done) {
          e.done = true;
          e.rc = "";
          cs.removeProperty("clip-path");
        }
        return;
      }
      e.done = false;
      const s = u < 1 ? 0 : u - 1;
      let clip: string;
      if (e.mode === "i") {
        clip = `inset(-${EXT}px -${EXT}px ${((1 - s) * 100).toFixed(3)}% -${EXT}px)`;
      } else {
        const bw = Math.max(1, e.el.getBoundingClientRect().width);
        const fe = (e.tx + s * e.tw) / bw;
        clip = `inset(-${EXT}px ${((1 - fe) * 100).toFixed(3)}% -${EXT}px -${EXT}px)`;
      }
      if (clip !== e.rc) {
        cs.clipPath = clip;
        e.rc = clip;
      }
    };

    const frame = (t: number) => {
      raf = 0;
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
      const y = window.pageYOffset;
      const k = 1 - Math.exp(-dt / 0.08);
      let busy = false;
      last = t;
      list.forEach((e) => {
        if (e.plain || e.skip) return;
        const tg = uOf(e, y);
        const d = tg - e.u;
        if (d !== 0) {
          if (Math.abs(d) < 0.0008) e.u = tg;
          else {
            e.u += d * k;
            busy = true;
          }
        }
        if (e.u !== e.ru) {
          e.ru = e.u;
          apply(e);
        }
      });
      if (busy) raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const later = () => {
      if (pend) return;
      pend = requestAnimationFrame(() => {
        pend = 0;
        measure();
        list.forEach((e) => {
          if (!e.plain && !e.skip) e.ru = Number.NaN;
        });
        kick();
      });
    };

    const fadeIn = () => {
      const P = list.filter((e) => e.plain);
      const rects = new Map<RevealTarget, DOMRect>();
      P.forEach((e) => rects.set(e, e.el.getBoundingClientRect()));
      P.sort((a, b) => {
        const ra = rects.get(a)!;
        const rb = rects.get(b)!;
        return Math.round(ra.top / 40) - Math.round(rb.top / 40) || ra.left - rb.left;
      });
      P.forEach((e) => {
        e.el.style.clipPath = "none";
        e.el.style.opacity = "0";
      });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          P.forEach((e, i) => {
            const d = Math.min(i, 9) * 0.08 + 0.05;
            const st = e.el.style;
            st.transition = `opacity .9s ease ${d.toFixed(2)}s`;
            st.opacity = "1";
            const timerId = window.setTimeout(() => {
              st.removeProperty("transition");
              st.removeProperty("opacity");
              st.removeProperty("clip-path");
            }, (d + 0.9) * 1000 + 150);
            timers.push(timerId);
          });
        });
      });
    };

    VH = window.innerHeight;
    list.forEach((e) => {
      const imgs = e.el.tagName === "IMG" ? [e.el as HTMLImageElement] : Array.from(e.el.querySelectorAll("img"));
      imgs.forEach((im) => {
        im.loading = "eager";
      });
    });
    list.forEach((e) => {
      const r = e.el.getBoundingClientRect();
      const waiting = e.el.tagName === "IMG" && !(e.el as HTMLImageElement).complete;
      if (!waiting && (r.width < 1 || r.height < 1)) {
        e.skip = true;
        e.plain = false;
        e.el.style.clipPath = "none";
        return;
      }
      if (!e.plain && r.top < VH * 0.95 && r.bottom > 0) {
        e.plain = true;
      }
    });
    measure();
    const y = window.pageYOffset;
    list.forEach((e) => {
      if (e.plain || e.skip) return;
      e.u = uOf(e, y);
      if (e.u >= 1.999) {
        e.done = true;
        e.ru = e.u;
        e.el.style.removeProperty("clip-path");
      } else {
        apply(e);
        e.ru = e.u;
      }
    });
    fadeIn();
    root.classList.add("sp-ready");

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", later);
    window.addEventListener("load", later);
    const ro = window.ResizeObserver ? new ResizeObserver(later) : null;
    ro?.observe(document.body);
    document.fonts?.ready.then(later);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (pend) cancelAnimationFrame(pend);
      timers.forEach((id) => clearTimeout(id));
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", later);
      window.removeEventListener("load", later);
      ro?.disconnect();
    };
  }, []);

  // v6: Elemen latar yang berpindah mengikuti scroll
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (!root.classList.contains("js")) return;

    const hero = document.querySelector<HTMLElement>(".hero");
    const sectionList = Array.from(document.querySelectorAll<HTMLElement>("section"));
    if (!hero || sectionList.length === 0) return;

    const secs = [hero, ...sectionList];
    const groups = secs.map((s) => Array.from(s.querySelectorAll<HTMLElement>(":scope > .deco")));
    if (!groups[0]?.length) return;

    const S = secs.length - 1;
    const AMP = [-54, 44, -36, 60, 40, -48, 34];
    const noFx = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

    const layer = document.createElement("div");
    layer.id = "bgfx";
    layer.setAttribute("aria-hidden", "true");
    body.insertBefore(layer, body.firstChild);
    root.classList.add("bgfx-on");

    let layouts: SlotInfo[][] = [];
    let list: Actor[] = [];
    let wins: [number, number][] = [];
    let protectedBoxes: Box[] = [];
    let W = 0;
    let VH = 0;
    let key = "";
    let pD = 0;
    let raf = 0;
    let lastT = 0;
    let firstBuild = true;
    let pending = 0;
    const timers: number[] = [];

    const measure = () => {
      const lr = layer.getBoundingClientRect();
      const sy = window.pageYOffset;
      W = lr.width;
      VH = window.innerHeight;

      const boxes: Box[] = [];
      document
        .querySelectorAll<HTMLElement>(
          ".hero h1, .hero .chip, .hero .lead, #tentang h2, #tentang .two p, #tentang .tools-title, #skills h2, #pengalaman h2, #pengalaman .exp h3, #karya h2, #karya .wrap > p, #karya .shot figcaption, #karya .proj h3, #karya .proj .by, #karya .proj p, footer"
        )
        .forEach((el) => {
          const er = el.getBoundingClientRect();
          if (er.width < 1 || er.height < 1) return;
          let r = er;
          if (!el.classList.contains("chip") && el.tagName !== "H3") {
            const rg = document.createRange();
            rg.selectNodeContents(el);
            const tr = rg.getBoundingClientRect();
            if (tr.width > 1 && tr.height > 1) r = tr;
          }
          boxes.push({
            l: r.left - lr.left,
            t: r.top - lr.top,
            r: r.right - lr.left,
            b: r.bottom - lr.top,
          });
        });

      document
        .querySelectorAll<HTMLElement>(
          "#tentang ul.tools, #skills .skills-bar, #skills .skill-tablet, #karya .filter-bar, #kontak .collab, #pengalaman .exp, #karya .shot, #karya .pair, #skills .wide"
        )
        .forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.width < 1 || r.height < 1) return;
          boxes.push({
            l: r.left - lr.left,
            t: r.top - lr.top,
            r: r.right - lr.left,
            b: r.bottom - lr.top,
          });
        });
      protectedBoxes = boxes;

      layouts = groups.map((g) =>
        g.map((m) => {
          const r = m.getBoundingClientRect();
          const t: SlotInfo["type"] = m.classList.contains("st")
            ? "st"
            : m.classList.contains("dg")
              ? "dg"
              : "c";
          return {
            type: t,
            w: r.width,
            h: r.height,
            x: r.left - lr.left + r.width / 2,
            y: r.top - lr.top + r.height / 2,
            rgb: t === "dg" ? null : parseRGB(getComputedStyle(m).backgroundColor),
          };
        })
      );

      const maxS = Math.max(0, root.scrollHeight - VH);
      const T = secs.map((el) => el.getBoundingClientRect().top + sy);
      let lim = maxS;
      wins = new Array(S);
      for (let s = S - 1; s >= 0; s--) {
        const e = Math.min(T[s + 1] - 0.12 * VH, lim);
        const L = Math.min(0.72 * VH, 0.72 * Math.max(T[s + 1] - T[s], 0.3 * VH));
        const y0 = Math.max(0, e - L);
        wins[s] = [y0, Math.max(e, y0 + 1)];
        lim = y0 - 0.08 * VH;
      }
    };

    const off = (sl: SlotInfo, kind: "in" | "out", s: number): SlotInfo => {
      const left = sl.x < W / 2;
      return {
        type: sl.type,
        w: sl.w,
        h: sl.h,
        rgb: sl.rgb,
        x: left ? -sl.w - 90 : W + sl.w + 90,
        y: kind === "in" ? wins[s][0] + 0.55 * VH : sl.y + 140,
      };
    };

    const plan = (): Actor[] => {
      const out: Actor[] = [];
      const mk = (type: Actor["type"], birth: number): Actor => {
        const a: Actor = {
          type,
          birth,
          last: undefined,
          st: {},
          amp: AMP[out.length % AMP.length] * (type === "dg" ? 0.7 : 1),
          dir: out.length % 2 ? -1 : 1,
          el: null,
          w: -1,
          h: -1,
          tr: "",
          ro: "",
          sc: "",
          bg: "",
          op: "",
          hid: null,
        };
        out.push(a);
        return a;
      };

      let cur = layouts[0].map((sl) => {
        const a = mk(sl.type, 0);
        a.st[0] = sl;
        return a;
      });

      for (let s = 0; s < S; s++) {
        const tg = layouts[s + 1];
        const pairs: { i: number; j: number; d: number }[] = [];
        cur.forEach((a, i) => {
          const sl = a.st[s];
          tg.forEach((t, j) => {
            if (t.type === a.type) {
              pairs.push({ i, j, d: Math.hypot(sl.x - t.x, sl.y - t.y) });
            }
          });
        });
        pairs.sort((p, q) => p.d - q.d);
        const usedI: Record<number, number> = {};
        const usedJ: Record<number, number> = {};
        const next: Actor[] = new Array(tg.length);
        pairs.forEach((p) => {
          if (usedI[p.i] || usedJ[p.j]) return;
          usedI[p.i] = usedJ[p.j] = 1;
          const a = cur[p.i];
          a.st[s + 1] = tg[p.j];
          next[p.j] = a;
        });
        cur.forEach((a, i) => {
          if (!usedI[i]) a.last = s;
        });
        tg.forEach((t, j) => {
          if (!usedJ[j]) {
            const a = mk(t.type, s + 1);
            a.st[s + 1] = t;
            next[j] = a;
          }
        });
        cur = next;
      }

      out.forEach((a) => {
        if (a.birth > 0) a.offIn = off(a.st[a.birth], "in", a.birth - 1);
        if (a.last !== undefined) a.offOut = off(a.st[a.last], "out", a.last);
      });
      return out;
    };

    const target = () => {
      const y = window.pageYOffset;
      let p = 0;
      for (let s = 0; s < wins.length; s++) {
        let u = (y - wins[s][0]) / (wins[s][1] - wins[s][0]);
        u = u < 0 ? 0 : u > 1 ? 1 : u;
        p += smooth(u);
      }
      return p;
    };

    const render = () => {
      const p = pD;
      let seg = Math.floor(p);
      if (seg > S - 1) seg = S - 1;
      if (seg < 0) seg = 0;
      const f = p - seg;
      const sw = Math.sin(Math.PI * f);

      list.forEach((a) => {
        if (!a.el) return;
        const A =
          a.st[seg] ||
          (seg === a.birth - 1
            ? a.offIn
            : a.last !== undefined && seg === a.last + 1
              ? a.offOut
              : undefined);
        const B =
          a.st[seg + 1] ||
          (seg + 1 === a.birth - 1
            ? a.offIn
            : a.last !== undefined && seg === a.last
              ? a.offOut
              : undefined);
        const hide = !(A && B);
        if (hide !== a.hid) {
          a.el.style.visibility = hide ? "hidden" : "";
          a.hid = hide;
        }
        if (hide || !A || !B) return;

        const ampScale = W >= 1280 ? 1 : W >= 900 ? 0.55 : 0.25;
        const w = Math.round(lerp(A.w, B.w, f));
        const h = Math.round(lerp(A.h, B.h, f));
        const x = lerp(A.x, B.x, f) + a.amp * ampScale * sw;
        const y = lerp(A.y, B.y, f);
        const st = a.el.style;

        const al = x - w / 2;
        const at = y - h / 2;
        const ar = x + w / 2;
        const ab = y + h / 2;
        let minDist = 999;
        for (let bi = 0; bi < protectedBoxes.length; bi++) {
          const b = protectedBoxes[bi];
          if (b.b < at - 28 || b.t > ab + 28) continue;
          const dist = boxDist(al, at, ar, ab, b);
          if (dist < minDist) {
            minDist = dist;
            if (minDist <= 8) break;
          }
        }
        const safeOp = minDist <= 8 ? 0 : minDist >= 26 ? 1 : (minDist - 8) / 18;
        const opStr = safeOp >= 0.99 ? "1" : safeOp <= 0.01 ? "0" : safeOp.toFixed(2);
        if (opStr !== a.op) {
          st.opacity = opStr;
          st.setProperty("--op", opStr);
          a.op = opStr;
        }

        if (w !== a.w) {
          st.width = `${w}px`;
          a.w = w;
        }
        if (h !== a.h) {
          st.height = `${h}px`;
          a.h = h;
        }
        const tr = `${(x - w / 2).toFixed(1)}px ${(y - h / 2).toFixed(1)}px`;
        if (tr !== a.tr) {
          st.translate = tr;
          a.tr = tr;
        }
        if (a.type === "st") {
          const ro = `${(a.dir * 90 * p).toFixed(1)}deg`;
          if (ro !== a.ro) {
            st.rotate = ro;
            a.ro = ro;
          }
        }
        if (a.type !== "dg") {
          const sc = (1 + 0.2 * sw).toFixed(3);
          if (sc !== a.sc) {
            st.scale = sc;
            a.sc = sc;
          }
          if (A.rgb && B.rgb) {
            const bg = `rgb(${Math.round(lerp(A.rgb[0], B.rgb[0], f))},${Math.round(
              lerp(A.rgb[1], B.rgb[1], f)
            )},${Math.round(lerp(A.rgb[2], B.rgb[2], f))})`;
            if (bg !== a.bg) {
              st.backgroundColor = bg;
              a.bg = bg;
            }
          }
        }
      });
    };

    const build = () => {
      measure();
      const np = plan();
      const k = np.map((a) => a.type).join();
      if (k !== key) {
        layer.textContent = "";
        np.forEach((a, i) => {
          const el = document.createElement("i");
          el.className = `actor ${a.type}`;
          if (firstBuild && a.birth === 0) {
            const d = 0.3 + i * 0.09;
            el.classList.add("actor-in");
            if (noFx) el.classList.add("nofx");
            el.style.setProperty("--d", `${d.toFixed(2)}s`);
            const timerId = window.setTimeout(() => {
              el.classList.remove("actor-in", "nofx");
            }, (d + 0.95) * 1000);
            timers.push(timerId);
          }
          a.el = el;
          layer.appendChild(el);
        });
        key = k;
      } else {
        np.forEach((a, i) => {
          a.el = list[i].el;
        });
      }
      list = np;
      firstBuild = false;
      pD = target();
      render();
    };

    const tick = (t: number) => {
      raf = 0;
      const dt = Math.min(0.05, (t - lastT) / 1000 || 0.016);
      lastT = t;
      const pT = target();
      const d = pT - pD;
      if (Math.abs(d) < 0.0007) {
        pD = pT;
        render();
        return;
      }
      pD += d * (1 - Math.exp(-dt / 0.09));
      render();
      raf = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!raf) {
        lastT = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const later = () => {
      if (pending) return;
      pending = requestAnimationFrame(() => {
        pending = 0;
        build();
      });
    };

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", later);
    window.addEventListener("load", later);
    const ro = window.ResizeObserver ? new ResizeObserver(later) : null;
    ro?.observe(body);
    document.fonts?.ready.then(later);
    build();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (pending) cancelAnimationFrame(pending);
      timers.forEach((id) => clearTimeout(id));
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", later);
      window.removeEventListener("load", later);
      ro?.disconnect();
      root.classList.remove("bgfx-on");
      layer.remove();
    };
  }, []);

  // Subtle pointer parallax on hero arch & about orb (desktop pointer only)
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }
    const hero = document.querySelector<HTMLElement>(".hero");
    const arch = document.querySelector<HTMLElement>(".hero .arch");
    const orb = document.querySelector<HTMLElement>("#tentang .orb");

    const bindParallax = (container: HTMLElement | null, target: HTMLElement | null) => {
      if (!container || !target) return () => {};
      const onMove = (e: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        target.style.setProperty("--px", (nx * 10).toFixed(1));
        target.style.setProperty("--py", (ny * 10).toFixed(1));
      };
      const onLeave = () => {
        target.style.setProperty("--px", "0");
        target.style.setProperty("--py", "0");
      };
      container.addEventListener("mousemove", onMove, { passive: true });
      container.addEventListener("mouseleave", onLeave);
      return () => {
        container.removeEventListener("mousemove", onMove);
        container.removeEventListener("mouseleave", onLeave);
      };
    };

    const unbindHero = bindParallax(hero, arch);
    const unbindOrb = bindParallax(orb, orb);
    return () => {
      unbindHero();
      unbindOrb();
    };
  }, []);

  return null;
}
