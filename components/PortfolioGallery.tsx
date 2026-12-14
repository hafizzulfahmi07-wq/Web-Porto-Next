"use client";

import { useEffect, useRef, useState } from "react";
import { GALLERY_ITEMS, PROJECTS } from "@/data/portfolio";

interface LightboxImage {
  src: string;
  alt: string;
}

export function PortfolioGallery() {
  const [activeImage, setActiveImage] = useState<LightboxImage | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeImage) {
      if (!dialog.open && dialog.showModal) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeImage]);

  const openLightbox = (src: string, alt: string) => {
    setActiveImage({ src, alt });
  };

  return (
    <>
      <section id="karya">
        <span className="deco dg" style={{ width: 110, height: 44, right: "1rem", top: ".75rem" }} />
        <span className="deco st so" style={{ width: 34, height: 34, right: 150, top: "1rem" }} />
        <span className="deco c cn" style={{ width: 20, height: 20, left: "1rem", bottom: "1.2rem" }} />
        <span className="deco st sg" style={{ width: 24, height: 24, left: "24%", top: "1.5rem" }} />
        <span
          className="deco st sb"
          style={{ width: 18, height: 18, left: "max(.3rem,calc(50% - 560px))", top: "20%" }}
        />
        <span
          className="deco st sy"
          style={{ width: 22, height: 22, left: "max(.3rem,calc(50% - 560px))", top: "62%" }}
        />
        <span className="deco st so gl" style={{ width: 30, height: 30, top: "12%" }} />
        <span className="deco st sg gr" style={{ width: 26, height: 26, top: "60%" }} />
        <span className="deco c cy" style={{ width: 16, height: 16, left: "48%", top: "2.3rem" }} />
        <span
          className="deco c cr"
          style={{ width: 12, height: 12, right: "max(.3rem,calc(50% - 560px))", top: "38%" }}
        />
        <span
          className="deco c cg"
          style={{ width: 12, height: 12, right: "max(.3rem,calc(50% - 560px))", top: "74%" }}
        />
        <span className="deco c cn gr" style={{ width: 20, height: 20, top: "33%" }} />
        <span className="deco c cy gl" style={{ width: 18, height: 18, top: "82%" }} />
        <span className="deco dg" style={{ width: 66, height: 44, left: "5%", top: ".8rem" }} />
        <span className="deco dg gl" style={{ width: 44, height: 66, top: "50%" }} />
        <span className="deco dg gr" style={{ width: 66, height: 44, top: "86%" }} />

        <div className="wrap">
          <h2>Portfolio</h2>
          <p>
            Beberapa hasil desain sebagai bentuk eksplorasi kreativitas dan pengalaman saya di
            bidang desain grafis. Setiap karya dibuat dengan memperhatikan konsep, kebutuhan
            visual, serta penyampaian pesan agar menarik dan komunikatif.
          </p>

          <div className="gallery">
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.src}
                className="shot"
                tabIndex={0}
                role="button"
                aria-label={`Perbesar: ${item.caption}`}
                onClick={() => openLightbox(item.src, item.alt)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightbox(item.src, item.alt);
                  }
                }}
              >
                <img
                  src={item.src}
                  width={item.width}
                  height={item.height}
                  alt={item.alt}
                  loading="lazy"
                />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>

          {PROJECTS.map((project) => (
            <div
              key={project.title}
              className="proj"
              style={project.marginTopRem ? { marginTop: `${project.marginTopRem}rem` } : undefined}
            >
              <div className="pair">
                {project.images.map((img) => (
                  <button
                    key={img.src}
                    type="button"
                    className="pair-shot"
                    aria-label={`Perbesar: ${img.alt}`}
                    onClick={() => openLightbox(img.src, img.alt)}
                  >
                    <img
                      className={img.highlightClass}
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
              <div>
                <h3>{project.title}</h3>
                <div className="by">{project.client}</div>
                <p>{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <dialog
        ref={dialogRef}
        id="lb"
        aria-label="Pratinjau karya"
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setActiveImage(null);
          }
        }}
        onClose={() => setActiveImage(null)}
      >
        {activeImage && (
          <>
            <img src={activeImage.src} alt={activeImage.alt} />
            <button
              type="button"
              aria-label="Tutup"
              onClick={() => setActiveImage(null)}
            >
              ×
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
