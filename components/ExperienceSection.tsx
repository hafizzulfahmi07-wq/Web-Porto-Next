"use client";

import { useRef, useState } from "react";
import { EXPERIENCES } from "@/data/portfolio";
import { PixelDetailTablet } from "./PixelDetailTablet";

const ACCENTS = ["var(--yellow)", "var(--red)", "var(--blue)"] as const;

export function ExperienceSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeExp = openIndex !== null ? EXPERIENCES[openIndex] ?? null : null;

  return (
    <section id="pengalaman">
      <div className="wrap">
        <h2>Pengalaman Kerja</h2>
        <div className="cols" role="group" aria-label="Daftar pengalaman kerja">
          {EXPERIENCES.map((exp, index) => {
            const isOpen = openIndex === index;
            return (
              <button
                key={exp.company}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                type="button"
                className={isOpen ? "exp exp-card active" : "exp exp-card"}
                aria-expanded={isOpen}
                aria-controls={isOpen ? "exp-tablet-panel" : undefined}
                onClick={() => setOpenIndex((prev) => (prev === index ? null : index))}
              >
                <div className="media">
                  <img
                    className="thumb"
                    src={exp.imageSrc}
                    alt={exp.imageAlt}
                    loading="lazy"
                  />
                </div>
                <div className="exp-title-row">
                  <span className="skill-cue" aria-hidden="true" />
                  <h3>{exp.company}</h3>
                </div>
              </button>
            );
          })}
        </div>

        {activeExp && openIndex !== null && (
          <PixelDetailTablet
            id="exp-tablet-panel"
            title={activeExp.company}
            description={activeExp.detail}
            accent={ACCENTS[openIndex % ACCENTS.length]}
            anchorEl={cardRefs.current[openIndex] ?? null}
            closeLabel="Tutup detail pengalaman"
            onClose={() => setOpenIndex(null)}
          />
        )}
      </div>
    </section>
  );
}
