export function HeroSection() {
  return (
    <header className="hero">
      <span className="deco c cy" style={{ width: 22, height: 22, left: "6%", top: "2.2rem" }} />
      <span className="deco st sg" style={{ width: 34, height: 34, left: "42%", top: "2.4rem" }} />
      <span className="deco dg" style={{ width: 110, height: 66, left: "2%", bottom: "1rem" }} />
      <span className="deco st so" style={{ width: 30, height: 30, left: "24%", bottom: "1.4rem" }} />
      <span className="deco dg" style={{ width: 88, height: 44, right: "8%", top: "1.2rem" }} />
      <span className="deco dg" style={{ width: 66, height: 44, left: "46%", bottom: ".8rem" }} />
      <span className="deco st sy" style={{ width: 26, height: 26, left: "64%", top: "1.6rem" }} />
      <span className="deco st sb gr" style={{ width: 20, height: 20, top: "70%" }} />
      <span className="deco c cn" style={{ width: 16, height: 16, right: "28%", top: "3.2rem" }} />
      <span
        className="deco c cr"
        style={{ width: 12, height: 12, left: "max(.3rem,calc(50% - 560px))", top: "52%" }}
      />
      <span className="deco c cg gl" style={{ width: 18, height: 18, top: "30%" }} />

      <div className="wrap">
        <div>
          <h1>
            Creative
            <br />
            Portfolio
          </h1>
          <span className="chip">ZUL FAHMI HAFIZD</span>
          <p className="lead">
            Graphic designer untuk flyer, konten sosial media, dan visual brand. Terbuka untuk
            proyek freelance.
          </p>
        </div>
        <div className="arch" aria-hidden="true">
          <span className="dot y" />
          <span className="star o" />
          <span className="star g" />
          <span className="dots a" />
          <span className="dots b" />
          <img className="cut" src="/images/hero-portrait.webp" alt="Zul Fahmi Hafizd" />
        </div>
      </div>
    </header>
  );
}
