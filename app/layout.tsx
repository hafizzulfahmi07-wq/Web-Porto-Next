import type { Metadata, Viewport } from "next";
import { Anton, Barlow, Basic, Press_Start_2P } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const barlow = Barlow({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
});

const basic = Basic({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-basic",
  display: "swap",
});

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pix",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zul Fahmi Hafizd – Creative Portfolio",
  description:
    "Portofolio Zul Fahmi Hafizd, graphic designer untuk flyer, konten sosial media, dan visual brand. Terbuka untuk proyek freelance.",
  icons: {
    icon: [
      { url: "/icon.svg?v=2", type: "image/svg+xml" },
      { url: "/icon-32.png?v=2", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/icon-32.png?v=2",
    apple: "/apple-touch-icon.png?v=2",
  },
  openGraph: {
    type: "website",
    title: "Zul Fahmi Hafizd – Creative Portfolio",
    description:
      "Graphic designer untuk flyer, konten sosial media, dan visual brand. Terbuka untuk proyek freelance.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2e2f36",
};

const prePaintScript = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window)document.documentElement.classList.add('js');if(document.documentElement.classList.contains('js'))setTimeout(function(){document.documentElement.classList.add('sp-ready')},6000);`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${anton.variable} ${barlow.variable} ${basic.variable} ${pressStart2P.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prePaintScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
