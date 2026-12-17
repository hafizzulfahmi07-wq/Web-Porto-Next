"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/data/portfolio";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { CyberpunkBackdrop, type ThemeMode } from "./CyberpunkBackdrop";
import { DesignerLogo } from "./DesignerLogo";
import { ExperienceSection } from "./ExperienceSection";
import { PortfolioGallery } from "./PortfolioGallery";
import { SkillsSection } from "./SkillsSection";
import { ToolsSection } from "./ToolsSection";

type PageId = "tentang" | "tools" | "skills" | "pengalaman" | "karya" | "kontak";

interface AppPageDef {
  id: PageId;
  label: string;
  themeClass: string;
  accent: string;
}

const APP_PAGES: AppPageDef[] = [
  { id: "tentang", label: "Perkenalan", themeClass: "app-about", accent: "#f4bd16" },
  { id: "tools", label: "Tools", themeClass: "app-tools", accent: "#ff8c24" },
  { id: "skills", label: "Skills", themeClass: "app-skills", accent: "#39b54a" },
  { id: "pengalaman", label: "Pengalaman", themeClass: "app-exp", accent: "#2d9cdb" },
  { id: "karya", label: "Portfolio", themeClass: "app-work", accent: "#e94435" },
  { id: "kontak", label: "Kontak", themeClass: "app-contact", accent: "#a855f7" },
];

function AppThemeIcon({ id }: { id: PageId }) {
  switch (id) {
    case "tentang":
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" fill="#181b28" />
          <rect x="4" y="5" width="16" height="14" fill="#fff7d6" />
          <rect x="4" y="5" width="16" height="3" fill="#f4bd16" />
          <rect x="6" y="10" width="4" height="4" fill="#1f2228" />
          <rect x="5" y="15" width="6" height="3" fill="#2d9cdb" />
          <rect x="13" y="10" width="5" height="2" fill="#1f2228" />
          <rect x="13" y="13" width="5" height="2" fill="#e94435" />
          <rect x="13" y="16" width="3" height="2" fill="#39b54a" />
        </svg>
      );
    case "tools":
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="6" width="18" height="14" fill="#181b28" />
          <rect x="9" y="4" width="6" height="3" fill="#181b28" />
          <rect x="10" y="5" width="4" height="2" fill="#ffd9a0" />
          <rect x="4" y="7" width="16" height="12" fill="#ffedd5" />
          <rect x="4" y="7" width="16" height="4" fill="#ff8c24" />
          <rect x="6" y="13" width="3" height="3" fill="#31a8ff" />
          <rect x="10" y="13" width="3" height="3" fill="#ff9a00" />
          <rect x="14" y="13" width="2" height="3" fill="#00c4cc" />
          <rect x="16" y="13" width="2" height="3" fill="#10a37f" />
        </svg>
      );
    case "skills":
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" fill="#181b28" />
          <rect x="4" y="5" width="16" height="14" fill="#a8f5b2" />
          <rect x="6" y="7" width="12" height="9" fill="#e9ecf1" />
          <rect x="10" y="17" width="4" height="1" fill="#181b28" />
          <rect x="8" y="12" width="2" height="2" fill="#e94435" />
          <rect x="10" y="10" width="2" height="2" fill="#f4bd16" />
          <rect x="12" y="8" width="3" height="3" fill="#1f2228" />
          <rect x="14" y="6" width="2" height="2" fill="#2d9cdb" />
        </svg>
      );
    case "pengalaman":
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="8" y="4" width="8" height="3" fill="#181b28" />
          <rect x="9" y="5" width="6" height="2" fill="#7ce8ff" />
          <rect x="3" y="7" width="18" height="13" fill="#181b28" />
          <rect x="4" y="8" width="16" height="11" fill="#2d9cdb" />
          <rect x="4" y="12" width="16" height="2" fill="#183f66" />
          <rect x="10" y="11" width="4" height="4" fill="#f4bd16" />
          <rect x="11" y="12" width="2" height="2" fill="#181b28" />
        </svg>
      );
    case "karya":
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" fill="#181b28" />
          <rect x="4" y="5" width="16" height="14" fill="#ffe3dc" />
          <rect x="6" y="7" width="12" height="10" fill="#1a1f36" />
          <rect x="7" y="8" width="3" height="3" fill="#f4bd16" />
          <rect x="7" y="14" width="4" height="3" fill="#39b54a" />
          <rect x="10" y="12" width="4" height="5" fill="#2d9cdb" />
          <rect x="13" y="13" width="4" height="4" fill="#e94435" />
          <rect x="15" y="9" width="2" height="2" fill="#38f3ff" />
        </svg>
      );
    case "kontak":
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" fill="#181b28" />
          <rect x="4" y="6" width="16" height="12" fill="#f3e8ff" />
          <rect x="5" y="7" width="2" height="2" fill="#a855f7" />
          <rect x="17" y="7" width="2" height="2" fill="#a855f7" />
          <rect x="7" y="9" width="2" height="2" fill="#a855f7" />
          <rect x="15" y="9" width="2" height="2" fill="#a855f7" />
          <rect x="9" y="11" width="6" height="2" fill="#e94435" />
          <rect x="11" y="10" width="2" height="2" fill="#f4bd16" />
        </svg>
      );
  }
}

export function TabletPortfolio() {
  const [activePage, setActivePage] = useState<PageId | null>(null);
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [reenterHome, setReenterHome] = useState(false);
  const [homeVisitKey, setHomeVisitKey] = useState(0);
  const [clockText, setClockText] = useState("21:00");
  const iconRefs = useRef<Partial<Record<PageId, HTMLButtonElement | null>>>({});
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabItemRefs = useRef<Partial<Record<PageId, HTMLButtonElement | null>>>({});
  const windowRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const lastLaunchSourceRef = useRef<PageId | null>(null);

  const activeDef = APP_PAGES.find((p) => p.id === activePage) ?? null;

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      setClockText(`${hh}:${mm}`);
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);

    const rawHash = window.location.hash.replace(/^#/, "");
    const matched = NAV_ITEMS.find((item) => item.href === `#${rawHash}`);
    if (matched) {
      setReenterHome(true);
      setActivePage(rawHash as PageId);
    }

    try {
      const savedTheme = window.localStorage.getItem("porto-theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
        document.documentElement.dataset.theme = savedTheme;
      }
    } catch {
      // Abaikan jika storage dibatasi
    }

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        window.localStorage.setItem("porto-theme", next);
      } catch {
        // Abaikan
      }
      return next;
    });
  };

  useEffect(() => {
    if (!activePage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      if (document.querySelector("dialog[open], .exp .media.open, .skill-tablet")) return;
      goHome();
    };
    document.addEventListener("keydown", onKeyDown);

    const tabsEl = tabsRef.current;
    const onTabsWheel = (e: WheelEvent) => {
      if (!tabsEl || tabsEl.scrollWidth <= tabsEl.clientWidth) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta === 0) return;
      e.preventDefault();
      tabsEl.scrollLeft += delta;
    };
    if (tabsEl) {
      tabsEl.addEventListener("wheel", onTabsWheel, { passive: false });
    }

    const activeTabEl = tabItemRefs.current[activePage];
    if (activeTabEl) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      activeTabEl.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });
    }

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (tabsEl) {
        tabsEl.removeEventListener("wheel", onTabsWheel);
      }
    };
  }, [activePage]);

  useLayoutEffect(() => {
    if (!activePage) return;
    const win = windowRef.current;
    if (!win) return;

    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const srcId = lastLaunchSourceRef.current;
    const btn = srcId ? iconRefs.current[srcId] : null;
    lastLaunchSourceRef.current = null;

    if (reduced) return;

    win.getAnimations().forEach((anim) => anim.cancel());

    if (btn) {
      const btnRect = btn.getBoundingClientRect();
      const winRect = win.getBoundingClientRect();
      if (btnRect.width > 0 && winRect.width > 0 && winRect.height > 0) {
        const dx = btnRect.left + btnRect.width / 2 - (winRect.left + winRect.width / 2);
        const dy = btnRect.top + btnRect.height / 2 - (winRect.top + winRect.height / 2);
        const sx = Math.max(0.14, Math.min(0.42, btnRect.width / winRect.width));
        const sy = Math.max(0.14, Math.min(0.42, btnRect.height / winRect.height));

        win.animate(
          [
            {
              opacity: 0,
              transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
            },
            {
              opacity: 1,
              transform: "translate3d(0, 0, 0) scale(1.01)",
              offset: 0.78,
            },
            {
              opacity: 1,
              transform: "translate3d(0, 0, 0) scale(1)",
            },
          ],
          {
            duration: 340,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          }
        );
        return;
      }
    }

    win.animate(
      [
        { opacity: 0, transform: "translate3d(0, 14px, 0) scale(0.97)" },
        { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
      ],
      {
        duration: 240,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      }
    );
  }, [activePage]);

  const openPage = (pageId: PageId, fromHomeIcon = false) => {
    if (fromHomeIcon) {
      lastLaunchSourceRef.current = pageId;
    }
    setReenterHome(true);
    setActivePage(pageId);
    try {
      window.history.replaceState(null, "", `#${pageId}`);
    } catch {
      // Abaikan jika history dibatasi
    }
  };

  const goHome = () => {
    setReenterHome(true);
    setHomeVisitKey((k) => k + 1);
    setActivePage(null);
    try {
      window.history.replaceState(null, "", window.location.pathname);
    } catch {
      // Abaikan
    }
  };

  return (
    <div className={theme === "light" ? "os-viewport theme-light" : "os-viewport"}>
      <CyberpunkBackdrop theme={theme} />

      <div className="tablet-stage">
        <div className="os-tablet-bezel" role="application" aria-label="Portfolio Tablet OS">
          <div className="tablet-hardware-top" aria-hidden="true">
            <span className="tablet-cam" />
            <span className="tablet-speaker" />
            <span className="tablet-led" />
          </div>

          <div className="os-tablet-screen">
            <div className="os-crt-flash" aria-hidden="true" />
            <div className="os-boot-screen">
              {/* Status Bar OS */}
              <header className="os-statusbar">
                <div className="os-status-left">
                  <button
                    type="button"
                    className="os-brand-btn"
                    aria-label="Zul Fahmi Hafizd — Kembali ke Beranda"
                    title="Zul Fahmi Hafizd"
                    onClick={() => {
                      if (activePage) goHome();
                    }}
                  >
                    <span className="os-status-dot" aria-hidden="true" />
                    <DesignerLogo className="os-brand-logo" />
                  </button>
                  {activeDef ? (
                    <span className="os-active-pill" style={{ borderColor: activeDef.accent }}>
                      {activeDef.label}
                    </span>
                  ) : (
                    <span className="os-home-tag">HOME OS</span>
                  )}
                </div>

                <div className="os-status-right">
                  {activePage ? (
                    <button
                      type="button"
                      className="os-home-btn"
                      onClick={goHome}
                      aria-label="Kembali ke beranda tablet"
                    >
                      &lt; HOME
                    </button>
                  ) : null}
                  <span className="os-clock" aria-label="Jam sistem">
                    {clockText}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={theme === "light"}
                    aria-label={theme === "light" ? "Kembali ke Dark Mode" : "Aktifkan Light Mode"}
                    title={theme === "light" ? "Kembali ke Dark Mode" : "Aktifkan Light Mode"}
                    className={
                      theme === "light" ? "os-theme-switch is-light" : "os-theme-switch is-dark"
                    }
                    onClick={toggleTheme}
                  >
                    <span className="os-theme-ico" aria-hidden="true">
                      {theme === "light" ? (
                        <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
                          <rect x="7" y="1" width="2" height="2" fill="#f59e0b" />
                          <rect x="7" y="13" width="2" height="2" fill="#f59e0b" />
                          <rect x="1" y="7" width="2" height="2" fill="#f59e0b" />
                          <rect x="13" y="7" width="2" height="2" fill="#f59e0b" />
                          <rect x="3" y="3" width="2" height="2" fill="#fbbf24" />
                          <rect x="11" y="3" width="2" height="2" fill="#fbbf24" />
                          <rect x="3" y="11" width="2" height="2" fill="#fbbf24" />
                          <rect x="11" y="11" width="2" height="2" fill="#fbbf24" />
                          <rect x="5" y="5" width="6" height="6" fill="#fbbf24" />
                          <rect x="6" y="6" width="3" height="3" fill="#fef08a" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
                          <rect x="6" y="2" width="5" height="2" fill="#fde047" />
                          <rect x="4" y="4" width="4" height="2" fill="#fde047" />
                          <rect x="3" y="6" width="3" height="4" fill="#fde047" />
                          <rect x="4" y="10" width="4" height="2" fill="#fde047" />
                          <rect x="6" y="12" width="5" height="2" fill="#fde047" />
                          <rect x="10" y="10" width="2" height="2" fill="#fde047" />
                          <rect x="11" y="4" width="2" height="2" fill="#38f3ff" />
                        </svg>
                      )}
                    </span>
                    <span className="os-theme-track" aria-hidden="true">
                      <span className="os-theme-thumb" />
                    </span>
                  </button>
                </div>
              </header>

              {/* Konten Layar: Home Screen atau Jendela App Aktif */}
              {!activePage ? (
                <div
                  key={homeVisitKey}
                  className={reenterHome ? "os-home os-home--reenter" : "os-home"}
                >
                  <section className="os-hero" aria-label="Pembuka Portfolio">
                    <div className="os-hero-copy">
                      <h1 className="os-title-drop">
                        Creative
                        <br />
                        Portfolio
                      </h1>
                      <div className="os-hero-meta">
                        <span className="chip os-chip-drop">ZUL FAHMI HAFIZD</span>
                        <p className="os-lead-drop">
                          Graphic designer untuk flyer, konten sosial media, dan visual brand.
                          Terbuka untuk proyek freelance.
                        </p>
                      </div>
                    </div>

                    <div className="arch os-arch" aria-hidden="true">
                      <span className="dot y" />
                      <span className="star o" />
                      <span className="star g" />
                      <span className="dots a" />
                      <span className="dots b" />
                      <img className="cut" src="/images/hero-portrait.webp" alt="Zul Fahmi Hafizd" />
                    </div>
                  </section>

                  <nav className="os-launcher" aria-label="Menu halaman portfolio">
                    <div className="os-app-grid">
                      {APP_PAGES.map((app, index) => (
                        <button
                          key={app.id}
                          ref={(el) => {
                            iconRefs.current[app.id] = el;
                          }}
                          type="button"
                          className={`os-app ${app.themeClass}`}
                          style={
                            {
                              "--app-accent": app.accent,
                              "--app-idx": index,
                            } as React.CSSProperties
                          }
                          onClick={() => openPage(app.id, true)}
                        >
                          <span className="os-app-tile">
                            <AppThemeIcon id={app.id} />
                          </span>
                          <span className="os-app-label">{app.label}</span>
                        </button>
                      ))}
                    </div>
                  </nav>
                </div>
              ) : (
                <div
                  ref={windowRef}
                  className="os-window"
                  role="region"
                  aria-label={activeDef?.label}
                >
                  <div className="os-window-bar">
                    <button
                      type="button"
                      className="os-back-btn"
                      onClick={goHome}
                      aria-label="Kembali ke Home"
                    >
                      ← Home
                    </button>

                    <div
                      ref={tabsRef}
                      className="os-window-tabs"
                      role="tablist"
                      aria-label="Pindah halaman"
                    >
                      {APP_PAGES.map((app) => {
                        const isCurrent = app.id === activePage;
                        return (
                          <button
                            key={app.id}
                            ref={(el) => {
                              tabItemRefs.current[app.id] = el;
                            }}
                            type="button"
                            role="tab"
                            aria-selected={isCurrent}
                            className={isCurrent ? "os-wtab active" : "os-wtab"}
                            style={isCurrent ? { background: app.accent } : undefined}
                            onClick={() => openPage(app.id, false)}
                          >
                            <span className="os-wtab-ico" aria-hidden="true">
                              <AppThemeIcon id={app.id} />
                            </span>
                            <span>{app.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      className="os-close-btn"
                      onClick={goHome}
                      aria-label="Tutup halaman"
                      title="Tutup ke Home"
                    >
                      ✕
                    </button>
                  </div>

                  <div ref={bodyRef} className="os-window-body">
                    {activePage === "tentang" && <AboutSection />}
                    {activePage === "tools" && <ToolsSection />}
                    {activePage === "skills" && <SkillsSection />}
                    {activePage === "pengalaman" && <ExperienceSection />}
                    {activePage === "karya" && <PortfolioGallery />}
                    {activePage === "kontak" && <ContactSection />}
                  </div>
                </div>
              )}

              <footer className="os-footer">Zul Fahmi Hafizd</footer>
            </div>
          </div>

          <div className="tablet-hardware-bottom" aria-hidden="true">
            <button
              type="button"
              className="tablet-home-pill"
              tabIndex={-1}
              onClick={goHome}
              title="Home"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
