"use client";

import { useEffect, useState } from "react";
import { playSfx } from "@/lib/sfx";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      className={visible ? "back-top show" : "back-top"}
      aria-label="Kembali ke paling atas"
      title="Kembali ke atas"
      onClick={() => {
        playSfx("step");
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }}
    >
      <span aria-hidden="true">▲</span> TOP
    </button>
  );
}
