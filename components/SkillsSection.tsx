import { SKILLS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills">
      <span className="deco dg" style={{ width: 110, height: 44, right: "1rem", top: ".75rem" }} />
      <span className="deco st so" style={{ width: 34, height: 34, right: 150, top: "1rem" }} />
      <span className="deco c cn" style={{ width: 20, height: 20, left: "1rem", bottom: "1.5rem" }} />
      <span className="deco st sg" style={{ width: 24, height: 24, left: "20%", top: "1.4rem" }} />
      <span
        className="deco st sb"
        style={{ width: 18, height: 18, left: "max(.3rem,calc(50% - 560px))", top: "30%" }}
      />
      <span className="deco st sy gr" style={{ width: 30, height: 30, top: "28%" }} />
      <span className="deco c cy" style={{ width: 18, height: 18, left: "44%", top: "2.4rem" }} />
      <span
        className="deco c cr"
        style={{ width: 12, height: 12, right: "max(.3rem,calc(50% - 560px))", top: "48%" }}
      />
      <span className="deco c cn gl" style={{ width: 16, height: 16, top: "74%" }} />
      <span className="deco dg" style={{ width: 66, height: 44, left: "3%", top: ".7rem" }} />
      <span className="deco dg gl" style={{ width: 44, height: 66, top: "40%" }} />

      <div className="wrap">
        <h2>Personal Skills</h2>
        <img
          className="wide hc1"
          src="/images/skills-wide.webp"
          alt="Zul Fahmi Hafizd menengadah di antara gedung dan pepohonan"
          loading="lazy"
        />
        {SKILLS.map((skill) => (
          <div key={skill.title} className="skill">
            <h3>{skill.title}</h3>
            <p>{skill.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
