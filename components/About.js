export default function About() {
  const stats = [
    { value: "3", label: "Michelin Stars" },
    { value: "12K+", label: "Happy Guests" },
    { value: "48", label: "Unique Dishes" },
    { value: "800+", label: "Wine Labels" },
  ];

  return (
    <>
      <style>{`
        .about-section {
          padding: clamp(5rem, 10vw, 8rem) 0;
          position: relative;
          overflow: hidden;
        }

        /* Subtle warm radial glow */
        .about-section::before {
          content: '';
          position: absolute;
          top: 10%; right: -10%;
          width: 600px; height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%);
          pointer-events: none;
        }

        .about-container {
          max-width: 1280px;
          margin-inline: auto;
          padding-inline: clamp(1.25rem, 5vw, 3rem);
        }

        /* ── Two-column grid ── */
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(2.5rem, 6vw, 5rem);
          align-items: center;
        }

        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr; }
        }

        /* ── Image column ── */
        .about-img-col {
          position: relative;
        }

        .about-img-frame {
          position: relative;
          height: clamp(380px, 55vw, 560px);
          overflow: hidden;
        }

        /* Decorative offset border */
        .about-img-frame::before {
          content: '';
          position: absolute;
          top: -12px; left: -12px;
          right: 12px; bottom: 12px;
          border: 1px solid rgba(201,168,76,0.2);
          z-index: 0;
          pointer-events: none;
          transition: border-color 0.4s ease;
        }

        .about-img-col:hover .about-img-frame::before {
          border-color: rgba(201,168,76,0.45);
        }

        .about-img-frame img {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(0.9) saturate(0.85);
          transition: transform 0.8s cubic-bezier(0.4,0,0.2,1), filter 0.6s ease;
        }

        .about-img-col:hover .about-img-frame img {
          transform: scale(1.04);
          filter: brightness(1) saturate(1);
        }

        /* Bottom-left gradient fade on image */
        .about-img-frame::after {
          content: '';
          position: absolute;
          inset: 0;
          z-index: 2;
          background: linear-gradient(to top right, rgba(13,13,13,0.45) 0%, transparent 55%);
          pointer-events: none;
        }

        /* Floating badge */
        .about-badge {
          position: absolute;
          bottom: -1.5rem;
          right: -1rem;
          z-index: 10;
          width: 120px; height: 120px;
          border-radius: 50%;
          background: #C9A84C;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 32px rgba(201,168,76,0.35), 0 0 0 6px rgba(201,168,76,0.12);
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .about-badge:hover {
          transform: scale(1.06);
          box-shadow: 0 12px 40px rgba(201,168,76,0.5), 0 0 0 10px rgba(201,168,76,0.1);
        }

        .about-badge-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2rem;
          font-weight: 700;
          color: #0D0D0D;
          line-height: 1;
        }

        .about-badge-label {
          font-family: 'Jost', sans-serif;
          font-size: 0.58rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(0,0,0,0.7);
          text-align: center;
          line-height: 1.3;
          margin-top: 2px;
        }

        /* ── Text column ── */
        .about-text-col {
          display: flex;
          flex-direction: column;
        }

        .about-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          font-family: 'Jost', sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #C9A84C;
          margin-bottom: 1.25rem;
        }

        .about-eyebrow-line {
          display: block;
          width: 28px; height: 1px;
          background: rgba(201,168,76,0.5);
        }

        .about-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.2rem, 4.5vw, 3.4rem);
          font-weight: 400;
          line-height: 1.15;
          color: rgba(255,255,255,0.95);
          margin-bottom: 1.5rem;
        }

        .about-heading em {
          font-style: italic;
          color: #C9A84C;
        }

        /* Left-anchored gold divider */
        .about-divider {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 1.75rem;
        }

        .about-divider-line {
          width: 48px; height: 1px;
          background: #C9A84C;
          opacity: 0.5;
        }

        .about-divider-dot {
          width: 4px; height: 4px;
          border-radius: 50%;
          background: #C9A84C;
          opacity: 0.7;
        }

        .about-body {
          font-family: 'Jost', sans-serif;
          font-size: 0.92rem;
          font-weight: 300;
          line-height: 1.9;
          color: rgba(255,255,255,0.5);
          margin-bottom: 1.25rem;
          max-width: none;
        }

        /* Signature highlight card */
        .about-signature {
          margin-top: 1.75rem;
          padding: 1.4rem 1.6rem;
          border: 1px solid rgba(201,168,76,0.18);
          background: rgba(201,168,76,0.04);
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s ease, background 0.3s ease;
        }

        .about-signature::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, transparent, #C9A84C, transparent);
        }

        .about-signature:hover {
          border-color: rgba(201,168,76,0.35);
          background: rgba(201,168,76,0.07);
        }

        .about-sig-label {
          font-family: 'Jost', sans-serif;
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #C9A84C;
          margin-bottom: 0.5rem;
        }

        .about-sig-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.35rem;
          font-weight: 600;
          color: rgba(255,255,255,0.92);
          margin-bottom: 0.4rem;
        }

        .about-sig-desc {
          font-family: 'Jost', sans-serif;
          font-size: 0.8rem;
          font-weight: 300;
          color: rgba(255,255,255,0.4);
          line-height: 1.7;
          max-width: none;
        }

        /* ── Stats row ── */
        .about-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          margin-top: clamp(3.5rem, 7vw, 5.5rem);
          padding-top: clamp(2.5rem, 5vw, 3.5rem);
          border-top: 1px solid rgba(201,168,76,0.12);
        }

        @media (max-width: 600px) {
          .about-stats { grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
        }

        .about-stat {
          text-align: center;
          padding: 1.5rem 0.5rem;
          position: relative;
          transition: transform 0.3s ease;
        }

        .about-stat::after {
          content: '';
          position: absolute;
          right: 0; top: 20%; bottom: 20%;
          width: 1px;
          background: rgba(201,168,76,0.1);
        }

        .about-stat:last-child::after { display: none; }

        .about-stat:hover { transform: translateY(-4px); }

        .about-stat-value {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.2rem, 4vw, 3rem);
          font-weight: 600;
          color: #C9A84C;
          line-height: 1;
          margin-bottom: 0.5rem;
          display: block;
        }

        .about-stat-label {
          font-family: 'Jost', sans-serif;
          font-size: 0.62rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
        }

        /* Reveal animation */
        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.75s cubic-bezier(0.4,0,0.2,1),
                      transform 0.75s cubic-bezier(0.4,0,0.2,1);
        }

        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <section id="about" className="about-section">
        <div className="about-container">
          {/* Two-column grid */}
          <div className="about-grid">
            {/* Image column */}
            <div className="about-img-col reveal">
              <div className="about-img-frame">
                <img
                  src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=900&q=80"
                  alt="Aurum restaurant interior"
                />
              </div>
              <div className="about-badge">
                <span className="about-badge-num">15+</span>
                <span className="about-badge-label">
                  Years of
                  <br />
                  Excellence
                </span>
              </div>
            </div>

            {/* Text column */}
            <div
              className="about-text-col reveal"
              style={{ transitionDelay: "0.18s" }}
            >
              <p className="about-eyebrow">
                <span className="about-eyebrow-line" />
                Our Story
              </p>

              <h2 className="about-heading">
                Where Passion Meets
                <br />
                <em>Perfection</em>
              </h2>

              <div className="about-divider">
                <span className="about-divider-line" />
                <span className="about-divider-dot" />
              </div>

              <p className="about-body">
                Founded in the heart of the city, Aurum was born from a singular
                vision: to create an experience that transcends mere dining. Our
                founder, Chef Alexandre Moreau, spent a decade mastering
                classical French technique before fusing it with bold,
                contemporary flavors.
              </p>
              <p className="about-body">
                Every element — from our hand-selected wine cellar to our
                seasonally evolving tasting menus — reflects an unwavering
                commitment to artistry. We source exclusively from local farms,
                sustainable fisheries, and artisanal producers who share our
                values.
              </p>

              <div className="about-signature">
                <p className="about-sig-label">Signature Creation</p>
                <p className="about-sig-title">
                  Truffle-Kissed Wagyu Tenderloin
                </p>
                <p className="about-sig-desc">
                  A 36-day dry-aged A5 Wagyu, shaved black truffle, bone marrow
                  jus, and gold-leaf finish — our most celebrated dish.
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div
            className="about-stats reveal"
            style={{ transitionDelay: "0.3s" }}
          >
            {stats.map((stat, i) => (
              <div key={i} className="about-stat">
                <span className="about-stat-value">{stat.value}</span>
                <span className="about-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
