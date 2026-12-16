"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/data/portfolio";
import { isSfxEnabled, playSfx, setSfxEnabled, subscribeSfx } from "@/lib/sfx";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const [sfxOn, setSfxOn] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("nav-js");
    setSfxOn(isSfxEnabled());
    const unsubSfx = subscribeSfx(setSfxOn);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen((prev) => {
          if (prev) btnRef.current?.focus();
          return false;
        });
      }
    };

    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const mq = window.matchMedia("(min-width: 761px)");
    const onMqChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };

    let rafId = 0;
    const updateScrollState = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      navRef.current?.style.setProperty("--scroll-pct", `${pct.toFixed(2)}%`);

      const navOffset = (navRef.current?.offsetHeight ?? 64) + 32;
      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.querySelector<HTMLElement>(item.href);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= navOffset && rect.bottom > 40) {
          current = item.href;
        }
      }
      if (!current && window.innerHeight + window.scrollY >= doc.scrollHeight - 24) {
        current = NAV_ITEMS[NAV_ITEMS.length - 1]?.href ?? "";
      }
      setActiveHref(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClickOutside);
    mq.addEventListener("change", onMqChange);

    return () => {
      unsubSfx();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClickOutside);
      mq.removeEventListener("change", onMqChange);
    };
  }, []);

  return (
    <nav ref={navRef}>
      <div className="wrap">
        <a
          href="#"
          className="brand"
          onClick={() => playSfx("click")}
          aria-label="Kembali ke atas"
        >
          <b>@zoel_je</b>
        </a>

        <div className="nav-actions">
          <button
            type="button"
            className={sfxOn ? "sfx-btn on" : "sfx-btn"}
            aria-pressed={sfxOn}
            aria-label={sfxOn ? "Matikan suara efek 8-bit" : "Aktifkan suara efek 8-bit"}
            title={sfxOn ? "Efek suara 8-bit aktif" : "Aktifkan efek suara 8-bit"}
            onClick={() => setSfxEnabled(!sfxOn)}
          >
            <span aria-hidden="true">{sfxOn ? "♪ ON" : "♪ SFX"}</span>
          </button>

          <button
            ref={btnRef}
            className="burger"
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => {
              playSfx("click");
              setOpen((prev) => !prev);
            }}
          >
            <span />
            <span />
            <span />
          </button>

          <ul id="menu" className={open ? "open" : undefined}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={isActive ? "active" : undefined}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => {
                      playSfx("click");
                      setOpen(false);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
