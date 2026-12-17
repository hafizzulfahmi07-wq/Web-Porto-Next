"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { GALLERY_ITEMS, PROJECTS } from "@/data/portfolio";
import { scrollRevealedIntoView } from "@/lib/autoScroll";
import { playSfx } from "@/lib/sfx";

type FilterKey = "all" | "social" | "holiday" | "projects";

interface LightboxEntry {
  src: string;
  alt: string;
  caption: string;
}

const FILTERS: { key: FilterKey; label: string; count: number; colorClass: string }[] = [
  {
    key: "social",
    label: "Konten Sosial",
    count: GALLERY_ITEMS.filter((i) => i.category === "social").length,
    colorClass: "f-blue",
  },
  {
    key: "holiday",
    label: "Hari Besar",
    count: GALLERY_ITEMS.filter((i) => i.category === "holiday").length,
    colorClass: "f-red",
  },
  {
    key: "projects",
    label: "Proyek Klien",
    count: PROJECTS.length,
    colorClass: "f-green",
  },
  {
    key: "all",
    label: "Semua",
    count: GALLERY_ITEMS.length + PROJECTS.length,
    colorClass: "f-all",
  },
];

export function PortfolioGallery() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const lbImgRef = useRef<HTMLImageElement>(null);
  const lbBarRef = useRef<HTMLDivElement>(null);
  const lbCloseRef = useRef<HTMLButtonElement>(null);
  const sourceRectRef = useRef<DOMRect | null>(null);
  const transitionKindRef = useRef<"open" | "step" | null>(null);
  const touchStartX = useRef<number | null>(null);
  const filterBarRef = useRef<HTMLDivElement>(null);

  const visibleGallery = useMemo(() => {
    if (filter === "projects") return [];
    if (filter === "all") {
      return [
        ...GALLERY_ITEMS.filter((item) => item.category === "social"),
        ...GALLERY_ITEMS.filter((item) => item.category === "holiday"),
      ];
    }
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const showProjects = filter === "all" || filter === "projects";

  const lightboxEntries = useMemo<LightboxEntry[]>(() => {
    const entries: LightboxEntry[] = visibleGallery.map((item) => ({
      src: item.src,
      alt: item.alt,
      caption: item.caption,
    }));
    if (showProjects) {
      PROJECTS.forEach((proj) => {
        proj.images.forEach((img) => {
          entries.push({
            src: img.src,
            alt: img.alt,
            caption: `${proj.title} · ${proj.client}`,
          });
        });
      });
    }
    return entries;
  }, [visibleGallery, showProjects]);

  const activeEntry = activeIndex !== null ? lightboxEntries[activeIndex] ?? null : null;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!activeEntry) {
      if (dialog.open) {
        dialog.close();
      }
      return;
    }

    if (!dialog.open && dialog.showModal) {
      dialog.showModal();
    }

    const kind = transitionKindRef.current;
    const srcRect = sourceRectRef.current;
    transitionKindRef.current = null;
    sourceRectRef.current = null;

    if (!kind || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lbImg = lbImgRef.current;
    const stage = stageRef.current;
    const frame = frameRef.current;
    const lbBar = lbBarRef.current;
    const lbClose = lbCloseRef.current;

    if (kind === "step") {
      if (lbImg) {
        lbImg.getAnimations().forEach((anim) => anim.cancel());
        lbImg.animate(
          [
            { opacity: 0.35, transform: "scale(0.95)" },
            { opacity: 1, transform: "scale(1)" },
          ],
          { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      }
      return;
    }

    const runOpenZoom = () => {
      const targetEl = frame ?? lbImg;
      const dstRect = targetEl?.getBoundingClientRect();
      if (targetEl && srcRect && srcRect.width > 0 && dstRect && dstRect.width > 0 && dstRect.height > 0) {
        const dx = srcRect.left + srcRect.width / 2 - (dstRect.left + dstRect.width / 2);
        const dy = srcRect.top + srcRect.height / 2 - (dstRect.top + dstRect.height / 2);
        const sx = Math.max(0.14, Math.min(0.95, srcRect.width / dstRect.width));
        const sy = Math.max(0.14, Math.min(0.95, srcRect.height / dstRect.height));
        targetEl.getAnimations().forEach((anim) => anim.cancel());
        targetEl.animate(
          [
            {
              opacity: 0.35,
              transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
            },
            {
              opacity: 1,
              transform: "translate3d(0, 0, 0) scale(1.015)",
              offset: 0.8,
            },
            {
              opacity: 1,
              transform: "translate3d(0, 0, 0) scale(1)",
            },
          ],
          { duration: 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      } else if (stage) {
        stage.getAnimations().forEach((anim) => anim.cancel());
        stage.animate(
          [
            { opacity: 0, transform: "scale(0.84)" },
            { opacity: 1, transform: "scale(1)" },
          ],
          { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      }

      if (lbBar) {
        lbBar.getAnimations().forEach((anim) => anim.cancel());
        lbBar.animate(
          [
            { opacity: 0, transform: "translate3d(0, 12px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          { duration: 260, delay: 90, fill: "both", easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      }

      if (lbClose) {
        lbClose.getAnimations().forEach((anim) => anim.cancel());
        lbClose.animate(
          [
            { opacity: 0, transform: "scale(0.65)" },
            { opacity: 1, transform: "scale(1)" },
          ],
          { duration: 240, delay: 110, fill: "both", easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      }
    };

    if (lbImg && !lbImg.complete) {
      lbImg.addEventListener("load", runOpenZoom, { once: true });
      return () => {
        lbImg.removeEventListener("load", runOpenZoom);
      };
    }

    runOpenZoom();
  }, [activeEntry]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        playSfx("step");
        transitionKindRef.current = "step";
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % Math.max(1, lightboxEntries.length)
        );
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        playSfx("step");
        transitionKindRef.current = "step";
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + lightboxEntries.length) % Math.max(1, lightboxEntries.length)
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, lightboxEntries.length]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
    });
    return () => cancelAnimationFrame(id);
  }, [filter]);

  const openBySrc = (src: string, originEl?: HTMLElement | null) => {
    const idx = lightboxEntries.findIndex((entry) => entry.src === src);
    if (idx >= 0) {
      const thumbImg = originEl?.querySelector("img") ?? originEl ?? null;
      sourceRectRef.current = thumbImg ? thumbImg.getBoundingClientRect() : null;
      transitionKindRef.current = "open";
      playSfx("open");
      setActiveIndex(idx);
    }
  };

  const closeLightbox = () => {
    playSfx("close");
    setActiveIndex(null);
  };

  const stepLightbox = (delta: number) => {
    if (!lightboxEntries.length) return;
    transitionKindRef.current = "step";
    playSfx("step");
    setActiveIndex((prev) => {
      if (prev === null) return 0;
      return (prev + delta + lightboxEntries.length) % lightboxEntries.length;
    });
  };

  return (
    <>
      <section id="karya">
        <span className="deco dg" style={{ width: 110, height: 44, right: "1rem", top: ".75rem" }} />
        <span className="deco st so" style={{ width: 34, height: 34, right: 150, top: "1rem" }} />
        <span className="deco c cn" style={{ width: 20, height: 20, left: "1rem", bottom: "1.2rem" }} />
        <span className="deco st sg" style={{ width: 24, height: 24, left: "24%", top: "1.5rem" }} />
        <span
          className="deco st sb"
          style={{ width: 18, height: 18, left: "max(.3rem,calc(50% - 560px))", top: "20%" }}
        />
        <span
          className="deco st sy"
          style={{ width: 22, height: 22, left: "max(.3rem,calc(50% - 560px))", top: "62%" }}
        />
        <span className="deco st so gl" style={{ width: 30, height: 30, top: "12%" }} />
        <span className="deco st sg gr" style={{ width: 26, height: 26, top: "60%" }} />
        <span className="deco c cy" style={{ width: 16, height: 16, left: "48%", top: "2.3rem" }} />
        <span
          className="deco c cr"
          style={{ width: 12, height: 12, right: "max(.3rem,calc(50% - 560px))", top: "38%" }}
        />
        <span
          className="deco c cg"
          style={{ width: 12, height: 12, right: "max(.3rem,calc(50% - 560px))", top: "74%" }}
        />
        <span className="deco c cn gr" style={{ width: 20, height: 20, top: "33%" }} />
        <span className="deco c cy gl" style={{ width: 18, height: 18, top: "82%" }} />
        <span className="deco dg" style={{ width: 66, height: 44, left: "5%", top: ".8rem" }} />
        <span className="deco dg gl" style={{ width: 44, height: 66, top: "50%" }} />
        <span className="deco dg gr" style={{ width: 66, height: 44, top: "86%" }} />

        <div className="wrap">
          <h2>Portfolio</h2>
          <p>
            Beberapa hasil desain sebagai bentuk eksplorasi kreativitas dan pengalaman saya di
            bidang desain grafis. Setiap karya dibuat dengan memperhatikan konsep, kebutuhan
            visual, serta penyampaian pesan agar menarik dan komunikatif.
          </p>

          <div ref={filterBarRef} className="filter-bar" role="tablist" aria-label="Filter kategori portfolio">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-btn ${f.colorClass}${active ? " active" : ""}`}
                  onClick={() => {
                    playSfx("click");
                    setFilter(f.key);
                    scrollRevealedIntoView(filterBarRef.current);
                  }}
                >
                  <span>{f.label}</span>
                  <span className="count">{f.count}</span>
                </button>
              );
            })}
          </div>

          {visibleGallery.length > 0 && (
            <div className="gallery cols" data-filtered={filter !== "all" ? "true" : undefined}>
              {visibleGallery.map((item) => (
                <figure
                  key={item.src}
                  className="shot exp-card"
                  tabIndex={0}
                  role="button"
                  aria-label={`Perbesar: ${item.caption}`}
                  onClick={(e) => openBySrc(item.src, e.currentTarget)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openBySrc(item.src, e.currentTarget);
                    }
                  }}
                >
                  <div className="media">
                    <img
                      className="thumb"
                      src={item.src}
                      width={item.width}
                      height={item.height}
                      alt={item.alt}
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="exp-title-row">
                    <span className="skill-cue" aria-hidden="true" />
                    <span className="shot-title">{item.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {showProjects &&
            PROJECTS.map((project, idx) => (
              <div
                key={project.title}
                className="proj"
                data-filtered={filter !== "all" ? "true" : undefined}
                style={
                  idx === 0 && filter === "all" && project.marginTopRem
                    ? { marginTop: `${project.marginTopRem}rem` }
                    : undefined
                }
              >
                <div className="pair">
                  {project.images.map((img) => (
                    <button
                      key={img.src}
                      type="button"
                      className="pair-shot"
                      aria-label={`Perbesar: ${img.alt}`}
                      onClick={(e) => openBySrc(img.src, e.currentTarget)}
                    >
                      <img
                        className={img.highlightClass}
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
                <div>
                  <h3>{project.title}</h3>
                  <div className="by">{project.client}</div>
                  <p>{project.description}</p>
                </div>
              </div>
            ))}
        </div>
      </section>

      <dialog
        ref={dialogRef}
        id="lb"
        aria-label="Pratinjau karya"
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeLightbox();
          }
        }}
        onClose={() => setActiveIndex(null)}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const dx = endX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) > 45) {
            stepLightbox(dx < 0 ? 1 : -1);
          }
        }}
      >
        {activeEntry && activeIndex !== null && (
          <div ref={stageRef} className="lb-stage">
            <div ref={frameRef} className="lb-frame">
              <img ref={lbImgRef} src={activeEntry.src} alt={activeEntry.alt} />
              <button
                ref={lbCloseRef}
                type="button"
                className="lb-close"
                aria-label="Tutup"
                onClick={closeLightbox}
              >
                ×
              </button>
            </div>

            <div ref={lbBarRef} className="lb-bar">
              <button
                type="button"
                className="lb-nav"
                aria-label="Karya sebelumnya"
                onClick={() => stepLightbox(-1)}
              >
                ←
              </button>
              <div className="lb-meta">
                <span className="lb-cap">{activeEntry.caption}</span>
                <span className="lb-cnt">
                  {activeIndex + 1} / {lightboxEntries.length}
                </span>
              </div>
              <button
                type="button"
                className="lb-nav"
                aria-label="Karya berikutnya"
                onClick={() => stepLightbox(1)}
              >
                →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
