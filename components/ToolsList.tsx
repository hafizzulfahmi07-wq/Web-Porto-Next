"use client";

import { useEffect, useRef, useState } from "react";
import { TOOLS, type ToolItem } from "@/data/portfolio";
import { playSfx } from "@/lib/sfx";

function CanvaIcon() {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cv" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#00C4CC" />
          <stop offset="1" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="23" fill="url(#cv)" />
      <text
        x="24"
        y="29"
        textAnchor="middle"
        fontFamily="Georgia,serif"
        fontStyle="italic"
        fontWeight="700"
        fontSize="13"
        fill="#fff"
      >
        Canva
      </text>
    </svg>
  );
}

function ChatGptIcon() {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="11" fill="#10a37f" />
      <path
        transform="translate(9 9) scale(1.25)"
        fill="#fff"
        d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
      />
    </svg>
  );
}

function ToolIcon({ tool }: { tool: ToolItem }) {
  if (tool.id === "canva") return <CanvaIcon />;
  if (tool.id === "chatgpt") return <ChatGptIcon />;
  return <img src={tool.imageSrc} alt="" width={46} height={46} />;
}

export function ToolsList() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [alignOverrides, setAlignOverrides] = useState<Record<number, "left" | "right">>({});
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  const updateTooltipAlign = (index: number) => {
    if (window.innerWidth <= 760) return;
    const li = itemRefs.current[index];
    if (!li) return;
    const rect = li.getBoundingClientRect();
    const tipWidth = 230;
    const margin = 16;

    // Jika item terlalu kanan (tidak cukup lebar ke kanan), ratakan ke kanan; jika terlalu kiri, ratakan ke kiri
    if (rect.left + tipWidth > window.innerWidth - margin && rect.right - tipWidth >= margin) {
      setAlignOverrides((prev) => ({ ...prev, [index]: "right" }));
    } else if (rect.right - tipWidth < margin) {
      setAlignOverrides((prev) => ({ ...prev, [index]: "left" }));
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenIndex(null);
        const active = document.activeElement;
        if (active instanceof HTMLElement && listRef.current?.contains(active)) {
          active.blur();
        }
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (listRef.current && !listRef.current.contains(e.target as Node)) {
        setOpenIndex(null);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClickOutside);
    };
  }, []);

  return (
    <ul
      ref={listRef}
      className="tools"
      aria-label="Tools yang digunakan"
      data-tool-open={openIndex !== null ? "true" : undefined}
    >
      {TOOLS.map((tool, index) => {
        const isOpen = openIndex === index;
        const tipId = `tool-tip-${tool.id}`;
        return (
          <li
            key={tool.id}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            className={isOpen ? "open" : undefined}
            onMouseEnter={() => updateTooltipAlign(index)}
          >
            <button
              type="button"
              className="tool-btn"
              aria-label={tool.name}
              aria-expanded={isOpen}
              aria-describedby={tipId}
              onClick={() => {
                updateTooltipAlign(index);
                setOpenIndex((prev) => {
                  const next = prev === index ? null : index;
                  playSfx(next === null ? "close" : "open");
                  return next;
                });
              }}
              onFocus={() => updateTooltipAlign(index)}
            >
              <ToolIcon tool={tool} />
            </button>
            <div
              id={tipId}
              className="tip"
              role="tooltip"
              data-align={alignOverrides[index]}
            >
              <b>{tool.name}</b>
              <span>{tool.description}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
