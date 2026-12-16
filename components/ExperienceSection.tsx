"use client";

import { useEffect, useRef, useState } from "react";
import { EXPERIENCES } from "@/data/portfolio";
import { playSfx } from "@/lib/sfx";

export function ExperienceSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const colsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("exp-js");

    const onClickOutside = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest(".exp .media")) {
        setOpenIndex(null);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenIndex(null);
      }
    };

    document.addEventListener("click", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <section id="pengalaman">
      <span className="deco dg" style={{ width: 110, height: 44, left: "1rem", bottom: ".75rem" }} />
      <span className="deco c cy" style={{ width: 22, height: 22, right: "1.5rem", top: "1.8rem" }} />
      <span className="deco st sg" style={{ width: 34, height: 34, right: 70, top: ".8rem" }} />
      <span className="deco st so" style={{ width: 26, height: 26, left: "12%", top: "1.3rem" }} />
      <span
        className="deco st sy"
        style={{ width: 18, height: 18, left: "max(.3rem,calc(50% - 560px))", top: "45%" }}
      />
      <span className="deco st sb gl" style={{ width: 28, height: 28, top: "30%" }} />
      <span className="deco c cn" style={{ width: 14, height: 14, left: "36%", top: "2.6rem" }} />
      <span
        className="deco c cg"
        style={{ width: 12, height: 12, right: "max(.3rem,calc(50% - 560px))", top: "22%" }}
      />
      <span className="deco c cr gr" style={{ width: 18, height: 18, top: "55%" }} />
      <span className="deco dg" style={{ width: 88, height: 44, left: "52%", top: ".6rem" }} />
      <span className="deco dg gr" style={{ width: 66, height: 44, top: "78%" }} />

      <div className="wrap">
        <h2>Pengalaman Kerja</h2>
        <div ref={colsRef} className="cols">
          {EXPERIENCES.map((exp, index) => {
            const isOpen = openIndex === index;
            return (
              <article key={exp.company} className="exp">
                <div
                  className={isOpen ? "media open" : "media"}
                  tabIndex={0}
                  role="button"
                  aria-expanded={isOpen}
                  aria-label={`Detail pengalaman ${exp.company}`}
                  onClick={() =>
                    setOpenIndex((prev) => {
                      const next = prev === index ? null : index;
                      playSfx(next === null ? "close" : "open");
                      return next;
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpenIndex((prev) => {
                        const next = prev === index ? null : index;
                        playSfx(next === null ? "close" : "open");
                        return next;
                      });
                    }
                  }}
                >
                  <img
                    className="thumb"
                    src={exp.imageSrc}
                    alt={exp.imageAlt}
                    loading="lazy"
                  />
                  <p className="exp-detail">
                    <span>{exp.detail}</span>
                  </p>
                </div>
                <h3>{exp.company}</h3>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
