import Link from "next/link";

export default function Footer() {
  const quickLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#menu", label: "Menu" },
    { href: "#gallery", label: "Gallery" },
    { href: "#reservation", label: "Reservation" },
    { href: "#contact", label: "Contact" },
  ];

  const socials = [
    {
      label: "Instagram",
      href: "#",
      path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
    },
    {
      label: "Facebook",
      href: "#",
      path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
    },
    {
      label: "Twitter/X",
      href: "#",
      path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    },
    {
      label: "TikTok",
      href: "#",
      path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
    },
  ];

  const awards = ["3 Michelin ★", "World's 50 Best", "James Beard"];

  return (
    <>
      <style>{`
        .footer-root {
          background: #080808;
          border-top: 1px solid rgba(255,255,255,0.05);
          font-family: 'Jost', sans-serif;
        }

        /* ── Main grid ── */
        .footer-main {
          max-width: 1280px;
          margin-inline: auto;
          padding: clamp(3.5rem, 7vw, 5.5rem) clamp(1.25rem, 5vw, 3rem) 0;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: clamp(2.5rem, 5vw, 4rem);
        }

        @media (max-width: 860px) {
          .footer-main { grid-template-columns: 1fr 1fr; }
          .footer-brand { grid-column: 1 / -1; }
        }

        @media (max-width: 540px) {
          .footer-main { grid-template-columns: 1fr; }
          .footer-brand { grid-column: auto; }
        }

        /* ── Brand column ── */
        .footer-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2rem;
          font-weight: 700;
          letter-spacing: 0.35em;
          color: #C9A84C;
          text-decoration: none;
          text-transform: uppercase;
          display: inline-block;
          margin-bottom: 0.6rem;
        }

        .footer-logo span { color: rgba(255,255,255,0.85); }

        .footer-tagline {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-size: 0.95rem;
          color: rgba(255,255,255,0.3);
          margin-bottom: 1rem;
        }

        .footer-brand-desc {
          font-size: 0.8rem;
          font-weight: 300;
          line-height: 1.8;
          color: rgba(255,255,255,0.28);
          max-width: 320px;
          margin-bottom: 1.75rem;
        }

        /* Social icons */
        .footer-socials {
          display: flex;
          gap: 0.6rem;
          flex-wrap: wrap;
        }

        .footer-social-btn {
          width: 36px; height: 36px;
          border: 1px solid rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.25s ease, background 0.25s ease;
          text-decoration: none;
        }

        .footer-social-btn:hover {
          border-color: rgba(201,168,76,0.5);
          background: rgba(201,168,76,0.07);
        }

        .footer-social-btn svg {
          width: 14px; height: 14px;
          fill: rgba(255,255,255,0.4);
          transition: fill 0.25s ease;
        }

        .footer-social-btn:hover svg { fill: #C9A84C; }

        /* ── Column heading ── */
        .footer-col-heading {
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #C9A84C;
          margin-bottom: 1.25rem;
        }

        /* ── Quick links ── */
        .footer-links {
          list-style: none;
          margin: 0; padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .footer-links a {
          font-size: 0.8rem;
          font-weight: 300;
          color: rgba(255,255,255,0.38);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          transition: color 0.2s ease;
        }

        .footer-links a::before {
          content: '';
          display: block;
          width: 12px; height: 1px;
          background: rgba(201,168,76,0.4);
          transition: width 0.25s ease, background 0.25s ease;
          flex-shrink: 0;
        }

        .footer-links a:hover { color: rgba(255,255,255,0.75); }
        .footer-links a:hover::before { width: 18px; background: #C9A84C; }

        /* ── Awards ── */
        .footer-awards {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .footer-award {
          display: inline-block;
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          color: rgba(201,168,76,0.65);
          border: 1px solid rgba(201,168,76,0.18);
          padding: 0.4rem 0.85rem;
          background: rgba(201,168,76,0.04);
          transition: border-color 0.25s ease, color 0.25s ease;
        }

        .footer-award:hover {
          border-color: rgba(201,168,76,0.4);
          color: #C9A84C;
        }

        /* ── Divider ── */
        .footer-divider {
          max-width: 1280px;
          margin-inline: auto;
          padding-inline: clamp(1.25rem, 5vw, 3rem);
          margin-top: clamp(3rem, 5vw, 4rem);
        }

        .footer-divider-line {
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(201,168,76,0.15), transparent);
        }

        /* ── Bottom bar ── */
        .footer-bottom {
          max-width: 1280px;
          margin-inline: auto;
          padding: 1.75rem clamp(1.25rem, 5vw, 3rem) clamp(1.75rem, 4vw, 2.5rem);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .footer-copy {
          font-size: 0.7rem;
          color: rgba(255,255,255,0.2);
          letter-spacing: 0.04em;
        }

        .footer-legal {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .footer-legal a {
          font-size: 0.68rem;
          color: rgba(255,255,255,0.2);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-legal a:hover { color: #C9A84C; }

        /* ── Developer credit ── */
        .footer-dev {
          max-width: 1280px;
          margin-inline: auto;
          padding: 0 clamp(1.25rem, 5vw, 3rem) 1.5rem;
          display: flex;
          justify-content: center;
        }

        .footer-dev-link {
          font-size: 0.62rem;
          letter-spacing: 0.12em;
          color: rgba(255,255,255,0.15);
          text-decoration: none;
          transition: color 0.25s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }

        .footer-dev-link::before {
          content: '⌘';
          font-size: 0.55rem;
          opacity: 0.5;
        }

        .footer-dev-link:hover { color: rgba(201,168,76,0.6); }
      `}</style>

      <footer className="footer-root">
        {/* Main columns */}
        <div className="footer-main">
          {/* Brand */}
          <div className="footer-brand">
            <Link href="#home" className="footer-logo">
              Au<span>rum</span>
            </Link>
            <p className="footer-tagline">Where every meal is a masterpiece.</p>
            <p className="footer-brand-desc">
              A Michelin-starred sanctuary of culinary excellence in the heart
              of Paris, dedicated to crafting unforgettable dining experiences.
            </p>
            <div className="footer-socials">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="footer-social-btn"
                  aria-label={s.label}
                >
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="footer-col-heading">Quick Links</p>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Awards */}
          <div>
            <p className="footer-col-heading">Recognition</p>
            <div className="footer-awards">
              {awards.map((a, i) => (
                <span key={i} className="footer-award">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider">
          <div className="footer-divider-line" />
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p className="footer-copy">
            © 2025 Aurum Fine Dining. All rights reserved.
          </p>
          <div className="footer-legal">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
            <Link href="#">Accessibility</Link>
          </div>
        </div>

        {/* Developer credit */}
        <div className="footer-dev">
          <a
            href="https://lanka-web-solutions.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-tagline text-white"
          >
            Designed &amp; Developed by Lanka Web Solutions
          </a>
        </div>
      </footer>
    </>
  );
}
