"use client";
import { useState } from "react";

export default function Menu() {
  const [activeTab, setActiveTab] = useState("starters");

  const tabs = [
    { id: "starters", label: "Starters" },
    { id: "mains", label: "Main Course" },
    { id: "desserts", label: "Desserts" },
    { id: "drinks", label: "Drinks" },
  ];

  const menuItems = {
    starters: [
      {
        name: "Caviar Blinis",
        price: "$48",
        desc: "Beluga caviar on warm buckwheat blinis with crème fraîche and chive oil.",
      },
      {
        name: "Foie Gras Torchon",
        price: "$38",
        desc: "House-cured duck foie gras with Sauternes gelée, toasted brioche, and port reduction.",
      },
      {
        name: "Lobster Bisque",
        price: "$28",
        desc: "Velvet bisque of Maine lobster, cognac-flamed and finished with tarragon cream.",
      },
      {
        name: "Tuna Tataki",
        price: "$32",
        desc: "Seared bluefin tuna, yuzu ponzu, micro shiso, toasted sesame and wasabi emulsion.",
      },
      {
        name: "Burrata Royale",
        price: "$24",
        desc: "Hand-pulled burrata, heirloom tomatoes, aged balsamic, basil oil, and sea salt.",
      },
      {
        name: "Oysters Rockefeller",
        price: "$36",
        desc: "Half-dozen freshly shucked oysters baked with spinach, Pernod, and Gruyère crust.",
      },
      {
        name: "Scallop Ceviche",
        price: "$29",
        desc: "Diver scallops, tiger's milk, ají amarillo, cucumber, and crispy cancha corn.",
      },
      {
        name: "Truffle Arancini",
        price: "$22",
        desc: "Crispy saffron risotto balls filled with black truffle and smoked scamorza, aioli.",
      },
      {
        name: "Hamachi Carpaccio",
        price: "$34",
        desc: "Yellowtail amberjack, blood orange, jalapeño, micro herbs, and ponzu vinaigrette.",
      },
    ],
    mains: [
      {
        name: "Wagyu Tenderloin",
        price: "$185",
        desc: "A5 Wagyu, truffle butter, pommes dauphine, and black truffle sauce. Our signature.",
      },
      {
        name: "Dover Sole Meunière",
        price: "$95",
        desc: "Whole Dover sole, brown butter, capers, lemon, and parsley with pommes vapeur.",
      },
      {
        name: "Duck à l'Orange",
        price: "$72",
        desc: "Slow-roasted Moulard duck breast, Grand Marnier glaze, dauphinoise potatoes.",
      },
      {
        name: "Rack of Lamb",
        price: "$88",
        desc: "Herb-crusted Colorado lamb, ratatouille provençale, rosemary jus, and mint oil.",
      },
      {
        name: "Saffron Risotto",
        price: "$54",
        desc: "Carnaroli risotto, Milanese saffron, aged Parmigiano-Reggiano, gremolata.",
      },
      {
        name: "Sea Bass en Papillote",
        price: "$78",
        desc: "Chilean sea bass, fennel, cherry tomatoes, olives, and citrus beurre blanc.",
      },
      {
        name: "Venison Loin",
        price: "$96",
        desc: "Scottish red deer, celeriac purée, pickled blackberries, juniper jus, watercress.",
      },
      {
        name: "Bouillabaisse Royale",
        price: "$82",
        desc: "Provençal seafood stew, saffron broth, rouille-topped croutons, fennel frond.",
      },
      {
        name: "Mushroom Wellington",
        price: "$62",
        desc: "King oyster and porcini duxelles in golden puff pastry, truffle cream, spinach.",
      },
    ],
    desserts: [
      {
        name: "Soufflé au Chocolat",
        price: "$22",
        desc: "Valrhona dark chocolate soufflé, Bourbon vanilla ice cream, salted caramel.",
      },
      {
        name: "Tarte Tatin",
        price: "$18",
        desc: "Caramelized Honeycrisp apple tarte Tatin, crème fraîche, calvados sauce.",
      },
      {
        name: "Crème Brûlée",
        price: "$16",
        desc: "Classic Tahitian vanilla bean custard, amber sugar crust, seasonal berry coulis.",
      },
      {
        name: "Mille-Feuille",
        price: "$20",
        desc: "Laminated puff pastry, Chantilly cream, pastry cream, raspberry and rose compote.",
      },
      {
        name: "Île Flottante",
        price: "$17",
        desc: "Poached meringue on crème anglaise, praline, and spun caramel.",
      },
      {
        name: "Cheese Chariot",
        price: "$38",
        desc: "Selection of three artisanal cheeses, house-made preserves, honeycomb, and walnuts.",
      },
      {
        name: "Paris-Brest",
        price: "$19",
        desc: "Choux pastry ring filled with praline mousseline, roasted hazelnuts, gold dust.",
      },
      {
        name: "Lemon Verbena Panna Cotta",
        price: "$15",
        desc: "Silky panna cotta infused with fresh verbena, passion fruit coulis, tuile.",
      },
      {
        name: "Baba au Rhum",
        price: "$21",
        desc: "Yeasted sponge soaked in aged Jamaican rum syrup, Chantilly, seasonal compote.",
      },
    ],
    drinks: [
      {
        name: "Golden Hour",
        price: "$24",
        desc: "Aged rum, honey-turmeric syrup, fresh ginger, citrus, and edible gold leaf.",
      },
      {
        name: "Dom Pérignon '15",
        price: "$38",
        desc: "A glass of Dom Pérignon Vintage 2015 Champagne — fine bubbles, toasty brioche.",
      },
      {
        name: "Aurum Negroni",
        price: "$20",
        desc: "House-infused saffron gin, Campari, Carpano Antica, orange bitters, smoked peel.",
      },
      {
        name: "Non-Alcoholic Ritual",
        price: "$14",
        desc: "House-brewed kombucha, fresh herbs, pomegranate, elderflower, sparkling water.",
      },
      {
        name: "Burgundy Pinot Noir",
        price: "$32",
        desc: "Domaine de la Romanée-Conti, Côte de Nuits — cherry, earth, and silk tannins.",
      },
      {
        name: "Espresso Martini",
        price: "$18",
        desc: "Cold brew espresso, Kahlúa, vodka, Frangelico, coffee foam, dark chocolate.",
      },
      {
        name: "Smoked Old Fashioned",
        price: "$22",
        desc: "Bourbon, demerara, Angostura, cherry wood smoke, expressed orange peel.",
      },
      {
        name: "White Burgundy",
        price: "$28",
        desc: "Puligny-Montrachet Premier Cru — mineral, stone fruit, hazelnut, long finish.",
      },
      {
        name: "Jasmine Sparkler",
        price: "$16",
        desc: "Jasmine-infused vodka, lychee, yuzu, prosecco, edible flower garnish.",
      },
    ],
  };

  return (
    <>
      <style>{`
        .menu-section {
          padding: clamp(5rem, 10vw, 8rem) 0;
          background: #111111;
          position: relative;
          overflow: hidden;
        }

        /* Faint background pattern */
        .menu-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        .menu-container {
          max-width: 1280px;
          margin-inline: auto;
          padding-inline: clamp(1.25rem, 5vw, 3rem);
          position: relative;
        }

        /* ── Header ── */
        .menu-header {
          text-align: center;
          margin-bottom: clamp(2.5rem, 5vw, 4rem);
        }

        .menu-eyebrow {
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

        .menu-eyebrow-line {
          display: block;
          width: 28px; height: 1px;
          background: rgba(201,168,76,0.5);
        }

        .menu-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.4rem, 5vw, 3.8rem);
          font-weight: 400;
          color: rgba(255,255,255,0.95);
          line-height: 1.1;
          margin-bottom: 1rem;
        }

        .menu-subtitle {
          font-family: 'Jost', sans-serif;
          font-size: 0.88rem;
          font-weight: 300;
          color: rgba(255,255,255,0.4);
          max-width: 400px;
          margin-inline: auto;
          line-height: 1.8;
        }

        /* Center divider */
        .menu-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin: 1.1rem auto 1.5rem;
        }

        .menu-divider-line {
          width: 50px; height: 1px;
          background: linear-gradient(to right, transparent, rgba(201,168,76,0.45));
        }

        .menu-divider-line:last-child {
          background: linear-gradient(to left, transparent, rgba(201,168,76,0.45));
        }

        .menu-divider-diamond {
          width: 5px; height: 5px;
          border: 1px solid rgba(201,168,76,0.7);
          transform: rotate(45deg);
        }

        /* ── Tabs ── */
        .menu-tabs {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: clamp(2rem, 4vw, 3rem);
        }

        .menu-tab {
          font-family: 'Jost', sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          padding: 0.65rem 1.6rem;
          border: 1px solid rgba(201,168,76,0.2);
          background: transparent;
          color: rgba(255,255,255,0.4);
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: color 0.3s ease, border-color 0.3s ease;
        }

        .menu-tab::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #C9A84C;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s cubic-bezier(0.77,0,0.175,1);
          z-index: 0;
        }

        .menu-tab span { position: relative; z-index: 1; }

        .menu-tab:hover {
          color: rgba(255,255,255,0.8);
          border-color: rgba(201,168,76,0.5);
        }

        .menu-tab.active {
          color: #0D0D0D;
          border-color: #C9A84C;
        }

        .menu-tab.active::before { transform: scaleX(1); }

        /* ── Grid ── */
        .menu-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }

        @media (max-width: 1024px) {
          .menu-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 600px) {
          .menu-grid { grid-template-columns: 1fr; }
        }

        /* ── Menu card ── */
        .menu-card {
          background: #161616;
          border: 1px solid rgba(255,255,255,0.05);
          padding: 1.6rem 1.75rem;
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s ease, transform 0.35s ease, box-shadow 0.35s ease;
          display: flex;
          flex-direction: column;
        }

        /* Left accent bar — hidden by default */
        .menu-card::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, transparent, #C9A84C, transparent);
          transform: scaleY(0);
          transition: transform 0.4s ease;
        }

        .menu-card:hover {
          border-color: rgba(201,168,76,0.25);
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.5);
        }

        .menu-card:hover::before { transform: scaleY(1); }

        .menu-card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 0.65rem;
        }

        .menu-card-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.2rem;
          font-weight: 600;
          color: rgba(255,255,255,0.92);
          line-height: 1.2;
          flex: 1;
        }

        .menu-card-price {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          font-weight: 600;
          color: #C9A84C;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .menu-card-desc {
          font-family: 'Jost', sans-serif;
          font-size: 0.78rem;
          font-weight: 300;
          color: rgba(255,255,255,0.38);
          line-height: 1.75;
          flex: 1;
        }

        /* Bottom gradient line */
        .menu-card-line {
          margin-top: 1.2rem;
          height: 1px;
          background: linear-gradient(to right, rgba(201,168,76,0.3), transparent);
          transition: background 0.3s ease;
        }

        .menu-card:hover .menu-card-line {
          background: linear-gradient(to right, rgba(201,168,76,0.6), transparent);
        }

        /* Reveal */
        .reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s cubic-bezier(0.4,0,0.2,1),
                      transform 0.7s cubic-bezier(0.4,0,0.2,1);
        }
        .reveal.visible { opacity: 1; transform: translateY(0); }

        /* Card entrance animation on tab change */
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .menu-card-anim {
          animation: cardIn 0.4s ease both;
        }
      `}</style>

      <section id="menu" className="menu-section">
        <div className="menu-container">
          {/* Header */}
          <div className="menu-header reveal">
            <p className="menu-eyebrow">
              <span className="menu-eyebrow-line" />
              Culinary Creations
              <span className="menu-eyebrow-line" />
            </p>
            <h2 className="menu-title">Our Menu</h2>
            <div className="menu-divider">
              <span className="menu-divider-line" />
              <span className="menu-divider-diamond" />
              <span className="menu-divider-line" />
            </div>
            <p className="menu-subtitle">
              Crafted with seasonal ingredients and inspired by global culinary
              traditions.
            </p>
          </div>

          {/* Tabs */}
          <div className="menu-tabs reveal" style={{ transitionDelay: "0.1s" }}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`menu-tab ${activeTab === tab.id ? "active" : ""}`}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="menu-grid">
            {menuItems[activeTab].map((item, i) => (
              <div
                key={`${activeTab}-${i}`}
                className="menu-card menu-card-anim"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <div className="menu-card-top">
                  <span className="menu-card-name">{item.name}</span>
                  <span className="menu-card-price">{item.price}</span>
                </div>
                <p className="menu-card-desc">{item.desc}</p>
                <div className="menu-card-line" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
