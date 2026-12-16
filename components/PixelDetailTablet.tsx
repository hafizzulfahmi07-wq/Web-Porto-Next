"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { scrollRevealedIntoView } from "@/lib/autoScroll";

interface PixelDetailTabletProps {
  id: string;
  title: string;
  description: string;
  accent: string;
  anchorEl: HTMLElement | null;
  closeLabel: string;
  onClose: () => void;
}

/**
 * Panel tablet pixel abu-abu yang membesar dari tombol/ikon pemicunya.
 */
export function PixelDetailTablet({
  id,
  title,
  description,
  accent,
  anchorEl,
  closeLabel,
  onClose,
}: PixelDetailTabletProps) {
  const tabletRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const tablet = tabletRef.current;
    if (!tablet) return;
    scrollRevealedIntoView(tablet);
    if (!anchorEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof tablet.animate !== "function") return;

    const btnRect = anchorEl.getBoundingClientRect();
    const tabRect = tablet.getBoundingClientRect();
    if (tabRect.width < 1 || tabRect.height < 1) return;

    const dx = btnRect.left + btnRect.width / 2 - (tabRect.left + tabRect.width / 2);
    const dy = btnRect.top + btnRect.height / 2 - (tabRect.top + tabRect.height / 2);
    const sx = Math.max(0.16, Math.min(1, btnRect.width / tabRect.width));
    const sy = Math.max(0.16, Math.min(1, btnRect.height / tabRect.height));

    tablet.getAnimations().forEach((a) => a.cancel());
    const anim = tablet.animate(
      [
        {
          transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
          opacity: 0.25,
        },
        {
          transform: "translate(0px, 0px) scale(1.015, 1.015)",
          opacity: 1,
          offset: 0.78,
        },
        {
          transform: "translate(0px, 0px) scale(1, 1)",
          opacity: 1,
        },
      ],
      {
        duration: 360,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      }
    );

    scrollRevealedIntoView(tablet);

    return () => anim.cancel();
  }, [title, anchorEl]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      ref={tabletRef}
      id={id}
      className="skill-tablet"
      role="region"
      aria-label={title}
      style={{ "--tablet-accent": accent } as React.CSSProperties}
    >
      <div className="tablet-bezel">
        <div className="tablet-dots" aria-hidden="true">
          <i className="td-y" />
          <i className="td-r" />
          <i className="td-b" />
        </div>
        <button
          type="button"
          className="tablet-close"
          aria-label={closeLabel}
          title="Tutup"
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <div className="tablet-screen">
        <h3 className="tablet-title">{title}</h3>
        <p className="tablet-desc">{description}</p>
      </div>
    </div>
  );
}
