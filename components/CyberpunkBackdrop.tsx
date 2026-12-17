"use client";

export type ThemeMode = "dark" | "light";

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
  dayRoofHi: string;
  dayHighlight: string;
  dayBody: string;
  dayShade: string;
  dayTrim: string;
  glassDark: string;
  glass: string;
  glassHi: string;
  headlight: string;
  taillight: string;
  variant: "coupe" | "van" | "sedan" | "suv";
}

// Empat model mobil pixel bergaya realistis 96x40 yang melintas tenang (siang tanpa lampu)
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
    dayRoofHi: "#7ea8d9",
    dayHighlight: "#4f7eb8",
    dayBody: "#325b8e",
    dayShade: "#213f66",
    dayTrim: "#64748b",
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
    dayRoofHi: "#f3f5fa",
    dayHighlight: "#dbe2ee",
    dayBody: "#b8c3d6",
    dayShade: "#8c99b0",
    dayTrim: "#d97706",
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
    dayRoofHi: "#f07178",
    dayHighlight: "#d14352",
    dayBody: "#a82938",
    dayShade: "#751a25",
    dayTrim: "#64748b",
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
    dayRoofHi: "#62b59a",
    dayHighlight: "#3a8f75",
    dayBody: "#256653",
    dayShade: "#164235",
    dayTrim: "#475569",
    glassDark: "#142938",
    glass: "#52d1e6",
    glassHi: "#d9fcff",
    headlight: "#fff7c4",
    taillight: "#ff2a60",
    variant: "suv",
  },
];

function RealisticPixelWheel({
  cx,
  cy,
  accent,
  isLight,
}: {
  cx: number;
  cy: number;
  accent: string;
  isLight: boolean;
}) {
  return (
    <g>
      <rect x={cx - 7} y={cy - 6} width="14" height="3" fill={isLight ? "#1b2232" : "#05070e"} />
      <rect x={cx - 8} y={cy - 4} width="16" height="6" fill={isLight ? "#1b2232" : "#05070e"} />
      <rect x={cx - 3} y={cy - 5} width="6" height="10" fill="#121520" />
      <rect x={cx - 4} y={cy - 4} width="8" height="8" fill="#121520" />
      <rect x={cx - 5} y={cy - 3} width="10" height="6" fill="#121520" />
      <rect x={cx - 3} y={cy - 4} width="6" height="1" fill="#23293d" />
      <rect x={cx - 4} y={cy - 2} width="1" height="4" fill="#23293d" />
      <rect x={cx + 3} y={cy - 2} width="1" height="4" fill="#23293d" />
      <rect x={cx - 2} y={cy - 3} width="4" height="6" fill="#3a4259" />
      <rect x={cx - 3} y={cy - 2} width="6" height="4" fill="#3a4259" />
      <rect x={cx - 1} y={cy - 3} width="2" height="6" fill="#aebbd6" />
      <rect x={cx - 3} y={cy - 1} width="6" height="2" fill="#aebbd6" />
      <rect x={cx - 2} y={cy - 2} width="1" height="1" fill="#dce6fa" />
      <rect x={cx + 1} y={cy + 1} width="1" height="1" fill="#dce6fa" />
      {!isLight && <rect x={cx + 1} y={cy - 2} width="1" height="1" fill={accent} opacity="0.9" />}
      <rect x={cx - 1} y={cy - 1} width="2" height="2" fill="#ffffff" opacity="0.85" />
    </g>
  );
}

function RealisticPixelCarSvg({ car, isLight }: { car: CyberCarSpec; isLight: boolean }) {
  const roofHi = isLight ? car.dayRoofHi : car.roofHi;
  const highlight = isLight ? car.dayHighlight : car.highlight;
  const body = isLight ? car.dayBody : car.body;
  const shade = isLight ? car.dayShade : car.shade;
  const deep = isLight ? "#1c2436" : car.deep;
  const trim = isLight ? car.dayTrim : car.accent;
  const head = isLight ? "#aebac9" : car.headlight;
  const headCore = isLight ? "#cfd8e3" : "#ffffff";
  const tail = isLight ? "#6e2734" : car.taillight;
  const tailCore = isLight ? "#8c3847" : "#ffd1dc";
  const glassDark = isLight ? "#2a415e" : car.glassDark;
  const glass = isLight ? "#7ab8db" : car.glass;
  const glassHi = isLight ? "#e6f6ff" : car.glassHi;

  return (
    <svg
      className="cyber-car-svg"
      viewBox="0 0 96 40"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Bayangan aspal (pantulan neon hanya di Dark Mode) */}
      <rect
        x="7"
        y="34"
        width="82"
        height="4"
        fill={isLight ? "#1f2738" : "#04050c"}
        opacity={isLight ? "0.42" : "0.9"}
      />
      {!isLight && (
        <>
          <rect x="11" y="33" width="74" height="2" fill={car.accent} opacity="0.28" />
          <rect x="18" y="36" width="60" height="1" fill={car.accent} opacity="0.2" />
        </>
      )}

      {car.variant === "coupe" && (
        <g>
          <rect x="4" y="12" width="12" height="2" fill={roofHi} />
          <rect x="3" y="11" width="3" height="4" fill={highlight} />
          <rect x="8" y="14" width="2" height="5" fill={deep} />
          <rect x="29" y="10" width="22" height="2" fill={roofHi} />
          <rect x="24" y="12" width="31" height="2" fill={highlight} />
          <rect x="19" y="14" width="40" height="4" fill={body} />
          <rect x="30" y="12" width="12" height="5" fill={glassDark} />
          <rect x="44" y="12" width="13" height="5" fill={glassDark} />
          <rect x="31" y="12" width="9" height="3" fill={glass} />
          <rect x="45" y="12" width="10" height="3" fill={glass} />
          <rect x="33" y="12" width="3" height="2" fill={glassHi} />
          <rect x="47" y="12" width="4" height="2" fill={glassHi} />
          <rect x="42" y="12" width="2" height="6" fill={deep} />
          <rect x="55" y="16" width="4" height="2" fill={roofHi} />
          <rect x="8" y="17" width="80" height="3" fill={roofHi} />
          <rect x="6" y="19" width="85" height="4" fill={highlight} />
          <rect x="5" y="22" width="87" height="6" fill={body} />
          <rect x="7" y="27" width="84" height="4" fill={shade} />
          <rect x="65" y="17" width="8" height="1" fill={deep} />
          <rect x="33" y="21" width="1" height="7" fill={deep} />
          <rect x="61" y="21" width="1" height="7" fill={deep} />
          <rect x="51" y="21" width="4" height="1" fill={roofHi} />
          <rect x="26" y="24" width="5" height="3" fill={deep} />
          <rect x="27" y="25" width="3" height="1" fill={trim} />
          <rect x="9" y="29" width="76" height="1" fill={trim} opacity={isLight ? "0.55" : "0.85"} />
          <rect x="84" y="30" width="9" height="2" fill={deep} />
          <rect x="4" y="29" width="6" height="2" fill="#8896b3" />
          <rect x="5" y="20" width="6" height="3" fill={tail} />
          <rect x="6" y="21" width="2" height="1" fill={tailCore} />
          <rect x="9" y="21" width="1" height="1" fill={isLight ? "#8a5a32" : "#ff9900"} />
          <rect x="85" y="21" width="6" height="3" fill={head} />
          <rect x="87" y="22" width="3" height="1" fill={headCore} />
          <rect x="88" y="26" width="3" height="2" fill={isLight ? "#475569" : car.accent} />
          {!isLight && (
            <polygon points="91,21 96,18 96,28 91,25" fill={car.headlight} opacity="0.42" />
          )}
          <RealisticPixelWheel cx={21} cy={29} accent={car.accent} isLight={isLight} />
          <RealisticPixelWheel cx={74} cy={29} accent={car.accent} isLight={isLight} />
        </g>
      )}

      {car.variant === "van" && (
        <g>
          <rect x="14" y="5" width="48" height="2" fill={deep} />
          <rect x="18" y="3" width="22" height="3" fill={shade} />
          <rect x="20" y="3" width="18" height="1" fill={roofHi} />
          <rect x="48" y="4" width="11" height="2" fill={trim} />
          <rect x="10" y="7" width="62" height="2" fill={roofHi} />
          <rect x="8" y="9" width="67" height="9" fill={highlight} />
          <rect x="7" y="17" width="80" height="6" fill={body} />
          <rect x="74" y="13" width="9" height="6" fill={highlight} />
          <rect x="80" y="18" width="9" height="8" fill={body} />
          <rect x="7" y="23" width="83" height="8" fill={shade} />
          <rect x="6" y="28" width="85" height="3" fill={deep} />
          <rect x="14" y="10" width="16" height="7" fill={glassDark} />
          <rect x="33" y="10" width="19" height="7" fill={glassDark} />
          <rect x="55" y="10" width="18" height="7" fill={glassDark} />
          <rect x="15" y="10" width="14" height="5" fill={glass} />
          <rect x="34" y="10" width="16" height="5" fill={glass} />
          <rect x="57" y="10" width="14" height="5" fill={glass} />
          <rect x="18" y="11" width="5" height="2" fill={glassHi} />
          <rect x="38" y="11" width="6" height="2" fill={glassHi} />
          <rect x="60" y="11" width="5" height="2" fill={glassHi} />
          <rect x="72" y="15" width="4" height="3" fill={roofHi} />
          <rect x="32" y="18" width="21" height="1" fill={deep} />
          <rect x="53" y="17" width="1" height="12" fill={deep} />
          <rect x="6" y="11" width="2" height="14" fill="#687594" />
          <rect x="10" y="23" width="76" height="1" fill={trim} opacity={isLight ? "0.6" : "0.85"} />
          <rect x="7" y="19" width="3" height="6" fill={tail} />
          <rect x="7" y="21" width="2" height="1" fill={isLight ? "#8a5a32" : "#ffb833"} />
          <rect x="85" y="21" width="5" height="4" fill={head} />
          <rect x="85" y="27" width="4" height="2" fill={isLight ? "#475569" : car.accent} />
          <rect x="88" y="22" width="2" height="2" fill={headCore} />
          {!isLight && (
            <polygon points="90,21 96,18 96,28 90,25" fill={car.headlight} opacity="0.42" />
          )}
          <RealisticPixelWheel cx={22} cy={30} accent={car.accent} isLight={isLight} />
          <RealisticPixelWheel cx={73} cy={30} accent={car.accent} isLight={isLight} />
        </g>
      )}

      {car.variant === "sedan" && (
        <g>
          <rect x="27" y="7" width="3" height="3" fill={trim} />
          <rect x="26" y="10" width="26" height="2" fill={roofHi} />
          <rect x="21" y="12" width="35" height="2" fill={highlight} />
          <rect x="16" y="14" width="44" height="4" fill={body} />
          <rect x="24" y="12" width="16" height="5" fill={glassDark} />
          <rect x="43" y="12" width="15" height="5" fill={glassDark} />
          <rect x="26" y="12" width="13" height="3" fill={glass} />
          <rect x="44" y="12" width="12" height="3" fill={glass} />
          <rect x="28" y="12" width="4" height="2" fill={glassHi} />
          <rect x="47" y="12" width="4" height="2" fill={glassHi} />
          <rect x="40" y="12" width="3" height="6" fill={deep} />
          <rect x="57" y="16" width="4" height="2" fill={roofHi} />
          <rect x="6" y="16" width="8" height="2" fill={trim} />
          <rect x="7" y="17" width="81" height="3" fill={roofHi} />
          <rect x="5" y="19" width="86" height="4" fill={highlight} />
          <rect x="4" y="22" width="88" height="6" fill={body} />
          <rect x="6" y="27" width="85" height="4" fill={shade} />
          <rect x="29" y="20" width="1" height="8" fill={deep} />
          <rect x="44" y="20" width="1" height="8" fill={deep} />
          <rect x="62" y="20" width="1" height="8" fill={deep} />
          <rect x="35" y="21" width="4" height="1" fill="#d9e6ff" />
          <rect x="50" y="21" width="4" height="1" fill="#d9e6ff" />
          <rect x="8" y="27" width="79" height="1" fill={trim} opacity={isLight ? "0.55" : "0.88"} />
          <rect x="85" y="29" width="8" height="2" fill={deep} />
          <rect x="5" y="28" width="5" height="2" fill="#8896b3" />
          <rect x="4" y="20" width="8" height="3" fill={tail} />
          <rect x="4" y="21" width="5" height="1" fill={tailCore} />
          <rect x="84" y="21" width="7" height="3" fill={head} />
          <rect x="87" y="22" width="3" height="1" fill={headCore} />
          <rect x="87" y="26" width="4" height="2" fill={isLight ? "#475569" : car.accent} />
          {!isLight && (
            <polygon points="91,21 96,18 96,28 91,25" fill={car.headlight} opacity="0.45" />
          )}
          <RealisticPixelWheel cx={21} cy={29} accent={car.accent} isLight={isLight} />
          <RealisticPixelWheel cx={74} cy={29} accent={car.accent} isLight={isLight} />
        </g>
      )}

      {car.variant === "suv" && (
        <g>
          <rect x="34" y="8" width="28" height="2" fill={roofHi} />
          <rect x="48" y="6" width="10" height="2" fill={trim} />
          <rect x="32" y="10" width="33" height="8" fill={highlight} />
          <rect x="10" y="14" width="18" height="4" fill={deep} />
          <rect x="27" y="10" width="5" height="7" fill={shade} />
          <rect x="29" y="10" width="3" height="2" fill={trim} />
          <rect x="36" y="11" width="11" height="5" fill={glassDark} />
          <rect x="49" y="11" width="13" height="5" fill={glassDark} />
          <rect x="37" y="11" width="9" height="3" fill={glass} />
          <rect x="50" y="11" width="10" height="3" fill={glass} />
          <rect x="39" y="11" width="3" height="2" fill={glassHi} />
          <rect x="53" y="11" width="4" height="2" fill={glassHi} />
          <rect x="47" y="11" width="2" height="6" fill={deep} />
          <rect x="61" y="15" width="4" height="3" fill={roofHi} />
          <rect x="6" y="17" width="84" height="3" fill={roofHi} />
          <rect x="5" y="19" width="86" height="5" fill={body} />
          <rect x="6" y="24" width="84" height="6" fill={shade} />
          <rect x="30" y="29" width="36" height="2" fill="#687594" />
          <rect x="35" y="19" width="1" height="9" fill={deep} />
          <rect x="48" y="19" width="1" height="9" fill={deep} />
          <rect x="63" y="19" width="1" height="9" fill={deep} />
          <rect x="40" y="21" width="3" height="1" fill="#d9e6ff" />
          <rect x="53" y="21" width="3" height="1" fill="#d9e6ff" />
          <rect x="9" y="26" width="77" height="1" fill={trim} opacity={isLight ? "0.55" : "0.85"} />
          <rect x="85" y="27" width="7" height="3" fill="#7785a3" />
          <rect x="5" y="19" width="4" height="5" fill={tail} />
          <rect x="6" y="21" width="2" height="1" fill={isLight ? "#8a5a32" : "#ffb833"} />
          <rect x="85" y="19" width="6" height="4" fill={head} />
          <rect x="87" y="20" width="3" height="2" fill={headCore} />
          <rect x="86" y="24" width="4" height="2" fill={isLight ? "#475569" : car.accent} />
          {!isLight && (
            <polygon points="91,19 96,17 96,26 91,23" fill={car.headlight} opacity="0.42" />
          )}
          <RealisticPixelWheel cx={22} cy={29} accent={car.accent} isLight={isLight} />
          <RealisticPixelWheel cx={74} cy={29} accent={car.accent} isLight={isLight} />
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

interface DayCloudSpec {
  top: string;
  width: number;
  duration: number;
  delay: number;
  opacity: number;
}

interface DayBirdSpec {
  top: string;
  duration: number;
  delay: number;
  scale: number;
  flip?: boolean;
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

const SHOOTING_STARS: ShootingStarSpec[] = [
  { left: "6%", top: "5%", angle: "24deg", color: "#89f3ff", duration: 10, delay: -1.8 },
  { left: "68%", top: "3%", angle: "152deg", color: "#ffd97d", duration: 14, delay: -7.4 },
  { left: "26%", top: "2%", angle: "22deg", color: "#ffffff", duration: 17, delay: -12.6 },
];

const DAY_CLOUDS: DayCloudSpec[] = [
  { top: "5%", width: 124, duration: 48, delay: -6, opacity: 0.94 },
  { top: "14%", width: 92, duration: 60, delay: -28, opacity: 0.86 },
  { top: "8%", width: 138, duration: 54, delay: -41, opacity: 0.92 },
  { top: "22%", width: 84, duration: 66, delay: -14, opacity: 0.78 },
  { top: "11%", width: 106, duration: 51, delay: -34, opacity: 0.88 },
];

const DAY_BIRDS: DayBirdSpec[] = [
  { top: "11%", duration: 19, delay: -3.5, scale: 1 },
  { top: "16%", duration: 26, delay: -14.2, scale: 0.85, flip: true },
  { top: "7%", duration: 31, delay: -22.5, scale: 0.95 },
];

function PixelCloudSvg({
  isNight = false,
  gradId = "nc-bounce-0",
  className = "day-cloud-svg",
  opacity = 1,
}: {
  isNight?: boolean;
  gradId?: string;
  className?: string;
  opacity?: number;
}) {
  if (!isNight) {
    return (
      <svg
        className={className}
        style={{ opacity }}
        viewBox="0 0 36 16"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="9" y="2" width="12" height="2" fill="#ffffff" />
        <rect x="6" y="4" width="19" height="3" fill="#ffffff" />
        <rect x="3" y="7" width="28" height="4" fill="#ffffff" />
        <rect x="1" y="10" width="34" height="3" fill="#eaf4ff" />
        <rect x="3" y="12" width="30" height="2" fill="#cde3fa" />
        <rect x="20" y="5" width="7" height="2" fill="#f3f9ff" />
      </svg>
    );
  }

  return (
    <svg
      className={className}
      style={{ opacity }}
      viewBox="0 0 36 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="9" x2="0" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d93860" />
          <stop offset="55%" stopColor="#a82c9e" />
          <stop offset="100%" stopColor="#5b2288" />
        </linearGradient>
      </defs>
      {/* Bagian atas awan: warm abu-abu bertingkat */}
      <rect x="9" y="2" width="12" height="2" fill="#9c9194" />
      <rect x="6" y="4" width="19" height="3" fill="#82777d" />
      <rect x="20" y="5" width="7" height="2" fill="#94898d" />
      <rect x="3" y="7" width="28" height="2" fill="#6b6069" />
      {/* Pantulan cahaya kota di bagian bawah awan: gradasi merah ke ungu */}
      <rect x="3" y="9" width="28" height="2" fill={`url(#${gradId})`} />
      <rect x="1" y="10" width="34" height="3" fill={`url(#${gradId})`} />
      <rect x="3" y="12" width="30" height="2" fill={`url(#${gradId})`} />
      <rect x="8" y="10" width="16" height="1" fill="#ef476f" opacity="0.72" />
      <rect x="5" y="13" width="24" height="1" fill="#7c2ae8" opacity="0.85" />
    </svg>
  );
}

function PixelSunSvg() {
  return (
    <svg className="day-sun-svg" viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">
      {/* Sinar piksel luar */}
      <rect x="15" y="1" width="2" height="3" fill="#ffe66d" />
      <rect x="15" y="28" width="2" height="3" fill="#ffe66d" />
      <rect x="1" y="15" width="3" height="2" fill="#ffe66d" />
      <rect x="28" y="15" width="3" height="2" fill="#ffe66d" />
      <rect x="5" y="5" width="2" height="2" fill="#ffe66d" />
      <rect x="25" y="5" width="2" height="2" fill="#ffe66d" />
      <rect x="5" y="25" width="2" height="2" fill="#ffe66d" />
      <rect x="25" y="25" width="2" height="2" fill="#ffe66d" />
      {/* Halo hangat */}
      <rect x="9" y="6" width="14" height="20" fill="#ffd94a" opacity="0.45" />
      <rect x="6" y="9" width="20" height="14" fill="#ffd94a" opacity="0.45" />
      {/* Cakram matahari piksel */}
      <rect x="11" y="7" width="10" height="18" fill="#ffcc29" />
      <rect x="9" y="9" width="14" height="14" fill="#ffcc29" />
      <rect x="7" y="11" width="18" height="10" fill="#ffcc29" />
      {/* Inti terang */}
      <rect x="11" y="10" width="10" height="12" fill="#ffe875" />
      <rect x="10" y="11" width="12" height="10" fill="#ffe875" />
      <rect x="12" y="12" width="6" height="5" fill="#fff9cf" />
    </svg>
  );
}

function PixelBirdSvg() {
  return (
    <svg className="day-bird-svg" viewBox="0 0 20 12" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="8" y="5" width="4" height="2" fill="#1e2d48" />
      <rect x="12" y="4" width="2" height="2" fill="#2c4166" />
      <g className="bird-wings-up">
        <rect x="3" y="2" width="3" height="2" fill="#1e2d48" />
        <rect x="6" y="3" width="2" height="2" fill="#1e2d48" />
        <rect x="12" y="3" width="2" height="2" fill="#1e2d48" />
        <rect x="14" y="2" width="3" height="2" fill="#1e2d48" />
      </g>
      <g className="bird-wings-down">
        <rect x="3" y="7" width="3" height="2" fill="#1e2d48" />
        <rect x="6" y="6" width="2" height="2" fill="#1e2d48" />
        <rect x="12" y="6" width="2" height="2" fill="#1e2d48" />
        <rect x="14" y="7" width="3" height="2" fill="#1e2d48" />
      </g>
    </svg>
  );
}

export function CyberpunkBackdrop({ theme = "dark" }: { theme?: ThemeMode }) {
  const isLight = theme === "light";

  return (
    <div className={isLight ? "cyber-backdrop is-light" : "cyber-backdrop"} aria-hidden="true">
      {!isLight && <div className="cyber-stars" />}

      <div className="cyber-stage">
        <img
          src="/images/cyberpunk-city-bg.webp"
          alt=""
          className={isLight ? "cyber-city-img is-night hidden-city" : "cyber-city-img is-night"}
          draggable={false}
        />
        <img
          src="/images/daylight-city-bg.webp"
          alt=""
          className={isLight ? "cyber-city-img is-day" : "cyber-city-img is-day hidden-city"}
          draggable={false}
        />
        <div className="highway-lanes">
          {CYBER_CARS.map((car) => (
            <div
              key={car.id}
              className={`cyber-car lane-${car.lane} dir-${car.direction}${isLight ? " day-car" : ""}`}
              style={
                {
                  "--car-dur": `${car.duration}s`,
                  "--car-delay": `${car.delay}s`,
                  "--car-glow": car.accent,
                } as React.CSSProperties
              }
            >
              {!isLight && <span className="car-beam" />}
              <RealisticPixelCarSvg car={car} isLight={isLight} />
            </div>
          ))}
        </div>
      </div>

      {!isLight ? (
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
      ) : (
        <div className="day-sky-fx">
          <div className="day-sun">
            <PixelSunSvg />
          </div>
        </div>
      )}

      {/* Lapisan burung persisten agar tetap terbang meski tersembunyi di Dark Mode */}
      <div className={isLight ? "day-bird-layer" : "day-bird-layer is-hidden-birds"}>
        {DAY_BIRDS.map((bird, idx) => (
          <div
            key={idx}
            className={bird.flip ? "day-bird dir-left" : "day-bird dir-right"}
            style={
              {
                top: bird.top,
                "--bird-dur": `${bird.duration}s`,
                "--bird-delay": `${bird.delay}s`,
                "--bird-scale": bird.scale,
              } as React.CSSProperties
            }
          >
            <PixelBirdSvg />
          </div>
        ))}
      </div>

      {/* Lapisan awan persisten agar posisi drift tidak pernah ter-reset saat ganti tema */}
      <div className="day-cloud-layer">
        {DAY_CLOUDS.map((cloud, idx) => (
          <div
            key={idx}
            className={isLight ? "day-cloud" : "day-cloud night-cloud"}
            style={
              {
                top: cloud.top,
                width: `${cloud.width}px`,
                "--cloud-dur": `${cloud.duration}s`,
                "--cloud-delay": `${cloud.delay}s`,
              } as React.CSSProperties
            }
          >
            <PixelCloudSvg
              className={isLight ? "day-cloud-svg" : "day-cloud-svg is-hidden-cloud"}
              opacity={isLight ? cloud.opacity : 0}
            />
            <PixelCloudSvg
              isNight
              gradId={`night-cloud-bounce-${idx}`}
              className={
                isLight
                  ? "day-cloud-svg night-cloud-svg is-overlay is-hidden-cloud"
                  : "day-cloud-svg night-cloud-svg is-overlay"
              }
              opacity={isLight ? 0 : Number((cloud.opacity * 0.88).toFixed(2))}
            />
          </div>
        ))}
      </div>

      <div className="cyber-vignette" />
    </div>
  );
}
