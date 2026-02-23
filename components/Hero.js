export default function Hero() {
  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes scrollPulse {
          0%, 100% { transform: translateY(0) scaleY(1); opacity: 0.6; }
          50%       { transform: translateY(6px) scaleY(1.15); opacity: 0.3; }
        }

        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }

        @keyframes lineDrop {
          from { transform: scaleY(0); transform-origin: top; opacity: 0; }
          to   { transform: scaleY(1); transform-origin: top; opacity: 1; }
        }

        .hero-section {
          position: relative;
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          overflow: hidden;
          background: #0a0a0a;
          font-family: 'Jost', sans-serif;
        }

        /* Background image */
        .hero-bg-img {
          position: absolute;
          inset: 0;
          background-image: url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=80');
          background-size: cover;
          background-position: center 30%;
          filter: brightness(0.38) saturate(0.75);
          transform: scale(1.04);
          transition: transform 12s ease;
          z-index: 0;
        }

        .hero-section:hover .hero-bg-img {
          transform: scale(1);
        }

        /* Gradient overlay */
        .hero-overlay {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(to bottom,
              rgba(0,0,0,0.55) 0%,
              rgba(0,0,0,0.15) 40%,
              rgba(13,13,13,0.8) 100%
            ),
            radial-gradient(ellipse at 50% 60%, rgba(201,168,76,0.06) 0%, transparent 65%);
          z-index: 1;
        }

        /* Content */
        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 860px;
          margin-inline: auto;
          padding: 9rem 1.5rem 6rem;
        }

        /* Eyebrow */
        .hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.9rem;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.38em;
          text-transform: uppercase;
          color: #C9A84C;
          margin-bottom: 1.75rem;
          opacity: 0;
          animation: fadeUp 0.8s cubic-bezier(0.77,0,0.175,1) 0.2s forwards;
        }

        .hero-eyebrow-line {
          display: block;
          width: 32px;
          height: 1px;
          background: #C9A84C;
          opacity: 0.6;
        }

        /* Headline */
        .hero-headline {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(3rem, 9vw, 6.8rem);
          font-weight: 300;
          line-height: 1.08;
          color: rgba(255,255,255,0.95);
          letter-spacing: 0.02em;
          margin-bottom: 0.3em;
          opacity: 0;
          animation: fadeUp 0.9s cubic-bezier(0.77,0,0.175,1) 0.4s forwards;
        }

        .hero-headline em {
          font-style: italic;
          font-weight: 400;
          display: block;
          background: linear-gradient(90deg, #A07830 0%, #E8C96A 40%, #C9A84C 55%, #E8C96A 70%, #A07830 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: fadeUp 0.9s cubic-bezier(0.77,0,0.175,1) 0.4s forwards,
                     shimmer 5s linear 1.5s infinite;
        }

        /* Ornament divider */
        .hero-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin: 2rem auto;
          opacity: 0;
          animation: fadeUp 0.7s ease 0.65s forwards;
        }

        .hero-divider-line {
          width: 60px;
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(201,168,76,0.5));
        }

        .hero-divider-line:last-child {
          background: linear-gradient(to left, transparent, rgba(201,168,76,0.5));
        }

        .hero-divider-diamond {
          width: 5px; height: 5px;
          border: 1px solid #C9A84C;
          transform: rotate(45deg);
          opacity: 0.8;
        }

        /* Body copy */
        .hero-body {
          font-size: clamp(0.9rem, 2vw, 1.05rem);
          font-weight: 300;
          line-height: 1.85;
          color: rgba(255,255,255,0.55);
          max-width: 520px;
          margin: 0 auto 2.75rem;
          opacity: 0;
          animation: fadeUp 0.8s ease 0.8s forwards;
          letter-spacing: 0.02em;
        }

        /* CTA group */
        .hero-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          justify-content: center;
          opacity: 0;
          animation: fadeUp 0.8s ease 1s forwards;
        }

        /* Primary CTA */
        .btn-hero-primary {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          font-family: 'Jost', sans-serif;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          text-decoration: none;
          color: #0D0D0D;
          background: #C9A84C;
          padding: 1rem 2.2rem;
          border: 1px solid #C9A84C;
          overflow: hidden;
          transition: color 0.35s ease, box-shadow 0.35s ease;
        }

        .btn-hero-primary::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #E8C96A;
          transform: translateX(-101%);
          transition: transform 0.4s cubic-bezier(0.77,0,0.175,1);
          z-index: 0;
        }

        .btn-hero-primary:hover {
          box-shadow: 0 0 32px rgba(201,168,76,0.4);
        }

        .btn-hero-primary:hover::before { transform: translateX(0); }
        .btn-hero-primary span { position: relative; z-index: 1; }

        /* Arrow icon */
        .btn-arrow {
          position: relative;
          z-index: 1;
          display: inline-block;
          width: 14px;
          height: 1px;
          background: currentColor;
          transition: width 0.3s ease;
          flex-shrink: 0;
        }

        .btn-arrow::after {
          content: '';
          position: absolute;
          right: 0; top: -3px;
          width: 7px; height: 7px;
          border-top: 1px solid currentColor;
          border-right: 1px solid currentColor;
          transform: rotate(45deg);
        }

        .btn-hero-primary:hover .btn-arrow { width: 20px; }

        /* Secondary CTA */
        .btn-hero-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          font-family: 'Jost', sans-serif;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          text-decoration: none;
          color: rgba(255,255,255,0.7);
          padding: 1rem 2.2rem;
          border: 1px solid rgba(255,255,255,0.15);
          background: transparent;
          transition: color 0.3s ease, border-color 0.3s ease, background 0.3s ease;
        }

        .btn-hero-secondary:hover {
          color: #C9A84C;
          border-color: rgba(201,168,76,0.5);
          background: rgba(201,168,76,0.06);
        }

        /* Scroll indicator */
        .hero-scroll {
          position: absolute;
          bottom: 2.5rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
          z-index: 2;
          opacity: 0;
          animation: fadeUp 0.7s ease 1.4s forwards;
          text-decoration: none;
        }

        .hero-scroll-label {
          font-size: 0.58rem;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
        }

        .hero-scroll-line {
          width: 1px;
          height: 52px;
          background: linear-gradient(to bottom, rgba(201,168,76,0.6), transparent);
          animation: scrollPulse 2.2s ease-in-out 2s infinite;
        }

        /* Responsive */
        @media (max-width: 640px) {
          .hero-content { padding: 8rem 1.25rem 5rem; }
          .btn-hero-primary,
          .btn-hero-secondary { width: 100%; justify-content: center; padding: 0.95rem 1.5rem; }
          .hero-ctas { flex-direction: column; align-items: stretch; max-width: 280px; margin-inline: auto; }
        }
      `}</style>

      <section id="home" className="hero-section">
        <div className="hero-bg-img" />
        <div className="hero-overlay" />

        <div className="hero-content">
          {/* Eyebrow */}
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-line" />
            Est. 2009 &nbsp;·&nbsp; Michelin Starred
            <span className="hero-eyebrow-line" />
          </p>

          {/* Headline */}
          <h1 className="hero-headline">
            Experience Fine Dining
            <em>Like Never Before</em>
          </h1>

          {/* Ornament */}
          <div className="hero-divider">
            <span className="hero-divider-line" />
            <span className="hero-divider-diamond" />
            <span className="hero-divider-line" />
          </div>

          {/* Body */}
          <p className="hero-body">
            A sanctuary of culinary excellence where every dish tells a story of
            craftsmanship, passion, and the finest seasonal ingredients.
          </p>

          {/* CTAs */}
          <div className="hero-ctas">
            <a href="#reservation" className="btn-hero-primary">
              <span>Reserve a Table</span>
              <span className="btn-arrow" />
            </a>
            <a href="#menu" className="btn-hero-secondary">
              View Our Menu
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <a href="#about" className="hero-scroll" aria-label="Scroll down">
          <span className="hero-scroll-label">Scroll</span>
          <span className="hero-scroll-line" />
        </a>
      </section>
    </>
  );
}
