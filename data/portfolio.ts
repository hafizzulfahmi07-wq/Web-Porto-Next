export interface NavItem {
  href: string;
  label: string;
}

export interface ToolItem {
  id: "canva" | "photoshop" | "illustrator" | "chatgpt";
  name: string;
  description: string;
  imageSrc?: string;
}

export interface SkillItem {
  title: string;
  description: string;
}

export interface ExperienceItem {
  company: string;
  imageSrc: string;
  imageAlt: string;
  detail: string;
}

export type GalleryCategory = "social" | "holiday";

export interface GalleryItem {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  category: GalleryCategory;
}

export interface ProjectImage {
  src: string;
  alt: string;
  highlightClass: "hc1" | "hc2" | "hc3";
}

export interface ProjectItem {
  title: string;
  client: string;
  description: string;
  marginTopRem?: number;
  images: [ProjectImage, ProjectImage];
}

export const NAV_ITEMS: NavItem[] = [
  { href: "#tentang", label: "Perkenalan" },
  { href: "#tools", label: "Tools" },
  { href: "#skills", label: "Skills" },
  { href: "#pengalaman", label: "Pengalaman" },
  { href: "#karya", label: "Portfolio" },
  { href: "#kontak", label: "Kontak" },
];

export const TOOLS: ToolItem[] = [
  {
    id: "photoshop",
    name: "Adobe Photoshop",
    imageSrc: "/images/tool-photoshop.png",
    description:
      "Retouching, manipulasi foto, dan penyusunan visual untuk kebutuhan publikasi dan pemasaran.",
  },
  {
    id: "illustrator",
    name: "Adobe Illustrator",
    imageSrc: "/images/tool-illustrator.png",
    description:
      "Membuat logo, ilustrasi, dan desain baju dalam format vektor yang tajam di berbagai ukuran.",
  },
  {
    id: "canva",
    name: "Canva",
    description:
      "Membuat flyer, poster, dan konten media sosial dengan tata letak yang rapi dan siap dipublikasikan.",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    description:
      "Merancang dan menyempurnakan prompt desain, mengembangkan ide, serta menyusun arahan kreatif yang detail sebelum visual dikerjakan.",
  },
];

export const SKILLS: SkillItem[] = [
  {
    title: "Graphic Designer",
    description:
      "Kemampuan dalam desain grafis, mulai dari pembuatan flyer, poster, banner, logo, hingga editing foto. Mampu mengembangkan ide kreatif menjadi desain visual yang menarik, komunikatif, dan sesuai kebutuhan, dengan Canva, Adobe Photoshop, dan Adobe Illustrator.",
  },
  {
    title: "Prompt Designer",
    description:
      "Kemampuan membuat dan mengembangkan prompt desain untuk menghasilkan konsep visual yang sesuai kebutuhan. Mampu menerjemahkan ide menjadi arahan kreatif yang detail, mulai dari gaya visual, komposisi, warna, hingga suasana desain.",
  },
  {
    title: "Photography",
    description:
      "Kemampuan mengambil foto dengan memperhatikan komposisi, pencahayaan, sudut pengambilan gambar, dan detail objek untuk menghasilkan visual yang menarik, estetik, serta sesuai dengan kebutuhan proyek.",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Yayasan Indah Berbagi",
    imageSrc: "/images/exp-yayasan-indah-berbagi.webp",
    imageAlt: "Gedung Yayasan Indah Berbagi",
    detail:
      "Menciptakan desain kreatif untuk mendukung branding, publikasi, dan berbagai kegiatan sosial yayasan.",
  },
  {
    company: "Negrin Industry",
    imageSrc: "/images/exp-negrin-industry.webp",
    imageAlt: "Proses sablon desain baju",
    detail:
      "Mengerjakan berbagai kebutuhan foto dan desain visual seperti flyer, logo, dan desain baju perusahaan.",
  },
  {
    company: "PPPA Darul Qur’an",
    imageSrc: "/images/exp-pppa-darul-quran.webp",
    imageAlt: "Editing konten visual di laptop",
    detail:
      "Berperan dalam proses editing dan pengembangan konten visual untuk mendukung kebutuhan media.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/images/gallery-01-weekend-sedekah.webp",
    width: 405,
    height: 525,
    alt: "Desain “Weekend Ayo Sedekah!!!”",
    caption: "Weekend Ayo Sedekah!!!",
    category: "social",
  },
  {
    src: "/images/gallery-02-sia-siakan-hartamu.webp",
    width: 405,
    height: 525,
    alt: "Desain “Jangan Sia-siakan Hartamu”",
    caption: "Jangan Sia-siakan Hartamu",
    category: "social",
  },
  {
    src: "/images/gallery-03-weeknd-sedekah.webp",
    width: 405,
    height: 531,
    alt: "Desain “The Weeknd Aja Sedekah Pas Weekend”",
    caption: "The Weeknd Aja Sedekah Pas Weekend",
    category: "social",
  },
  {
    src: "/images/gallery-04-spion-sesama.webp",
    width: 405,
    height: 531,
    alt: "Desain “Yang Terlihat di Spion Itu Bisa Membantu Sesama”",
    caption: "Yang Terlihat di Spion Itu Bisa Membantu Sesama",
    category: "social",
  },
  {
    src: "/images/gallery-05-hut-tni-81.webp",
    width: 405,
    height: 531,
    alt: "Desain Hari Ulang Tahun TNI Ke-81",
    caption: "Hari Ulang Tahun TNI Ke-81",
    category: "holiday",
  },
  {
    src: "/images/gallery-06-sedekah-ember.webp",
    width: 405,
    height: 525,
    alt: "Desain konten sedekah dengan ember dan uang",
    caption: "konten sedekah dengan ember dan uang",
    category: "social",
  },
  {
    src: "/images/gallery-07-pusing-sedekah.webp",
    width: 405,
    height: 525,
    alt: "Desain “Pusing Mau Sedekah Dimana???”",
    caption: "Pusing Mau Sedekah Dimana???",
    category: "social",
  },
  {
    src: "/images/gallery-08-jumat-berkah.webp",
    width: 720,
    height: 900,
    alt: "Desain “Jumat Berkah” dengan kutipan Ibnu Qayyim",
    caption: "Jumat Berkah",
    category: "social",
  },
  {
    src: "/images/gallery-09-libur-tenang.webp",
    width: 720,
    height: 900,
    alt: "Desain “Libur Lebih Tenang Dengan Berbagi”",
    caption: "Libur Lebih Tenang Dengan Berbagi",
    category: "social",
  },
  {
    src: "/images/gallery-10-gajian-kebaikanmu.webp",
    width: 720,
    height: 900,
    alt: "Desain “Gajian, jangan tunda kebaikanmu”",
    caption: "Gajian: Jangan Tunda Kebaikanmu",
    category: "social",
  },
  {
    src: "/images/gallery-11-hari-santai.webp",
    width: 720,
    height: 900,
    alt: "Desain “Hari santai setelah sepekan penuh”",
    caption: "Hari Santai Setelah Sepekan Penuh",
    category: "social",
  },
  {
    src: "/images/gallery-12-hari-keuangan.webp",
    width: 720,
    height: 900,
    alt: "Desain Hari Keuangan Nasional 30 Oktober 2026",
    caption: "Hari Keuangan Nasional",
    category: "holiday",
  },
  {
    src: "/images/gallery-13-hari-difabel.webp",
    width: 720,
    height: 900,
    alt: "Desain Hari Difabel Sedunia 3 Desember 2026",
    caption: "Hari Difabel Sedunia",
    category: "holiday",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Project 01",
    client: "Negrin Industry",
    marginTopRem: 3,
    description:
      "Pembuatan foto katalog. Melalui pengaturan pencahayaan, latar belakang putih, dan visual model yang proporsional, proyek ini bertujuan menampilkan detail produk secara jelas, menarik, dan profesional untuk kebutuhan pemasaran fashion.",
    images: [
      {
        src: "/images/project-01-negrin-model.webp",
        alt: "Foto katalog kaos oranye dengan model",
        highlightClass: "hc1",
      },
      {
        src: "/images/project-01-negrin-collar.webp",
        alt: "Detail kerah kaos oranye",
        highlightClass: "hc2",
      },
    ],
  },
  {
    title: "Project 02",
    client: "Yayasan Indah Berbagi",
    description:
      "Pembuatan desain flyer untuk memperingati hari-hari penting dan berbagai acara. Dengan mengutamakan kreativitas, pemilihan warna, tipografi, dan tata letak yang menarik, desain dibuat agar informatif, komunikatif, dan menyampaikan pesan secara visual dengan efektif.",
    images: [
      {
        src: "/images/project-02-salford-flyer.webp",
        alt: "Flyer Hari Penglihatan Sedunia",
        highlightClass: "hc3",
      },
      {
        src: "/images/project-02-salford-canva.webp",
        alt: "Proses desain flyer di Canva",
        highlightClass: "hc1",
      },
    ],
  },
];
