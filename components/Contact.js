export default function Contact() {
  const hours = [
    { days: "Monday – Tuesday", time: "Closed", closed: true },
    { days: "Wednesday – Thursday", time: "6:00 PM – 10:30 PM", closed: false },
    { days: "Friday – Saturday", time: "5:30 PM – 11:30 PM", closed: false },
    { days: "Sunday", time: "6:00 PM – 10:00 PM", closed: false },
  ];

  return (
    <>
      <style>{`
        .contact-section {
          padding: clamp(5rem, 10vw, 8rem) 0;
          background: #141414;
          position: relative;
          overflow: hidden;
        }

        .contact-section::before {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(201,168,76,0.2), transparent);
        }

        .contact-container {
          max-width: 1280px;
          margin-inline: auto;
          padding-inline: clamp(1.25rem, 5vw, 3rem);
          position: relative;
        }

        /* ── Header ── */
        .contact-header {
          text-align: center;
          margin-bottom: clamp(3rem, 6vw, 4.5rem);
        }

        .contact-eyebrow {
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

        .contact-eyebrow-line {
          display: block; width: 28px; height: 1px;
          background: rgba(201,168,76,0.5);
        }

        .contact-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.4rem, 5vw, 3.8rem);
          font-weight: 400;
          color: rgba(255,255,255,0.95);
          line-height: 1.1;
        }

        .contact-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin: 1.1rem auto 0;
        }
        .contact-divider-line {
          width: 50px; height: 1px;
          background: linear-gradient(to right, transparent, rgba(201,168,76,0.45));
        }
        .contact-divider-line:last-child {
          background: linear-gradient(to left, transparent, rgba(201,168,76,0.45));
        }
        .contact-divider-diamond {
          width: 5px; height: 5px;
          border: 1px solid rgba(201,168,76,0.7);
          transform: rotate(45deg);
        }

        /* ── Two-column grid ── */
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(2.5rem, 6vw, 5rem);
          align-items: start;
        }

        @media (max-width: 860px) {
          .contact-grid { grid-template-columns: 1fr; }
        }

        /* ── Info column ── */
        .contact-info { display: flex; flex-direction: column; gap: 2.25rem; }

        /* Info block */
        .contact-block {
          display: flex;
          align-items: flex-start;
          gap: 1.1rem;
        }

        .contact-icon {
          width: 40px; height: 40px;
          flex-shrink: 0;
          border: 1px solid rgba(201,168,76,0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 2px;
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s ease;
        }

        .contact-icon::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(201,168,76,0.08);
          transition: background 0.3s ease;
        }

        .contact-block:hover .contact-icon {
          border-color: rgba(201,168,76,0.6);
        }

        .contact-block:hover .contact-icon::before {
          background: rgba(201,168,76,0.14);
        }

        /* CSS-only icons */
        .icon-pin {
          width: 10px; height: 14px;
          background: #C9A84C;
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          position: relative;
          z-index: 1;
        }

        .icon-pin::after {
          content: '';
          position: absolute;
          bottom: -4px; left: 50%;
          transform: translateX(-50%);
          border-left: 5px solid transparent;
          border-right: 5px solid transparent;
          border-top: 5px solid #C9A84C;
        }

        .icon-phone {
          width: 12px; height: 14px;
          border: 1.5px solid #C9A84C;
          border-radius: 2px 2px 4px 4px;
          position: relative;
          z-index: 1;
        }

        .icon-phone::before {
          content: '';
          position: absolute;
          top: 2px; left: 50%; transform: translateX(-50%);
          width: 4px; height: 1.5px;
          background: #C9A84C;
          border-radius: 1px;
        }

        .contact-block-label {
          font-family: 'Jost', sans-serif;
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.28);
          margin-bottom: 0.4rem;
        }

        .contact-block-primary {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.2rem;
          color: rgba(255,255,255,0.9);
          margin-bottom: 0.2rem;
        }

        .contact-block-secondary {
          font-family: 'Jost', sans-serif;
          font-size: 0.8rem;
          font-weight: 300;
          color: rgba(255,255,255,0.4);
        }

        .contact-block-secondary a {
          color: rgba(255,255,255,0.4);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .contact-block-secondary a:hover { color: #C9A84C; }

        /* ── Hours table ── */
        .contact-hours-label {
          font-family: 'Jost', sans-serif;
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.28);
          margin-bottom: 0.85rem;
        }

        .contact-hours {
          border: 1px solid rgba(255,255,255,0.06);
          overflow: hidden;
        }

        .contact-hours-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.85rem 1.1rem;
          border-bottom: 1px solid rgba(255,255,255,0.04);
          transition: background 0.2s ease;
        }

        .contact-hours-row:last-child { border-bottom: none; }
        .contact-hours-row:hover { background: rgba(255,255,255,0.02); }

        .contact-hours-day {
          font-family: 'Jost', sans-serif;
          font-size: 0.78rem;
          font-weight: 400;
          color: rgba(255,255,255,0.55);
        }

        .contact-hours-time {
          font-family: 'Jost', sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          color: #C9A84C;
          letter-spacing: 0.04em;
        }

        .contact-hours-time.closed {
          color: rgba(255,255,255,0.2);
          font-style: italic;
        }

        /* ── Map column ── */
        .contact-map-wrap {
          position: relative;
        }

        /* Decorative frame */
        .contact-map-frame {
          position: relative;
          height: clamp(320px, 45vw, 480px);
        }

        .contact-map-frame::before {
          content: '';
          position: absolute;
          top: -10px; right: -10px;
          bottom: 10px; left: 10px;
          border: 1px solid rgba(201,168,76,0.15);
          z-index: 0;
          pointer-events: none;
          transition: border-color 0.4s ease;
        }

        .contact-map-wrap:hover .contact-map-frame::before {
          border-color: rgba(201,168,76,0.35);
        }

        .contact-map-frame iframe {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          border: 0;
          display: block;
          filter: grayscale(100%) contrast(1.1) brightness(0.55) sepia(20%);
          transition: filter 0.5s ease;
        }

        .contact-map-wrap:hover .contact-map-frame iframe {
          filter: grayscale(80%) contrast(1.05) brightness(0.65) sepia(10%);
        }

        /* Map overlay label */
        .contact-map-pin {
          position: absolute;
          bottom: 1.25rem; left: 1.25rem;
          z-index: 2;
          background: rgba(13,13,13,0.92);
          border: 1px solid rgba(201,168,76,0.3);
          padding: 0.75rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .contact-map-pin-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1rem;
          color: rgba(255,255,255,0.9);
          font-weight: 600;
        }

        .contact-map-pin-addr {
          font-family: 'Jost', sans-serif;
          font-size: 0.65rem;
          color: rgba(255,255,255,0.4);
          letter-spacing: 0.06em;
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

      <section id="contact" className="contact-section">
        <div className="contact-container">
          {/* Header */}
          <div className="contact-header reveal">
            <p className="contact-eyebrow">
              <span className="contact-eyebrow-line" />
              Find Us
              <span className="contact-eyebrow-line" />
            </p>
            <h2 className="contact-title">Contact</h2>
            <div className="contact-divider">
              <span className="contact-divider-line" />
              <span className="contact-divider-diamond" />
              <span className="contact-divider-line" />
            </div>
          </div>

          <div className="contact-grid">
            {/* Info column */}
            <div className="contact-info reveal">
              {/* Address */}
              <div className="contact-block">
                <div className="contact-icon">
                  <span className="icon-pin" />
                </div>
                <div>
                  <p className="contact-block-label">Address</p>
                  <p className="contact-block-primary">12 Rue de la Lumière</p>
                  <p className="contact-block-secondary">
                    8th Arrondissement, Paris, France 75008
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="contact-block">
                <div className="contact-icon">
                  <span className="icon-phone" />
                </div>
                <div>
                  <p className="contact-block-label">Reservations</p>
                  <p className="contact-block-primary">+33 1 42 00 00 00</p>
                  <p className="contact-block-secondary">
                    <a href="mailto:info@aurumrestaurant.fr">
                      info@aurumrestaurant.fr
                    </a>
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div>
                <p className="contact-hours-label">Opening Hours</p>
                <div className="contact-hours">
                  {hours.map((item, i) => (
                    <div key={i} className="contact-hours-row">
                      <span className="contact-hours-day">{item.days}</span>
                      <span
                        className={`contact-hours-time ${item.closed ? "closed" : ""}`}
                      >
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Map column */}
            <div
              className="contact-map-wrap reveal"
              style={{ transitionDelay: "0.2s" }}
            >
              <div className="contact-map-frame">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.1421283696937!2d2.2900047!3d48.8737341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fc4dc8b76a7%3A0x9f45cfa98dab5b42!2s8th%20Arrondissement%2C%20Paris%2C%20France!5e0!3m2!1sen!2sus!4v1"
                  allowFullScreen
                  loading="lazy"
                  title="Aurum Restaurant location"
                />
                <div className="contact-map-pin">
                  <span className="contact-map-pin-name">Aurum</span>
                  <span className="contact-map-pin-addr">
                    12 Rue de la Lumière, Paris
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
