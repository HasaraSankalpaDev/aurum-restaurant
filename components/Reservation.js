"use client";
import { useState } from "react";

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "",
    date: "",
    time: "",
    notes: "",
  });
  const [formMessage, setFormMessage] = useState({ text: "", type: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, guests, date, time } = formData;

    if (!name || !email || !guests || !date || !time) {
      setFormMessage({
        text: "Please fill in all required fields.",
        type: "error",
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormMessage({
        text: "Please enter a valid email address.",
        type: "error",
      });
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setFormMessage({
        text: "Reservation received. We will confirm within 24 hours. À bientôt!",
        type: "success",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        guests: "",
        date: "",
        time: "",
        notes: "",
      });
      setTimeout(() => setFormMessage({ text: "", type: "" }), 7000);
    }, 1000);
  };

  return (
    <>
      <style>{`
        .res-section {
          padding: clamp(5rem, 10vw, 8rem) 0;
          position: relative;
          overflow: hidden;
          background: #0D0D0D;
        }

        /* Background texture */
        .res-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=60');
          background-size: cover;
          background-position: center;
          opacity: 0.05;
          filter: saturate(0);
          pointer-events: none;
        }

        /* Radial gold glow */
        .res-section::after {
          content: '';
          position: absolute;
          top: 0; left: 50%;
          transform: translateX(-50%);
          width: 800px; height: 400px;
          background: radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.07) 0%, transparent 70%);
          pointer-events: none;
        }

        .res-container {
          max-width: 720px;
          margin-inline: auto;
          padding-inline: clamp(1.25rem, 5vw, 3rem);
          position: relative;
          z-index: 1;
        }

        /* ── Header ── */
        .res-header {
          text-align: center;
          margin-bottom: clamp(2.5rem, 5vw, 3.5rem);
        }

        .res-eyebrow {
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

        .res-eyebrow-line {
          display: block; width: 28px; height: 1px;
          background: rgba(201,168,76,0.5);
        }

        .res-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.4rem, 5vw, 3.8rem);
          font-weight: 400;
          color: rgba(255,255,255,0.95);
          line-height: 1.1;
          margin-bottom: 1rem;
        }

        .res-subtitle {
          font-family: 'Jost', sans-serif;
          font-size: 0.85rem;
          font-weight: 300;
          color: rgba(255,255,255,0.35);
          letter-spacing: 0.04em;
        }

        .res-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin: 1.1rem auto 1.5rem;
        }
        .res-divider-line {
          width: 50px; height: 1px;
          background: linear-gradient(to right, transparent, rgba(201,168,76,0.45));
        }
        .res-divider-line:last-child {
          background: linear-gradient(to left, transparent, rgba(201,168,76,0.45));
        }
        .res-divider-diamond {
          width: 5px; height: 5px;
          border: 1px solid rgba(201,168,76,0.7);
          transform: rotate(45deg);
        }

        /* ── Form card ── */
        .res-card {
          background: rgba(20,20,20,0.9);
          border: 1px solid rgba(201,168,76,0.15);
          padding: clamp(2rem, 5vw, 3rem);
          position: relative;
        }

        /* Corner accents */
        .res-card::before,
        .res-card::after {
          content: '';
          position: absolute;
          width: 20px; height: 20px;
        }

        .res-card::before {
          top: -1px; left: -1px;
          border-top: 1px solid #C9A84C;
          border-left: 1px solid #C9A84C;
        }

        .res-card::after {
          bottom: -1px; right: -1px;
          border-bottom: 1px solid #C9A84C;
          border-right: 1px solid #C9A84C;
        }

        /* ── Grid ── */
        .res-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.1rem;
          margin-bottom: 1.1rem;
        }

        @media (max-width: 560px) {
          .res-grid { grid-template-columns: 1fr; }
        }

        /* ── Field group ── */
        .res-field {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .res-label {
          font-family: 'Jost', sans-serif;
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
        }

        .res-label span { color: #C9A84C; margin-left: 2px; }

        .res-input,
        .res-select,
        .res-textarea {
          width: 100%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.88);
          font-family: 'Jost', sans-serif;
          font-size: 0.85rem;
          font-weight: 300;
          padding: 0.8rem 1rem;
          outline: none;
          appearance: none;
          -webkit-appearance: none;
          transition: border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }

        .res-input::placeholder,
        .res-textarea::placeholder {
          color: rgba(255,255,255,0.2);
          font-size: 0.8rem;
        }

        .res-input:focus,
        .res-select:focus,
        .res-textarea:focus {
          border-color: rgba(201,168,76,0.55);
          background: rgba(201,168,76,0.04);
          box-shadow: 0 0 0 3px rgba(201,168,76,0.07);
        }

        /* Date input color fix */
        .res-input[type="date"] {
          color-scheme: dark;
        }

        /* Select arrow */
        .res-select-wrap {
          position: relative;
        }

        .res-select-wrap::after {
          content: '';
          position: absolute;
          right: 1rem; top: 50%;
          transform: translateY(-50%) rotate(45deg);
          width: 6px; height: 6px;
          border-right: 1px solid rgba(201,168,76,0.6);
          border-bottom: 1px solid rgba(201,168,76,0.6);
          pointer-events: none;
        }

        .res-select option {
          background: #1a1a1a;
          color: rgba(255,255,255,0.88);
        }

        .res-textarea {
          resize: none;
          min-height: 100px;
          line-height: 1.6;
        }

        /* ── Message ── */
        .res-message {
          padding: 0.85rem 1.2rem;
          margin-bottom: 1.25rem;
          font-family: 'Jost', sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.05em;
          text-align: center;
          border: 1px solid;
          animation: msgFadeIn 0.35s ease;
        }

        @keyframes msgFadeIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .res-message.error {
          color: #e07070;
          border-color: rgba(224,112,112,0.3);
          background: rgba(224,112,112,0.05);
        }

        .res-message.success {
          color: #C9A84C;
          border-color: rgba(201,168,76,0.3);
          background: rgba(201,168,76,0.05);
        }

        /* ── Submit button ── */
        .res-submit {
          position: relative;
          width: 100%;
          padding: 1rem;
          font-family: 'Jost', sans-serif;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #0D0D0D;
          background: #C9A84C;
          border: 1px solid #C9A84C;
          cursor: pointer;
          overflow: hidden;
          transition: color 0.35s ease, box-shadow 0.35s ease;
          margin-top: 0.5rem;
        }

        .res-submit::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #E8C96A;
          transform: translateX(-101%);
          transition: transform 0.4s cubic-bezier(0.77,0,0.175,1);
          z-index: 0;
        }

        .res-submit:hover:not(:disabled) {
          box-shadow: 0 0 32px rgba(201,168,76,0.35);
        }

        .res-submit:hover:not(:disabled)::before { transform: translateX(0); }

        .res-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .res-submit-text {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
        }

        /* Loading dots */
        .res-dots {
          display: inline-flex;
          gap: 3px;
        }

        .res-dots span {
          width: 4px; height: 4px;
          border-radius: 50%;
          background: currentColor;
          animation: dotPulse 1.2s ease-in-out infinite;
        }

        .res-dots span:nth-child(2) { animation-delay: 0.2s; }
        .res-dots span:nth-child(3) { animation-delay: 0.4s; }

        @keyframes dotPulse {
          0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
          40% { opacity: 1; transform: scale(1); }
        }

        /* ── Info footer ── */
        .res-info {
          display: flex;
          justify-content: center;
          gap: 2rem;
          margin-top: 2rem;
          flex-wrap: wrap;
        }

        .res-info-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.3rem;
          text-align: center;
        }

        .res-info-label {
          font-family: 'Jost', sans-serif;
          font-size: 0.58rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.25);
        }

        .res-info-value {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1rem;
          color: rgba(255,255,255,0.6);
        }

        .res-info-dot {
          width: 3px; height: 3px;
          border-radius: 50%;
          background: rgba(201,168,76,0.4);
          align-self: center;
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

      <section id="reservation" className="res-section">
        <div className="res-container">
          {/* Header */}
          <div className="res-header reveal">
            <p className="res-eyebrow">
              <span className="res-eyebrow-line" />
              Secure Your Seat
              <span className="res-eyebrow-line" />
            </p>
            <h2 className="res-title">Reserve a Table</h2>
            <div className="res-divider">
              <span className="res-divider-line" />
              <span className="res-divider-diamond" />
              <span className="res-divider-line" />
            </div>
            <p className="res-subtitle">
              For parties over 8 or private dining, please call us directly.
            </p>
          </div>

          {/* Form card */}
          <div className="res-card reveal" style={{ transitionDelay: "0.15s" }}>
            <form onSubmit={handleSubmit} noValidate>
              <div className="res-grid">
                {/* Name */}
                <div className="res-field">
                  <label className="res-label" htmlFor="name">
                    Full Name <span>*</span>
                  </label>
                  <input
                    className="res-input"
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    autoComplete="name"
                  />
                </div>

                {/* Email */}
                <div className="res-field">
                  <label className="res-label" htmlFor="email">
                    Email <span>*</span>
                  </label>
                  <input
                    className="res-input"
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    autoComplete="email"
                  />
                </div>

                {/* Phone */}
                <div className="res-field">
                  <label className="res-label" htmlFor="phone">
                    Phone
                  </label>
                  <input
                    className="res-input"
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    autoComplete="tel"
                  />
                </div>

                {/* Guests */}
                <div className="res-field">
                  <label className="res-label" htmlFor="guests">
                    Guests <span>*</span>
                  </label>
                  <div className="res-select-wrap">
                    <select
                      className="res-select"
                      id="guests"
                      value={formData.guests}
                      onChange={handleChange}
                    >
                      <option value="">Select guests</option>
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                      <option>5 Guests</option>
                      <option>6–8 Guests</option>
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div className="res-field">
                  <label className="res-label" htmlFor="date">
                    Date <span>*</span>
                  </label>
                  <input
                    className="res-input"
                    type="date"
                    id="date"
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>

                {/* Time */}
                <div className="res-field">
                  <label className="res-label" htmlFor="time">
                    Time <span>*</span>
                  </label>
                  <div className="res-select-wrap">
                    <select
                      className="res-select"
                      id="time"
                      value={formData.time}
                      onChange={handleChange}
                    >
                      <option value="">Select time</option>
                      <option>6:00 PM</option>
                      <option>6:30 PM</option>
                      <option>7:00 PM</option>
                      <option>7:30 PM</option>
                      <option>8:00 PM</option>
                      <option>8:30 PM</option>
                      <option>9:00 PM</option>
                      <option>9:30 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div className="res-field" style={{ marginBottom: "1.25rem" }}>
                <label className="res-label" htmlFor="notes">
                  Special Requests
                </label>
                <textarea
                  className="res-textarea"
                  id="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Dietary requirements, occasions, preferences..."
                />
              </div>

              {/* Message */}
              {formMessage.text && (
                <div className={`res-message ${formMessage.type}`}>
                  {formMessage.text}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="res-submit"
                disabled={submitting}
              >
                <span className="res-submit-text">
                  {submitting ? (
                    <>
                      Processing
                      <span className="res-dots">
                        <span />
                        <span />
                        <span />
                      </span>
                    </>
                  ) : (
                    "Confirm Reservation"
                  )}
                </span>
              </button>
            </form>
          </div>

          {/* Info strip */}
          <div className="res-info reveal" style={{ transitionDelay: "0.25s" }}>
            <div className="res-info-item">
              <span className="res-info-label">Hours</span>
              <span className="res-info-value">Tue – Sun, 6 – 10 PM</span>
            </div>
            <span className="res-info-dot" />
            <div className="res-info-item">
              <span className="res-info-label">Phone</span>
              <span className="res-info-value">+1 (212) 555-0192</span>
            </div>
            <span className="res-info-dot" />
            <div className="res-info-item">
              <span className="res-info-label">Dress Code</span>
              <span className="res-info-value">Smart Elegance</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
