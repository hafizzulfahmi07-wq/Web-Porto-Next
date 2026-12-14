import { ToolsList } from "./ToolsList";

export function AboutSection() {
  return (
    <section id="tentang">
      <span className="deco dg" style={{ width: 110, height: 44, right: "1rem", top: ".75rem" }} />
      <span className="deco st sg" style={{ width: 34, height: 34, left: "1rem", bottom: "1rem" }} />
      <span className="deco c cy" style={{ width: 22, height: 22, right: "6%", bottom: "1.5rem" }} />
      <span className="deco st so" style={{ width: 24, height: 24, left: "18%", top: "1.1rem" }} />
      <span
        className="deco st sb"
        style={{ width: 18, height: 18, right: "max(.3rem,calc(50% - 560px))", top: "40%" }}
      />
      <span className="deco st sy gr" style={{ width: 28, height: 28, top: "46%" }} />
      <span className="deco c cn" style={{ width: 14, height: 14, left: "40%", top: "2.2rem" }} />
      <span
        className="deco c cr"
        style={{ width: 12, height: 12, left: "max(.3rem,calc(50% - 560px))", top: "34%" }}
      />
      <span className="deco c cy gl" style={{ width: 18, height: 18, top: "30%" }} />
      <span className="deco dg" style={{ width: 66, height: 44, left: "6%", top: ".9rem" }} />
      <span className="deco dg gl" style={{ width: 44, height: 66, top: "62%" }} />

      <div className="wrap two">
        <div>
          <h2>Perkenalan</h2>
          <p>
            Halo, saya Zul Fahmi Hafizd, seorang Graphic Designer dengan pengalaman sekitar 1
            tahun di bidang desain grafis. Saya memiliki pengalaman mengerjakan berbagai kebutuhan
            visual, baik dalam industri clothing maupun sebagai freelance designer.
          </p>
          <p>
            Saya menguasai beberapa software desain dan saat ini terbuka untuk berbagai
            kesempatan freelance. Saya siap membantu menciptakan desain visual yang menarik,
            komunikatif, dan sesuai dengan kebutuhan klien.
          </p>
        </div>

        <div className="side">
          <div className="orb">
            <img src="/images/about-orb.webp" alt="Foto Zul Fahmi Hafizd" loading="lazy" />
            <span className="dots a" />
            <span className="dots b" />
            <span className="star g" />
            <span className="dot y" />
          </div>
          <h2 className="tools-title">Tools</h2>
          <ToolsList />
        </div>
      </div>
    </section>
  );
}
