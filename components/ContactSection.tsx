"use client";

import { useEffect, useRef, useState } from "react";
import { scrollRevealedIntoView } from "@/lib/autoScroll";
import { playSfx } from "@/lib/sfx";

const BRIEF_TOPICS = [
  "Desain Flyer / Konten Sosmed",
  "Logo & Visual Brand",
  "Foto Katalog Produk",
] as const;

const EMAIL_ADDRESS = "hafizdzulfahmi902@gmail.com";
const WA_NUMBER = "6281364768438";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>(BRIEF_TOPICS[0]);
  const [note, setNote] = useState("");
  const briefRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (briefOpen) {
      scrollRevealedIntoView(briefRef.current);
    }
  }, [briefOpen]);

  const waMessage = briefOpen
    ? `Halo Zul, saya lihat portofolio kamu. Saya tertarik untuk ${selectedTopic}${
        note.trim() ? ` — catatan: ${note.trim()}` : "."
      }`
    : "Halo Zul, saya lihat portofolio kamu.";

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      playSfx("success");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  return (
    <section id="kontak">
      <span className="deco dg" style={{ width: 88, height: 44, left: "1rem", top: ".75rem" }} />
      <span className="deco st sg" style={{ width: 34, height: 34, right: "1.5rem", top: ".8rem" }} />
      <span className="deco c cy" style={{ width: 22, height: 22, right: "12%", bottom: "1.2rem" }} />
      <span className="deco st so" style={{ width: 30, height: 30, left: "12%", bottom: "1rem" }} />
      <span className="deco st sy" style={{ width: 22, height: 22, left: "55%", top: "1.2rem" }} />
      <span
        className="deco st sb"
        style={{ width: 20, height: 20, right: "max(.3rem,calc(50% - 560px))", top: "40%" }}
      />
      <span className="deco c cn" style={{ width: 16, height: 16, left: "30%", top: "1.6rem" }} />
      <span
        className="deco c cr"
        style={{ width: 12, height: 12, left: "max(.3rem,calc(50% - 560px))", top: "50%" }}
      />
      <span className="deco c cg gl" style={{ width: 18, height: 18, top: "70%" }} />
      <span className="deco dg" style={{ width: 66, height: 44, right: "20%", top: ".7rem" }} />
      <span className="deco dg gr" style={{ width: 44, height: 66, top: "55%" }} />

      <div className="wrap">
        <div className="collab">
          <h2>Let’s Collaborate!</h2>

          <div className="cta-row">
            <a
              className="cta"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSfx("click")}
            >
              Chat via WhatsApp
            </a>
            <a
              className="cta icon-btn"
              href={`mailto:${EMAIL_ADDRESS}`}
              aria-label="Kirim email"
              title="Kirim Email"
              onClick={() => playSfx("click")}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
            <a
              className="cta icon-btn"
              href="https://instagram.com/zoel_je"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @zoel_je"
              title="Instagram @zoel_je"
              onClick={() => playSfx("click")}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <button
              type="button"
              className={copied ? "cta copy-btn copied" : "cta copy-btn"}
              aria-label="Salin alamat email"
              onClick={handleCopyEmail}
            >
              {copied ? "Email Tersalin!" : "Salin Email"}
            </button>
          </div>

          <div className="brief-wrap">
            <button
              type="button"
              className="brief-toggle"
              aria-expanded={briefOpen}
              onClick={() => {
                playSfx(briefOpen ? "close" : "open");
                setBriefOpen((prev) => !prev);
              }}
            >
              {briefOpen ? "Tutup brief cepat ▲" : "Siapkan brief cepat sebelum chat ▼"}
            </button>

            {briefOpen && (
              <div ref={briefRef} className="brief-panel">
                <div className="brief-topics" role="radiogroup" aria-label="Pilih kebutuhan desain">
                  {BRIEF_TOPICS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={active ? "topic-chip active" : "topic-chip"}
                        onClick={() => {
                          playSfx("click");
                          setSelectedTopic(topic);
                        }}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
                <div className="brief-input-row">
                  <input
                    type="text"
                    className="brief-input"
                    value={note}
                    maxLength={140}
                    placeholder="Tambahkan catatan singkat (opsional), mis. deadline atau jumlah desain..."
                    aria-label="Catatan brief singkat"
                    onChange={(e) => setNote(e.target.value)}
                  />
                  <a
                    className="cta brief-send"
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playSfx("success")}
                  >
                    Kirim Brief →
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
