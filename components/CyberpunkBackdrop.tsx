"use client";

interface CyberCarSpec {
  id: string;
  direction: "right" | "left";
  lane: "far" | "near";
  duration: number;
  delay: number;
  roofHi: string;
  highlight: string;
  body: string;
  shade: string;
  deep: string;
  accent: string;
  glassDark: string;
  glass: string;
  glassHi: string;
  headlight: string;
  taillight: string;
  variant: "coupe" | "van" | "sedan" | "suv";
}

// Empat model mobil pixel bergaya realistis 96x40 yang melintas tenang
const CYBER_CARS: CyberCarSpec[] = [
  {
    id: "car-cyan-coupe",
    direction: "right",
    lane: "far",
    duration: 21,
    delay: -3,
    roofHi: "#5170a8",
    highlight: "#324975",
    body: "#203052",
    shade: "#141f38",
    deep: "#0b1121",
    accent: "#38f3ff",
    glassDark: "#16293d",
    glass: "#48bee8",
    glassHi: "#cdf7ff",
    headlight: "#fff6c4",
    taillight: "#ff2a5f",
    variant: "coupe",
  },
  {
    id: "car-amber-van",
    direction: "right",
    lane: "far",
    duration: 27,
    delay: -16,
    roofHi: "#6d5c94",
    highlight: "#4c3e6b",
    body: "#30264a",
    shade: "#1e1730",
    deep: "#110d1c",
    accent: "#ffb703",
    glassDark: "#1b283d",
    glass: "#59c4eb",
    glassHi: "#dcf9ff",
    headlight: "#ffe99e",
    taillight: "#ff2e58",
    variant: "van",
  },
  {
    id: "car-magenta-sedan",
    direction: "left",
    lane: "near",
    duration: 18,
    delay: -5,
    roofHi: "#615499",
    highlight: "#41376e",
    body: "#262045",
    shade: "#17132c",
    deep: "#0d0a1a",
    accent: "#ff4ecd",
    glassDark: "#1a2942",
    glass: "#55cde8",
    glassHi: "#d4fbff",
    headlight: "#ccfaff",
    taillight: "#ff1e56",
    variant: "sedan",
  },
  {
    id: "car-mint-suv",
    direction: "left",
    lane: "near",
    duration: 24,
    delay: -17,
    roofHi: "#3f7385",
    highlight: "#274e5e",
    body: "#183340",
    shade: "#0f2029",
    deep: "#081218",
    accent: "#3cf59b",
    glassDark: "#142938",
    glass: "#52d1e6",
    glassHi: "#d9fcff",
    headlight: "#fff7c4",
    taillight: "#ff2a60",
    variant: "suv",
  },
];

function RealisticPixelWheel({ cx, cy, accent }: { cx: number; cy: number; accent: string }) {
  return (
    <g>
      {/* Lengkungan ruang roda gelap & flare bodi */}
      <rect x={cx - 7} y={cy - 6} width="14" height="3" fill="#05070e" />
      <rect x={cx - 8} y={cy - 4} width="16" height="6" fill="#05070e" />
      {/* Ban karet melingkar */}
      <rect x={cx - 3} y={cy - 5} width="6" height="10" fill="#121520" />
      <rect x={cx - 4} y={cy - 4} width="8" height="8" fill="#121520" />
      <rect x={cx - 5} y={cy - 3} width="10" height="6" fill="#121520" />
      {/* Dinding samping ban halus */}
      <rect x={cx - 3} y={cy - 4} width="6" height="1" fill="#23293d" />
      <rect x={cx - 4} y={cy - 2} width="1" height="4" fill="#23293d" />
      <rect x={cx + 3} y={cy - 2} width="1" height="4" fill="#23293d" />
      {/* Velg alloy metalik + celah rem */}
      <rect x={cx - 2} y={cy - 3} width="4" height="6" fill="#3a4259" />
      <rect x={cx - 3} y={cy - 2} width="6" height="4" fill="#3a4259" />
      {/* Palang velg silver & kaliper rem aksen */}
      <rect x={cx - 1} y={cy - 3} width="2" height="6" fill="#aebbd6" />
      <rect x={cx - 3} y={cy - 1} width="6" height="2" fill="#aebbd6" />
      <rect x={cx - 2} y={cy - 2} width="1" height="1" fill="#dce6fa" />
      <rect x={cx + 1} y={cy + 1} width="1" height="1" fill="#dce6fa" />
      <rect x={cx + 1} y={cy - 2} width="1" height="1" fill={accent} opacity="0.9" />
      {/* Tutup tengah velg */}
      <rect x={cx - 1} y={cy - 1} width="2" height="2" fill="#ffffff" opacity="0.85" />
    </g>
  );
}

function RealisticPixelCarSvg({ car }: { car: CyberCarSpec }) {
  return (
    <svg
      className="cyber-car-svg"
      viewBox="0 0 96 40"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Bayangan aspal & pantulan cahaya neon */}
      <rect x="7" y="34" width="82" height="4" fill="#04050c" opacity="0.9" />
      <rect x="11" y="33" width="74" height="2" fill={car.accent} opacity="0.28" />
      <rect x="18" y="36" width="60" height="1" fill={car.accent} opacity="0.2" />

      {car.variant === "coupe" && (
        <g>
          {/* Spoiler GT belakang realistis */}
          <rect x="4" y="12" width="12" height="2" fill={car.roofHi} />
          <rect x="3" y="11" width="3" height="4" fill={car.highlight} />
          <rect x="8" y="14" width="2" height="5" fill={car.deep} />
          {/* Atap & Pilar A/C melandai bertahap */}
          <rect x="29" y="10" width="22" height="2" fill={car.roofHi} />
          <rect x="24" y="12" width="31" height="2" fill={car.highlight} />
          <rect x="19" y="14" width="40" height="4" fill={car.body} />
          {/* Kaca depan & samping 2-panel + interior kursi gelap */}
          <rect x="30" y="12" width="12" height="5" fill={car.glassDark} />
          <rect x="44" y="12" width="13" height="5" fill={car.glassDark} />
          <rect x="31" y="12" width="9" height="3" fill={car.glass} />
          <rect x="45" y="12" width="10" height="3" fill={car.glass} />
          <rect x="33" y="12" width="3" height="2" fill={car.glassHi} />
          <rect x="47" y="12" width="4" height="2" fill={car.glassHi} />
          {/* Pilar B & spion samping */}
          <rect x="42" y="12" width="2" height="6" fill={car.deep} />
          <rect x="55" y="16" width="4" height="2" fill={car.roofHi} />
          {/* Bodi sport coupe + kap mesin panjang */}
          <rect x="8" y="17" width="80" height="3" fill={car.roofHi} />
          <rect x="6" y="19" width="85" height="4" fill={car.highlight} />
          <rect x="5" y="22" width="87" height="6" fill={car.body} />
          <rect x="7" y="27" width="84" height="4" fill={car.shade} />
          {/* Garis lekuk pintu, ventilasi rem & splitter */}
          <rect x="65" y="17" width="8" height="1" fill={car.deep} />
          <rect x="33" y="21" width="1" height="7" fill={car.deep} />
          <rect x="61" y="21" width="1" height="7" fill={car.deep} />
          <rect x="51" y="21" width="4" height="1" fill={car.roofHi} />
          <rect x="26" y="24" width="5" height="3" fill={car.deep} />
          <rect x="27" y="25" width="3" height="1" fill={car.accent} />
          <rect x="9" y="29" width="76" height="1" fill={car.accent} opacity="0.85" />
          <rect x="84" y="30" width="9" height="2" fill={car.deep} />
          <rect x="4" y="29" width="6" height="2" fill="#8896b3" />
          {/* Lampu belakang JDM 4-lingkar & lampu depan LED + proyektor */}
          <rect x="5" y="20" width="6" height="3" fill={car.taillight} />
          <rect x="6" y="21" width="2" height="1" fill="#ffd1dc" />
          <rect x="9" y="21" width="1" height="1" fill="#ff9900" />
          <rect x="85" y="21" width="6" height="3" fill={car.headlight} />
          <rect x="87" y="22" width="3" height="1" fill="#ffffff" />
          <rect x="88" y="26" width="3" height="2" fill={car.accent} />
          <polygon points="91,21 96,18 96,28 91,25" fill={car.headlight} opacity="0.42" />
          <RealisticPixelWheel cx={21} cy={29} accent={car.accent} />
          <RealisticPixelWheel cx={74} cy={29} accent={car.accent} />
        </g>
      )}

      {car.variant === "van" && (
        <g>
          {/* Rak atap ekspedisi & boks kargo + bar LED */}
          <rect x="14" y="5" width="48" height="2" fill={car.deep} />
          <rect x="18" y="3" width="22" height="3" fill={car.shade} />
          <rect x="20" y="3" width="18" height="1" fill={car.roofHi} />
          <rect x="48" y="4" width="11" height="2" fill={car.accent} />
          {/* Bodi van tinggi + hidung bertingkat realistis */}
          <rect x="10" y="7" width="62" height="2" fill={car.roofHi} />
          <rect x="8" y="9" width="67" height="9" fill={car.highlight} />
          <rect x="7" y="17" width="80" height="6" fill={car.body} />
          <rect x="74" y="13" width="9" height="6" fill={car.highlight} />
          <rect x="80" y="18" width="9" height="8" fill={car.body} />
          <rect x="7" y="23" width="83" height="8" fill={car.shade} />
          <rect x="6" y="28" width="85" height="3" fill={car.deep} />
          {/* Kaca 3-panel (belakang, pintu geser, kabin depan) + refleksi */}
          <rect x="14" y="10" width="16" height="7" fill={car.glassDark} />
          <rect x="33" y="10" width="19" height="7" fill={car.glassDark} />
          <rect x="55" y="10" width="18" height="7" fill={car.glassDark} />
          <rect x="15" y="10" width="14" height="5" fill={car.glass} />
          <rect x="34" y="10" width="16" height="5" fill={car.glass} />
          <rect x="57" y="10" width="14" height="5" fill={car.glass} />
          <rect x="18" y="11" width="5" height="2" fill={car.glassHi} />
          <rect x="38" y="11" width="6" height="2" fill={car.glassHi} />
          <rect x="60" y="11" width="5" height="2" fill={car.glassHi} />
          {/* Spion pintu, rel pintu geser & tangga belakang */}
          <rect x="72" y="15" width="4" height="3" fill={car.roofHi} />
          <rect x="32" y="18" width="21" height="1" fill={car.deep} />
          <rect x="53" y="17" width="1" height="12" fill={car.deep} />
          <rect x="6" y="11" width="2" height="14" fill="#687594" />
          {/* Grille depan, lampu kabut, trim aksen & lampu belakang vertikal */}
          <rect x="10" y="23" width="76" height="1" fill={car.accent} opacity="0.85" />
          <rect x="7" y="19" width="3" height="6" fill={car.taillight} />
          <rect x="7" y="21" width="2" height="1" fill="#ffb833" />
          <rect x="85" y="21" width="5" height="4" fill={car.headlight} />
          <rect x="85" y="27" width="4" height="2" fill={car.accent} />
          <rect x="88" y="22" width="2" height="2" fill="#ffffff" />
          <polygon points="90,21 96,18 96,28 90,25" fill={car.headlight} opacity="0.42" />
          <RealisticPixelWheel cx={22} cy={30} accent={car.accent} />
          <RealisticPixelWheel cx={73} cy={30} accent={car.accent} />
        </g>
      )}

      {car.variant === "sedan" && (
        <g>
          {/* Antena sirip hiu & profil sedan sport 3-box */}
          <rect x="27" y="7" width="3" height="3" fill={car.accent} />
          <rect x="26" y="10" width="26" height="2" fill={car.roofHi} />
          <rect x="21" y="12" width="35" height="2" fill={car.highlight} />
          <rect x="16" y="14" width="44" height="4" fill={car.body} />
          {/* Kaca kabin 4-pintu terpisah pilar B + spion + sandaran kepala */}
          <rect x="24" y="12" width="16" height="5" fill={car.glassDark} />
          <rect x="43" y="12" width="15" height="5" fill={car.glassDark} />
          <rect x="26" y="12" width="13" height="3" fill={car.glass} />
          <rect x="44" y="12" width="12" height="3" fill={car.glass} />
          <rect x="28" y="12" width="4" height="2" fill={car.glassHi} />
          <rect x="47" y="12" width="4" height="2" fill={car.glassHi} />
          <rect x="40" y="12" width="3" height="6" fill={car.deep} />
          <rect x="57" y="16" width="4" height="2" fill={car.roofHi} />
          {/* Bagasi belakang, garis bahu & kap mesin panjang */}
          <rect x="6" y="16" width="8" height="2" fill={car.accent} />
          <rect x="7" y="17" width="81" height="3" fill={car.roofHi} />
          <rect x="5" y="19" width="86" height="4" fill={car.highlight} />
          <rect x="4" y="22" width="88" height="6" fill={car.body} />
          <rect x="6" y="27" width="85" height="4" fill={car.shade} />
          {/* Garis pintu, gagang pintu, splitter depan & trim neon */}
          <rect x="29" y="20" width="1" height="8" fill={car.deep} />
          <rect x="44" y="20" width="1" height="8" fill={car.deep} />
          <rect x="62" y="20" width="1" height="8" fill={car.deep} />
          <rect x="35" y="21" width="4" height="1" fill="#d9e6ff" />
          <rect x="50" y="21" width="4" height="1" fill="#d9e6ff" />
          <rect x="8" y="27" width="79" height="1" fill={car.accent} opacity="0.88" />
          <rect x="85" y="29" width="8" height="2" fill={car.deep} />
          <rect x="5" y="28" width="5" height="2" fill="#8896b3" />
          {/* Lampu LED belakang lebar & lampu utama LED proyektor */}
          <rect x="4" y="20" width="8" height="3" fill={car.taillight} />
          <rect x="4" y="21" width="5" height="1" fill="#ffc4d6" />
          <rect x="84" y="21" width="7" height="3" fill={car.headlight} />
          <rect x="87" y="22" width="3" height="1" fill="#ffffff" />
          <rect x="87" y="26" width="4" height="2" fill={car.accent} />
          <polygon points="91,21 96,18 96,28 91,25" fill={car.headlight} opacity="0.45" />
          <RealisticPixelWheel cx={21} cy={29} accent={car.accent} />
          <RealisticPixelWheel cx={74} cy={29} accent={car.accent} />
        </g>
      )}

      {car.variant === "suv" && (
        <g>
          {/* Kabin ganda pickup 4x4 & rollbar olahraga */}
          <rect x="34" y="8" width="28" height="2" fill={car.roofHi} />
          <rect x="48" y="6" width="10" height="2" fill={car.accent} />
          <rect x="32" y="10" width="33" height="8" fill={car.highlight} />
          {/* Rollbar & muatan bak */}
          <rect x="10" y="14" width="18" height="4" fill={car.deep} />
          <rect x="27" y="10" width="5" height="7" fill={car.shade} />
          <rect x="29" y="10" width="3" height="2" fill={car.accent} />
          {/* Kaca kabin ganda + pilar B + spion */}
          <rect x="36" y="11" width="11" height="5" fill={car.glassDark} />
          <rect x="49" y="11" width="13" height="5" fill={car.glassDark} />
          <rect x="37" y="11" width="9" height="3" fill={car.glass} />
          <rect x="50" y="11" width="10" height="3" fill={car.glass} />
          <rect x="39" y="11" width="3" height="2" fill={car.glassHi} />
          <rect x="53" y="11" width="4" height="2" fill={car.glassHi} />
          <rect x="47" y="11" width="2" height="6" fill={car.deep} />
          <rect x="61" y="15" width="4" height="3" fill={car.roofHi} />
          {/* Bodi gagah, bak belakang, kap mesin & pelindung bemper */}
          <rect x="6" y="17" width="84" height="3" fill={car.roofHi} />
          <rect x="5" y="19" width="86" height="5" fill={car.body} />
          <rect x="6" y="24" width="84" height="6" fill={car.shade} />
          <rect x="30" y="29" width="36" height="2" fill="#687594" />
          {/* Garis pintu, gagang, trim neon & skidplate depan */}
          <rect x="35" y="19" width="1" height="9" fill={car.deep} />
          <rect x="48" y="19" width="1" height="9" fill={car.deep} />
          <rect x="63" y="19" width="1" height="9" fill={car.deep} />
          <rect x="40" y="21" width="3" height="1" fill="#d9e6ff" />
          <rect x="53" y="21" width="3" height="1" fill="#d9e6ff" />
          <rect x="9" y="26" width="77" height="1" fill={car.accent} opacity="0.85" />
          <rect x="85" y="27" width="7" height="3" fill="#7785a3" />
          {/* Lampu belakang pickup & lampu utama LED 4x4 */}
          <rect x="5" y="19" width="4" height="5" fill={car.taillight} />
          <rect x="6" y="21" width="2" height="1" fill="#ffb833" />
          <rect x="85" y="19" width="6" height="4" fill={car.headlight} />
          <rect x="87" y="20" width="3" height="2" fill="#ffffff" />
          <rect x="86" y="24" width="4" height="2" fill={car.accent} />
          <polygon points="91,19 96,17 96,26 91,23" fill={car.headlight} opacity="0.42" />
          <RealisticPixelWheel cx={22} cy={29} accent={car.accent} />
          <RealisticPixelWheel cx={74} cy={29} accent={car.accent} />
        </g>
      )}
    </svg>
  );
}

interface TwinkleStarSpec {
  left: string;
  top: string;
  size: number;
  color: string;
  duration: number;
  delay: number;
  cross?: boolean;
}

interface ShootingStarSpec {
  left: string;
  top: string;
  angle: string;
  color: string;
  duration: number;
  delay: number;
}

const TWINKLE_STARS: TwinkleStarSpec[] = [
  { left: "4%", top: "6%", size: 5, color: "#7eeeff", duration: 2.8, delay: -0.4, cross: true },
  { left: "7%", top: "18%", size: 3, color: "#ffffff", duration: 3.4, delay: -1.7 },
  { left: "2.5%", top: "29%", size: 5, color: "#ffd166", duration: 3.1, delay: -2.2, cross: true },
  { left: "6%", top: "39%", size: 2, color: "#ffffff", duration: 2.5, delay: -0.9 },
  { left: "14%", top: "8%", size: 3, color: "#f4b8ff", duration: 3.9, delay: -2.6 },
  { left: "22%", top: "5%", size: 5, color: "#ffffff", duration: 3.2, delay: -1.1, cross: true },
  { left: "31%", top: "13%", size: 2, color: "#7eeeff", duration: 2.7, delay: -0.3 },
  { left: "41%", top: "4%", size: 3, color: "#ffd166", duration: 4.1, delay: -2.9 },
  { left: "52%", top: "9%", size: 5, color: "#7eeeff", duration: 3.0, delay: -1.5, cross: true },
  { left: "63%", top: "5%", size: 2, color: "#ffffff", duration: 2.6, delay: -0.7 },
  { left: "74%", top: "11%", size: 5, color: "#f4b8ff", duration: 3.5, delay: -2.1, cross: true },
  { left: "84%", top: "6%", size: 3, color: "#ffffff", duration: 3.3, delay: -1.3 },
  { left: "93%", top: "9%", size: 5, color: "#7eeeff", duration: 2.9, delay: -0.6, cross: true },
  { left: "96%", top: "21%", size: 3, color: "#ffd166", duration: 3.7, delay: -2.4 },
  { left: "92%", top: "31%", size: 5, color: "#ffffff", duration: 2.6, delay: -1.8, cross: true },
  { left: "95%", top: "41%", size: 2, color: "#f4b8ff", duration: 3.1, delay: -0.2 },
  { left: "18%", top: "24%", size: 2, color: "#ffffff", duration: 4.0, delay: -3.1 },
  { left: "79%", top: "25%", size: 2, color: "#7eeeff", duration: 2.9, delay: -1.2 },
  { left: "36%", top: "21%", size: 3, color: "#ffffff", duration: 3.6, delay: -2.5 },
  { left: "67%", top: "19%", size: 3, color: "#ffd166", duration: 3.0, delay: -0.8 },
];

// Bintang jatuh yang muncul sesekali melintasi langit malam
const SHOOTING_STARS: ShootingStarSpec[] = [
  { left: "6%", top: "5%", angle: "24deg", color: "#89f3ff", duration: 10, delay: -1.8 },
  { left: "68%", top: "3%", angle: "152deg", color: "#ffd97d", duration: 14, delay: -7.4 },
  { left: "26%", top: "2%", angle: "22deg", color: "#ffffff", duration: 17, delay: -12.6 },
];

export function CyberpunkBackdrop() {
  return (
    <div className="cyber-backdrop" aria-hidden="true">
      <div className="cyber-stars" />
      <div className="cyber-stage">
        <img
          src="/images/cyberpunk-city-bg.webp"
          alt=""
          className="cyber-city-img"
          draggable={false}
        />
        <div className="highway-lanes">
          {CYBER_CARS.map((car) => (
            <div
              key={car.id}
              className={`cyber-car lane-${car.lane} dir-${car.direction}`}
              style={
                {
                  "--car-dur": `${car.duration}s`,
                  "--car-delay": `${car.delay}s`,
                  "--car-glow": car.accent,
                } as React.CSSProperties
              }
            >
              <span className="car-beam" />
              <RealisticPixelCarSvg car={car} />
            </div>
          ))}
        </div>
      </div>
      <div className="cyber-sky-fx">
        {TWINKLE_STARS.map((star, idx) => (
          <span
            key={idx}
            className={star.cross ? "twinkle-star cross" : "twinkle-star"}
            style={
              {
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                "--star-color": star.color,
                "--star-dur": `${star.duration}s`,
                "--star-delay": `${star.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
        {SHOOTING_STARS.map((meteor, idx) => (
          <div
            key={idx}
            className="shooting-star"
            style={
              {
                left: meteor.left,
                top: meteor.top,
                "--meteor-angle": meteor.angle,
                "--meteor-color": meteor.color,
                "--meteor-dur": `${meteor.duration}s`,
                "--meteor-delay": `${meteor.delay}s`,
              } as React.CSSProperties
            }
          >
            <span className="shooting-star-streak" />
          </div>
        ))}
      </div>
      <div className="cyber-vignette" />
    </div>
  );
}
