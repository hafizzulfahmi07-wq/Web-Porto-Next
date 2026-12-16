"use client";

import { useRef, useState } from "react";
import { SKILLS } from "@/data/portfolio";
import { PixelDetailTablet } from "./PixelDetailTablet";

const ACCENTS = ["var(--yellow)", "var(--red)", "var(--blue)"] as const;

export function SkillsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeSkill = activeIndex !== null ? SKILLS[activeIndex] ?? null : null;

  return (
    <section id="skills">
      <div className="wrap">
        <h2>Personal Skills</h2>

        <div className="skills-bar" role="group" aria-label="Daftar keahlian">
          {SKILLS.map((skill, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={skill.title}
                ref={(el) => {
                  btnRefs.current[idx] = el;
                }}
                type="button"
                className={isActive ? "skill-btn active" : "skill-btn"}
                aria-expanded={isActive}
                aria-controls={isActive ? "skill-tablet-panel" : undefined}
                onClick={() => setActiveIndex((prev) => (prev === idx ? null : idx))}
              >
                <span className="skill-cue" aria-hidden="true" />
                <span>{skill.title}</span>
              </button>
            );
          })}
        </div>

        {activeSkill && activeIndex !== null && (
          <PixelDetailTablet
            id="skill-tablet-panel"
            title={activeSkill.title}
            description={activeSkill.description}
            accent={ACCENTS[activeIndex % ACCENTS.length]}
            anchorEl={btnRefs.current[activeIndex] ?? null}
            closeLabel="Tutup keterangan skill"
            onClose={() => setActiveIndex(null)}
          />
        )}
      </div>
    </section>
  );
}
