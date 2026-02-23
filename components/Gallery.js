"use client";
import { useState, useCallback } from "react";

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);

  const images = [
    {
      src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80",
      alt: "Signature dish",
      span: "wide",
    },
    {
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80",
      alt: "Restaurant interior",
      span: "normal",
    },
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
      alt: "Fine dining table",
      span: "normal",
    },
    {
      src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&q=80",
      alt: "Chef at work",
      span: "normal",
    },
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
      alt: "Wine selection",
      span: "wide",
    },
    {
      src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
      alt: "Dessert plating",
      span: "normal",
    },
  ];

  const openLightbox = (idx) => {
    setCurrentIdx(idx);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "";
  };

  const prev = useCallback(
    (e) => {
      e.stopPropagation();
      setCurrentIdx((i) => (i - 1 + images.length) % images.length);
    },
    [images.length],
  );

  const next = useCallback(
    (e) => {
      e.stopPropagation();
      setCurrentIdx((i) => (i + 1) % images.length);
    },
    [images.length],
  );

  // keyboard nav
  const handleKey = useCallback(
    (e) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft")
        setCurrentIdx((i) => (i - 1 + images.length) % images.length);
      if (e.key === "ArrowRight") setCurrentIdx((i) => (i + 1) % images.length);
    },
    [lightboxOpen, images.length],
  );

  return (
    <>
      <style>{`
        .gallery-section {
          padding: clamp(5rem, 10vw, 8rem) 0;
          background: #0D0D0D;
          position: relative;
        }

        .gallery-container {
          max-width: 1280px;
          margin-inline: auto;
          padding-inline: clamp(1.25rem, 5vw, 3rem);
        }

        /* ── Header ── */
        .gallery-header {
          text-align: center;
          margin-bottom: clamp(2.5rem, 5vw, 4rem);
        }

        .gallery-eyebrow {
          font-family: 'Jost', sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          color: #C9A84C;
          display: inline-flex;
          align-items: center;
          gap: 0.8rem;
          margin-bottom: 1.1rem;
        }

        .gallery-eyebrow-line {
          display: block;
          width: 28px; height: 1px;
          background: rgba(201,168,76,0.5);
        }

        .gallery-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.4rem, 5vw, 3.8rem);
          font-weight: 400;
          color: rgba(255,255,255,0.95);
          line-height: 1.1;
          margin-bottom: 1rem;
        }

        .gallery-subtitle {
          font-family: 'Jost', sans-serif;
          font-size: 0.88rem;
          font-weight: 300;
          color: rgba(255,255,255,0.4);
          max-width: 380px;
          margin-inline: auto;
          line-height: 1.8;
        }

        .gallery-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin: 1.1rem auto 1.5rem;
        }
        .gallery-divider-line {
          width: 50px; height: 1px;
          background: linear-gradient(to right, transparent, rgba(201,168,76,0.45));
        }
        .gallery-divider-line:last-child {
          background: linear-gradient(to left, transparent, rgba(201,168,76,0.45));
        }
        .gallery-divider-diamond {
          width: 5px; height: 5px;
          border: 1px solid rgba(201,168,76,0.7);
          transform: rotate(45deg);
        }

        /* ── Masonry-style grid ── */
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-auto-rows: 260px;
          gap: 1rem;
        }

        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
            grid-auto-rows: 200px;
          }
        }

        @media (max-width: 480px) {
          .gallery-grid {
            grid-template-columns: 1fr;
            grid-auto-rows: 240px;
          }
        }

        .gallery-item {
          position: relative;
          overflow: hidden;
          cursor: pointer;
          background: #1a1a1a;
        }

        .gallery-item.wide {
          grid-column: span 2;
        }

        @media (max-width: 480px) {
          .gallery-item.wide { grid-column: span 1; }
        }

        .gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: brightness(0.85) saturate(0.8);
          transition: transform 0.7s cubic-bezier(0.4,0,0.2,1),
                      filter 0.5s ease;
        }

        /* Hover overlay */
        .gallery-item-overlay {
          position: absolute;
          inset: 0;
          background: rgba(13,13,13,0);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.4s ease;
          z-index: 1;
        }

        .gallery-item-overlay::before {
          content: '';
          width: 44px; height: 44px;
          border: 1px solid rgba(201,168,76,0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transform: scale(0.7);
          transition: opacity 0.35s ease, transform 0.35s ease;
          background: rgba(201,168,76,0.1);
          /* plus icon via background */
          background-image:
            linear-gradient(#C9A84C, #C9A84C),
            linear-gradient(#C9A84C, #C9A84C);
          background-size: 1px 16px, 16px 1px;
          background-position: center;
          background-repeat: no-repeat;
        }

        /* Gold corner accents */
        .gallery-item-overlay::after {
          content: '';
          position: absolute;
          inset: 10px;
          border: 1px solid transparent;
          transition: border-color 0.4s ease;
          pointer-events: none;
        }

        .gallery-item:hover img {
          transform: scale(1.07);
          filter: brightness(0.7) saturate(0.9);
        }

        .gallery-item:hover .gallery-item-overlay {
          background: rgba(13,13,13,0.35);
        }

        .gallery-item:hover .gallery-item-overlay::before {
          opacity: 1;
          transform: scale(1);
        }

        .gallery-item:hover .gallery-item-overlay::after {
          border-color: rgba(201,168,76,0.3);
        }

        /* Alt label */
        .gallery-item-label {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          padding: 1.5rem 1.2rem 1rem;
          background: linear-gradient(to top, rgba(13,13,13,0.85) 0%, transparent 100%);
          font-family: 'Jost', sans-serif;
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          transform: translateY(4px);
          opacity: 0;
          transition: opacity 0.35s ease, transform 0.35s ease;
          z-index: 2;
        }

        .gallery-item:hover .gallery-item-label {
          opacity: 1;
          transform: translateY(0);
        }

        /* ── Lightbox ── */
        .lightbox {
          position: fixed;
          inset: 0;
          z-index: 999;
          background: rgba(0,0,0,0.96);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: lbFadeIn 0.25s ease;
        }

        @keyframes lbFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        .lightbox-img-wrap {
          position: relative;
          max-width: 88vw;
          max-height: 88vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .lightbox-img-wrap img {
          max-width: 88vw;
          max-height: 82vh;
          object-fit: contain;
          border: 1px solid rgba(201,168,76,0.2);
          animation: lbImgIn 0.3s ease;
        }

        @keyframes lbImgIn {
          from { opacity: 0; transform: scale(0.96); }
          to   { opacity: 1; transform: scale(1); }
        }

        /* Close */
        .lightbox-close {
          position: fixed;
          top: 1.5rem; right: 2rem;
          width: 40px; height: 40px;
          background: none;
          border: 1px solid rgba(255,255,255,0.15);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.2s ease;
          z-index: 10;
        }

        .lightbox-close:hover { border-color: #C9A84C; }

        .lightbox-close::before,
        .lightbox-close::after {
          content: '';
          position: absolute;
          width: 18px; height: 1px;
          background: rgba(255,255,255,0.8);
          transition: background 0.2s ease;
        }

        .lightbox-close:hover::before,
        .lightbox-close:hover::after { background: #C9A84C; }

        .lightbox-close::before { transform: rotate(45deg); }
        .lightbox-close::after  { transform: rotate(-45deg); }

        /* Prev / Next */
        .lightbox-btn {
          position: fixed;
          top: 50%; transform: translateY(-50%);
          width: 48px; height: 48px;
          background: none;
          border: 1px solid rgba(255,255,255,0.12);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.25s ease, background 0.25s ease;
          z-index: 10;
        }

        .lightbox-btn:hover {
          border-color: #C9A84C;
          background: rgba(201,168,76,0.08);
        }

        .lightbox-btn.prev { left: 1.5rem; }
        .lightbox-btn.next { right: 1.5rem; }

        .lightbox-btn::before,
        .lightbox-btn::after {
          content: '';
          position: absolute;
          width: 10px; height: 1.5px;
          background: rgba(255,255,255,0.7);
          transition: background 0.2s ease;
        }

        .lightbox-btn:hover::before,
        .lightbox-btn:hover::after { background: #C9A84C; }

        /* Left arrow */
        .lightbox-btn.prev::before { transform: translate(-1px, -3px) rotate(-45deg); }
        .lightbox-btn.prev::after  { transform: translate(-1px,  3px) rotate(45deg); }
        /* Right arrow */
        .lightbox-btn.next::before { transform: translate(1px, -3px) rotate(45deg); }
        .lightbox-btn.next::after  { transform: translate(1px,  3px) rotate(-45deg); }

        /* Counter */
        .lightbox-counter {
          position: fixed;
          bottom: 2rem; left: 50%;
          transform: translateX(-50%);
          font-family: 'Jost', sans-serif;
          font-size: 0.65rem;
          letter-spacing: 0.25em;
          color: rgba(255,255,255,0.35);
          z-index: 10;
        }

        /* Reveal */
        .reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s cubic-bezier(0.4,0,0.2,1),
                      transform 0.7s cubic-bezier(0.4,0,0.2,1);
        }
        .reveal.visible { opacity: 1; transform: translateY(0); }
      `}</style>

      <section
        id="gallery"
        className="gallery-section"
        onKeyDown={handleKey}
        tabIndex={-1}
      >
        <div className="gallery-container">
          {/* Header */}
          <div className="gallery-header reveal">
            <p className="gallery-eyebrow">
              <span className="gallery-eyebrow-line" />
              Visual Journey
              <span className="gallery-eyebrow-line" />
            </p>
            <h2 className="gallery-title">Gallery</h2>
            <div className="gallery-divider">
              <span className="gallery-divider-line" />
              <span className="gallery-divider-diamond" />
              <span className="gallery-divider-line" />
            </div>
            <p className="gallery-subtitle">
              A glimpse into our world of culinary artistry and ambience.
            </p>
          </div>

          {/* Grid */}
          <div
            className="gallery-grid reveal"
            style={{ transitionDelay: "0.12s" }}
          >
            {images.map((img, i) => (
              <div
                key={i}
                className={`gallery-item ${img.span === "wide" ? "wide" : ""}`}
                onClick={() => openLightbox(i)}
                role="button"
                tabIndex={0}
                aria-label={`View ${img.alt}`}
                onKeyDown={(e) => e.key === "Enter" && openLightbox(i)}
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
                <div className="gallery-item-overlay" />
                <span className="gallery-item-label">{img.alt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="lightbox" onClick={closeLightbox}>
          <button
            className="lightbox-close"
            aria-label="Close"
            onClick={closeLightbox}
          />

          <button
            className="lightbox-btn prev"
            aria-label="Previous"
            onClick={prev}
          />

          <div
            className="lightbox-img-wrap"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={currentIdx}
              src={images[currentIdx].src
                .replace("w=600", "w=1200")
                .replace("w=900", "w=1400")}
              alt={images[currentIdx].alt}
            />
          </div>

          <button
            className="lightbox-btn next"
            aria-label="Next"
            onClick={next}
          />

          <span className="lightbox-counter">
            {String(currentIdx + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </span>
        </div>
      )}
    </>
  );
}
