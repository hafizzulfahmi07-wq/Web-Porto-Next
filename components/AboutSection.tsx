export function AboutSection() {
  return (
    <section id="tentang">
      <div className="wrap two">
        <div className="about-copy">
          <h2>Perkenalan</h2>
          <div className="about-body">
            <p className="about-lead">
              Halo, saya <strong className="about-accent">Zul Fahmi Hafizd</strong>, seorang{" "}
              <strong className="about-em">Graphic Designer</strong> dengan pengalaman sekitar 1
              tahun di bidang desain grafis. Saya berpengalaman mengerjakan berbagai kebutuhan
              visual, baik dalam industri clothing maupun sebagai freelance designer.
            </p>
            <p className="about-sub">
              Saya menguasai beberapa software desain dan saat ini terbuka untuk berbagai
              kesempatan freelance. Saya siap membantu menciptakan desain visual yang menarik,
              komunikatif, dan sesuai dengan kebutuhan klien.
            </p>
          </div>
        </div>

        <div className="side">
          <div className="orb">
            <img src="/images/about-orb.webp" alt="Foto Zul Fahmi Hafizd" loading="lazy" />
            <span className="dots a" />
            <span className="dots b" />
            <span className="star g" />
            <span className="dot y" />
          </div>
        </div>
      </div>
    </section>
  );
}
