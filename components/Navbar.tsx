"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/data/portfolio";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("nav-js");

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

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClickOutside);
    mq.addEventListener("change", onMqChange);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClickOutside);
      mq.removeEventListener("change", onMqChange);
    };
  }, []);

  return (
    <nav ref={navRef}>
      <div className="wrap">
        <b>@zoel_je</b>
        <button
          ref={btnRef}
          className="burger"
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
        <ul id="menu" className={open ? "open" : undefined}>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
