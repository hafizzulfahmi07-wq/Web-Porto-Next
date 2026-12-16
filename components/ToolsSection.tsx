import { ToolsList } from "./ToolsList";

export function ToolsSection() {
  return (
    <section id="tools">
      <div className="wrap">
        <h2>Tools</h2>
        <p className="tools-intro">
          Aplikasi utama yang saya gunakan dalam alur kerja desain grafis dan pengembangan konsep visual.
        </p>
        <ToolsList />
      </div>
    </section>
  );
}
