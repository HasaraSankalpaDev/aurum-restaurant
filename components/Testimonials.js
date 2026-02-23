"use client";
import { useState } from "react";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const testimonials = [
    {
      name: "Sophie Laurent",
      title: "Food Critic, Le Monde",
      initials: "SL",
      quote:
        "An extraordinary evening. The Wagyu tenderloin was unlike anything I've ever tasted — a transcendent experience from first sip to final bite.",
    },
    {
      name: "James Winchester",
      title: "CEO, Winchester Group",
      initials: "JW",
      quote:
        "Aurum is the pinnacle of fine dining. The attention to detail — from the hand-written menus to the sommelier's perfect pairing — left us breathless.",
    },
    {
      name: "Amara & Kian",
      title: "Anniversary Guests",
      initials: "AK",
      quote:
        "We celebrated our anniversary here and it was magical. The chocolate soufflé and the flawless service created memories we will cherish forever.",
    },
  ];

  return (
    <>
      <style>{`
        .testi-section {
          padding: clamp(5rem, 10vw, 8rem) 0;
          background: #111111;
          position: relative;
          overflow: hidden;
        }

        /* Large decorative quote mark */
        .testi-section::before {
          content: '\\201C';
          position: absolute;
          top: -2rem;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'Cormorant Garamond', serif;
          font-size: 28rem;
          line-height: 1;
          color: rgba(201,168,76,0.03);
          pointer-events: none;
          user-select: none;
        }

        .testi-container {
          max-width: 1000px;
          margin-inline: auto;
          padding-inline: clamp(1.25rem, 5vw, 3rem);
          position: relative;
        }

        /* ── Header ── */
        .testi-header {
          text-align: center;
          margin-bottom: clamp(3rem, 6vw, 5rem);
        }

        .testi-eyebrow {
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

        .testi-eyebrow-line {
          display: block;
          width: 28px; height: 1px;
          background: rgba(201,168,76,0.5);
        }

        .testi-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.4rem, 5vw, 3.8rem);
          font-weight: 400;
          color: rgba(255,255,255,0.95);
          line-height: 1.1;
        }

        .testi-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin: 1.1rem auto 0;
        }
        .testi-divider-line {
          width: 50px; height: 1px;
          background: linear-gradient(to right, transparent, rgba(201,168,76,0.45));
        }
        .testi-divider-line:last-child {
          background: linear-gradient(to left, transparent, rgba(201,168,76,0.45));
        }
        .testi-divider-diamond {
          width: 5px; height: 5px;
          border: 1px solid rgba(201,168,76,0.7);
          transform: rotate(45deg);
        }

        /* ── Featured quote (large center) ── */
        .testi-featured {
          text-align: center;
          padding: 3rem 2rem;
          position: relative;
          min-height: 220px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        /* Stars */
        .testi-stars {
          display: flex;
          gap: 0.3rem;
          justify-content: center;
          margin-bottom: 1.75rem;
        }

        .testi-star {
          width: 12px; height: 12px;
          clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
          background: #C9A84C;
        }

        /* Quote text */
        .testi-quote {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.3rem, 3.5vw, 2rem);
          font-style: italic;
          font-weight: 400;
          color: rgba(255,255,255,0.85);
          line-height: 1.6;
          max-width: 680px;
          margin-inline: auto;
          margin-bottom: 2.5rem;
          transition: opacity 0.4s ease, transform 0.4s ease;
        }

        .testi-quote.changing {
          opacity: 0;
          transform: translateY(10px);
        }

        /* Author */
        .testi-author {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          transition: opacity 0.4s ease;
        }

        .testi-author.changing { opacity: 0; }

        .testi-author-avatar {
          width: 52px; height: 52px;
          border-radius: 50%;
          background: #C9A84C;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: #0D0D0D;
          box-shadow: 0 0 0 4px rgba(201,168,76,0.15), 0 0 0 8px rgba(201,168,76,0.05);
          margin-bottom: 0.35rem;
        }

        .testi-author-name {
          font-family: 'Jost', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          color: rgba(255,255,255,0.9);
          letter-spacing: 0.05em;
        }

        .testi-author-title {
          font-family: 'Jost', sans-serif;
          font-size: 0.68rem;
          font-weight: 400;
          letter-spacing: 0.12em;
          color: rgba(255,255,255,0.35);
          text-transform: uppercase;
        }

        /* ── Navigation dots + cards row ── */
        .testi-nav {
          display: flex;
          justify-content: center;
          gap: 0.6rem;
          margin-top: 2.5rem;
        }

        .testi-dot {
          width: 24px; height: 2px;
          background: rgba(255,255,255,0.15);
          border: none;
          cursor: pointer;
          transition: background 0.3s ease, width 0.3s ease;
          padding: 0;
        }

        .testi-dot.active {
          background: #C9A84C;
          width: 40px;
        }

        /* ── Cards row (mini) ── */
        .testi-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-top: 3rem;
          border-top: 1px solid rgba(201,168,76,0.1);
          padding-top: 2.5rem;
        }

        @media (max-width: 640px) {
          .testi-cards { grid-template-columns: 1fr; }
        }

        .testi-card {
          padding: 1.5rem;
          border: 1px solid rgba(255,255,255,0.05);
          background: #161616;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s ease, transform 0.3s ease;
        }

        .testi-card::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 2px;
          background: #C9A84C;
          transform: scaleY(0);
          transition: transform 0.35s ease;
        }

        .testi-card.active,
        .testi-card:hover {
          border-color: rgba(201,168,76,0.25);
          transform: translateY(-3px);
        }

        .testi-card.active::before,
        .testi-card:hover::before {
          transform: scaleY(1);
        }

        .testi-card-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.85rem;
        }

        .testi-card-avatar {
          width: 36px; height: 36px;
          border-radius: 50%;
          background: rgba(201,168,76,0.15);
          border: 1px solid rgba(201,168,76,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Cormorant Garamond', serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: #C9A84C;
          flex-shrink: 0;
          transition: background 0.3s ease;
        }

        .testi-card.active .testi-card-avatar {
          background: #C9A84C;
          color: #0D0D0D;
        }

        .testi-card-name {
          font-family: 'Jost', sans-serif;
          font-size: 0.8rem;
          font-weight: 600;
          color: rgba(255,255,255,0.85);
        }

        .testi-card-role {
          font-family: 'Jost', sans-serif;
          font-size: 0.65rem;
          color: rgba(255,255,255,0.3);
          letter-spacing: 0.08em;
        }

        .testi-card-snippet {
          font-family: 'Cormorant Garamond', serif;
          font-size: 0.9rem;
          font-style: italic;
          color: rgba(255,255,255,0.4);
          line-height: 1.6;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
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

      <section id="testimonials" className="testi-section">
        <div className="testi-container">
          {/* Header */}
          <div className="testi-header reveal">
            <p className="testi-eyebrow">
              <span className="testi-eyebrow-line" />
              Guest Voices
              <span className="testi-eyebrow-line" />
            </p>
            <h2 className="testi-title">What Our Guests Say</h2>
            <div className="testi-divider">
              <span className="testi-divider-line" />
              <span className="testi-divider-diamond" />
              <span className="testi-divider-line" />
            </div>
          </div>

          {/* Featured quote */}
          <div
            className="testi-featured reveal"
            style={{ transitionDelay: "0.15s" }}
          >
            <div className="testi-stars">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="testi-star" />
              ))}
            </div>

            <p className="testi-quote">
              &ldquo;{testimonials[active].quote}&rdquo;
            </p>

            <div className="testi-author">
              <div className="testi-author-avatar">
                {testimonials[active].initials}
              </div>
              <span className="testi-author-name">
                {testimonials[active].name}
              </span>
              <span className="testi-author-title">
                {testimonials[active].title}
              </span>
            </div>

            {/* Dots */}
            <div className="testi-nav">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`testi-dot ${active === i ? "active" : ""}`}
                  onClick={() => setActive(i)}
                  aria-label={`View testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Cards row */}
          <div
            className="testi-cards reveal"
            style={{ transitionDelay: "0.25s" }}
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`testi-card ${active === i ? "active" : ""}`}
                onClick={() => setActive(i)}
              >
                <div className="testi-card-header">
                  <div className="testi-card-avatar">{t.initials}</div>
                  <div>
                    <p className="testi-card-name">{t.name}</p>
                    <p className="testi-card-role">{t.title}</p>
                  </div>
                </div>
                <p className="testi-card-snippet">&ldquo;{t.quote}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
