"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar({ scrolled }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#menu", label: "Menu" },
    { href: "#gallery", label: "Gallery" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Jost:wght@300;400;500;600&display=swap');

        :root {
          --gold:       #C9A84C;
          --gold-light: #E8C96A;
          --gold-dark:  #A07830;
          --gold-dim:   rgba(201,168,76,0.12);
          --gold-glow:  rgba(201,168,76,0.3);
          --charcoal:   #0D0D0D;
          --surface:    #141414;
          --border:     rgba(201,168,76,0.2);
          --text-muted: rgba(255,255,255,0.45);
        }

        .nav-root { font-family: 'Jost', sans-serif; }

        /* 3-column grid: logo | links | cta */
        .nav-bar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 50;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          padding: 0 2.5rem;
          height: 76px;
          transition: background 0.45s ease, backdrop-filter 0.45s ease,
                      border-color 0.45s ease, height 0.45s ease;
          border-bottom: 1px solid transparent;
                  background: rgba(13,13,13,0.97);
        }

        .nav-bar.scrolled {
          background: rgba(13,13,13,0.97);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-color: var(--border);
          height: 66px;
        }

        /* Logo */
        .nav-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.6rem;
          font-weight: 700;
          letter-spacing: 0.35em;
          color: var(--gold);
          text-decoration: none;
          text-transform: uppercase;
          z-index: 1;
          justify-self: start;
        }
        .nav-logo span { color: rgba(255,255,255,0.88); }

        /* Centered links */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 2rem;
          list-style: none;
          margin: 0; padding: 0;
        }

        .nav-links a {
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--text-muted);
          text-decoration: none;
          position: relative;
          transition: color 0.25s ease;
          padding-bottom: 3px;
          white-space: nowrap;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: 0; left: 50%;
          transform: translateX(-50%);
          width: 0; height: 1px;
          background: var(--gold);
          transition: width 0.3s ease;
        }

        .nav-links a:hover,
        .nav-links a.active { color: rgba(255,255,255,0.95); }
        .nav-links a:hover::after,
        .nav-links a.active::after { width: 100%; }

        /* Right column */
        .nav-right {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 1rem;
        }

        /* Reserve button — premium shimmer fill */
        .btn-reserve {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          font-family: 'Jost', sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          text-decoration: none;
          color: var(--gold);
          padding: 0.7rem 1.6rem;
          border: 1px solid rgba(201,168,76,0.45);
          background: var(--gold-dim);
          overflow: hidden;
          transition: color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
          white-space: nowrap;
        }

        .btn-reserve::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--gold);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.38s cubic-bezier(0.77,0,0.175,1);
          z-index: 0;
        }

        .btn-reserve:hover {
          color: var(--charcoal);
          border-color: var(--gold);
          box-shadow: 0 0 28px var(--gold-glow);
        }

        .btn-reserve:hover::before { transform: scaleX(1); }

        .btn-reserve-text,
        .btn-reserve-dot { position: relative; z-index: 1; }

        .btn-reserve-dot {
          width: 4px; height: 4px;
          border-radius: 50%;
          background: currentColor;
          flex-shrink: 0;
          transition: transform 0.3s ease;
        }

        .btn-reserve:hover .btn-reserve-dot { transform: scale(1.6); }

        /* Hamburger */
        .nav-hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 36px; height: 36px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          z-index: 60;
        }

        .nav-hamburger .bar {
          display: block;
          width: 100%;
          height: 1.5px;
          background: var(--gold);
          transition: transform 0.35s ease, opacity 0.35s ease;
          transform-origin: center;
        }

        .nav-hamburger.open .bar:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
        .nav-hamburger.open .bar:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .nav-hamburger.open .bar:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

        /* Mobile overlay */
        .nav-mobile {
          position: fixed;
          inset: 0;
          z-index: 45;
          background: var(--charcoal);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          transform: translateX(100%);
          transition: transform 0.5s cubic-bezier(0.77,0,0.175,1);
          pointer-events: none;
        }

        .nav-mobile.open {
          transform: translateX(0);
          pointer-events: all;
        }

        .nav-mobile::before {
          content: '';
          position: absolute;
          left: 2rem; top: 0; bottom: 0;
          width: 1px;
          background: linear-gradient(to bottom, transparent, var(--border) 20%, var(--border) 80%, transparent);
        }

        .mobile-link-wrap {
          overflow: hidden;
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .mobile-link {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 7vw, 3.2rem);
          font-weight: 600;
          color: rgba(255,255,255,0.75);
          text-decoration: none;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 0.55rem 2rem;
          display: block;
          transform: translateY(100%);
          transition: transform 0.55s cubic-bezier(0.77,0,0.175,1), color 0.2s ease;
        }

        .nav-mobile.open .mobile-link { transform: translateY(0); }

        .nav-mobile.open .mobile-link-wrap:nth-child(1) .mobile-link { transition-delay: 0.05s; }
        .nav-mobile.open .mobile-link-wrap:nth-child(2) .mobile-link { transition-delay: 0.10s; }
        .nav-mobile.open .mobile-link-wrap:nth-child(3) .mobile-link { transition-delay: 0.15s; }
        .nav-mobile.open .mobile-link-wrap:nth-child(4) .mobile-link { transition-delay: 0.20s; }
        .nav-mobile.open .mobile-link-wrap:nth-child(5) .mobile-link { transition-delay: 0.25s; }
        .nav-mobile.open .mobile-link-wrap:nth-child(6) .mobile-link { transition-delay: 0.30s; }
        .nav-mobile.open .mobile-link-wrap:nth-child(7) .mobile-link { transition-delay: 0.35s; }

        .mobile-link:hover { color: var(--gold); }

        .mobile-divider {
          width: 40px; height: 1px;
          background: var(--border);
          margin: 0.75rem 0;
          transform: scaleX(0);
          transition: transform 0.4s ease 0.4s;
        }

        .nav-mobile.open .mobile-divider { transform: scaleX(1); }
        .mobile-cta { color: var(--gold) !important; }

        .mobile-footer {
          position: absolute;
          bottom: 2rem;
          font-size: 0.65rem;
          letter-spacing: 0.25em;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .nav-bar { grid-template-columns: 1fr auto; }
          .nav-links { display: none; }
          .nav-hamburger { display: flex; }
          .btn-reserve { display: none; }
        }

        @media (max-width: 768px) {
          .nav-bar { padding: 0 1.5rem; }
        }

        @media (max-width: 480px) {
          .nav-logo { font-size: 1.35rem; }
        }
      `}</style>

      <nav className={`nav-root nav-bar ${scrolled ? "scrolled" : ""}`}>
        {/* Col 1 — Logo */}
        <Link href="#home" className="nav-logo">
          Au<span>rum</span>
        </Link>

        {/* Col 2 — Centered Nav Links */}
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={activeLink === link.href ? "active" : ""}
                onClick={() => setActiveLink(link.href)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Col 3 — CTA + Hamburger */}
        <div className="nav-right">
          <Link href="#reservation" className="btn-reserve">
            <span className="btn-reserve-dot" />
            <span className="btn-reserve-text">Reserve a Table</span>
          </Link>

          <button
            className={`nav-hamburger ${isOpen ? "open" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`nav-mobile ${isOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {navLinks.map((link) => (
          <div className="mobile-link-wrap" key={link.href}>
            <Link
              href={link.href}
              className="mobile-link"
              onClick={() => {
                setIsOpen(false);
                setActiveLink(link.href);
              }}
            >
              {link.label}
            </Link>
          </div>
        ))}

        <div className="mobile-divider" />

        <div className="mobile-link-wrap">
          <Link
            href="#reservation"
            className="mobile-link mobile-cta"
            onClick={() => setIsOpen(false)}
          >
            Reservation
          </Link>
        </div>

        <p className="mobile-footer">Fine Dining · Est. 2018</p>
      </div>
    </>
  );
}
