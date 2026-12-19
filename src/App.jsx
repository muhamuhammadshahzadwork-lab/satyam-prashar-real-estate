
import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  MoveUpRight,
  Plus,
  Minus,
  MapPin
} from "lucide-react";

const properties = [
  {
    number: "01",
    category: "RESIDENTIAL",
    title: "A place to",
    italic: "belong.",
    location: "London, Ontario",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400",
    description: "Thoughtful spaces. A new chapter."
  },
  {
    number: "02",
    category: "COMMERCIAL",
    title: "Room to",
    italic: "become.",
    location: "Southwestern Ontario",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400",
    description: "Spaces for ideas and ambition."
  },
  {
    number: "03",
    category: "LAND & ACREAGE",
    title: "Space to",
    italic: "breathe.",
    location: "Ontario Countryside",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1400",
    description: "A different perspective on possibility."
  }
];

const principles = [
  {
    number: "01",
    title: "Listen first.",
    description:
      "Every decision begins with understanding what matters to you. Your priorities shape the direction."
  },
  {
    number: "02",
    title: "Look closer.",
    description:
      "The right opportunity is about more than appearances. Context, detail and perspective matter."
  },
  {
    number: "03",
    title: "Move with clarity.",
    description:
      "A considered process helps you understand the choices ahead and move forward with confidence."
  }
];

const faqs = [
  {
    question: "I'm thinking about buying. Where do I start?",
    answer:
      "Start with a conversation about your priorities, preferred locations and timeline. The next steps can then be shaped around your situation."
  },
  {
    question: "Can I discuss selling my property?",
    answer:
      "Yes. A conversation about your property, objectives and expectations is a useful starting point before deciding on a strategy."
  },
  {
    question: "Do you work with commercial and land opportunities?",
    answer:
      "This concept presents residential, commercial and land as areas of interest. Specific services and availability should be confirmed directly."
  }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="site-shell">

      {/* NAVIGATION */}

      <header className="navigation">
        <a className="wordmark" href="#" onClick={closeMenu}>
          SATYAM<span> PRASHAR</span>
          <small>REAL ESTATE</small>
        </a>

        <nav className={`navigation-links ${menuOpen ? "is-open" : ""}`}>
          <a href="#perspective" onClick={closeMenu}>Perspective</a>
          <a href="#properties" onClick={closeMenu}>Explore</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" className="navigation-contact" onClick={closeMenu}>
            Start a conversation <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO */}

      <section className="hero-editorial">
        <div className="hero-photo" />

        <div className="hero-topline">
          <span>INDEPENDENT PERSPECTIVE</span>
          <span>LONDON · ONTARIO · CANADA</span>
        </div>

        <div className="hero-main">
          <p className="hero-kicker">
            REAL ESTATE, CONSIDERED.
          </p>

          <h1>
            Find your
            <br />
            own <i>way</i>
            <br />
            forward.
          </h1>

          <div className="hero-description">
            <span className="small-line" />
            <p>
              A more thoughtful approach to finding
              a place, an opportunity, or a new beginning.
            </p>

            <a href="#properties" className="round-link" aria-label="Explore properties">
              <ArrowUpRight size={22} />
            </a>
          </div>
        </div>

        <div className="hero-bottomline">
          <span>RESIDENTIAL / COMMERCIAL / LAND</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="statement-section" id="perspective">
        <div className="statement-label">
          <span>01 — THE PERSPECTIVE</span>
          <span>A DIFFERENT WAY OF LOOKING</span>
        </div>

        <div className="statement-content">
          <p className="section-overline">BEYOND THE TRANSACTION</p>

          <h2>
            Property is
            <br />
            personal. The
            <br />
            process should
            <br />
            <i>be too.</i>
          </h2>

          <div className="statement-bottom">
            <span className="vertical-marker">A MORE HUMAN APPROACH</span>

            <p>
              A home is never just a set of rooms.
              A business space is never just an address.
              Every move carries a reason, a possibility
              and a future worth thinking about.
            </p>
          </div>
        </div>
      </section>

      {/* PROPERTY COLLECTION */}

      <section className="collection-section" id="properties">
        <div className="collection-header">
          <div>
            <p className="section-overline">02 — AREAS OF INTEREST</p>
            <h2>
              Different spaces.
              <br />
              <i>Different possibilities.</i>
            </h2>
          </div>

          <p className="collection-intro">
            Explore the kinds of opportunities
            that could shape your next chapter.
          </p>
        </div>

        <div className="collection-list">
          {properties.map((property) => (
            <article className="collection-card" key={property.number}>
              <div className="collection-meta">
                <span>{property.number}</span>
                <span>{property.category}</span>
              </div>

              <div className="collection-image-wrap">
                <img
                  src={property.image}
                  alt={`${property.category} illustrative photography`}
                  loading="lazy"
                />

                <span className="collection-image-index">
                  N° {property.number}
                </span>
              </div>

              <div className="collection-info">
                <div>
                  <h3>
                    {property.title}
                    <br />
                    <i>{property.italic}</i>
                  </h3>

                  <p className="collection-location">
                    <MapPin size={13} />
                    {property.location}
                  </p>
                </div>

                <div className="collection-description">
                  <p>{property.description}</p>
                  <span><ArrowUpRight size={19} /></span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="demo-disclaimer">
          CONCEPT PRESENTATION · IMAGES ARE ILLUSTRATIVE, NOT ACTIVE PROPERTY LISTINGS.
        </p>
      </section>

      {/* ABOUT */}

      <section className="about-editorial" id="about">
        <div className="about-visual">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400"
            alt="Contemporary architectural interior"
            loading="lazy"
          />

          <div className="about-visual-caption">
            <span>SPACE. LIGHT. PERSPECTIVE.</span>
            <span>01 / 01</span>
          </div>
        </div>

        <div className="about-copy">
          <p className="section-overline">03 — THE PERSON BEHIND THE PROCESS</p>

          <h2>
            Good decisions
            <br />
            start with
            <br />
            <i>good conversations.</i>
          </h2>

          <div className="about-copy-bottom">
            <p>
              Buying or selling property is a significant decision.
              It deserves time, attention and an approach that
              starts with listening.
            </p>

            <p>
              The aim is simple: understand what you are looking
              for, explore the possibilities and help make the
              journey feel more considered.
            </p>

            <a href="#contact" className="editorial-link">
              GET TO KNOW THE APPROACH
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}

      <section className="principles-section">
        <div className="principles-heading">
          <p className="section-overline">04 — HOW WE MOVE</p>

          <h2>
            Thoughtful at
            <br />
            <i>every step.</i>
          </h2>
        </div>

        <div className="principles-list">
          {principles.map((item) => (
            <div className="principle" key={item.number}>
              <span className="principle-number">{item.number}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <ArrowUpRight className="principle-arrow" size={20} />
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}

      <section className="faq-section">
        <div className="faq-heading">
          <p className="section-overline">05 — A FEW QUESTIONS</p>

          <h2>
            Before we
            <br />
            <i>begin.</i>
          </h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className="faq-item" key={faq.question}>
              <button
                className="faq-question"
                onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                aria-expanded={activeFaq === index}
              >
                <span>{faq.question}</span>
                {activeFaq === index ? <Minus /> : <Plus />}
              </button>

              {activeFaq === index && (
                <p className="faq-answer">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}

      <section className="closing-section" id="contact">
        <div className="closing-top">
          <span>06 — THE NEXT CHAPTER</span>
          <span>LET'S BEGIN WITH A CONVERSATION</span>
        </div>

        <div className="closing-content">
          <p className="section-overline">WHEN YOU ARE READY</p>

          <h2>
            Every move
            <br />
            begins
            <br />
            <i>somewhere.</i>
          </h2>

          <p className="closing-description">
            Whether you have a clear plan or are simply
            exploring what comes next, start with a conversation.
          </p>

          <a href="mailto:" className="closing-button">
            LET'S TALK <ArrowUpRight size={20} />
          </a>

          <span className="closing-note">
            DEMO CONTACT LINK — OFFICIAL DETAILS TO BE ADDED AFTER APPROVAL
          </span>
        </div>

        <div className="closing-footer">
          <span>SATYAM PRASHAR</span>
          <span>REAL ESTATE · ONTARIO</span>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="editorial-footer">
        <a href="#" className="footer-wordmark">
          SATYAM PRASHAR<span>®</span>
        </a>

        <p>A considered perspective on real estate.</p>

        <div className="footer-bottom">
          <span>© 2026 SATYAM PRASHAR · CONCEPT WEBSITE</span>
          <span>CREATIVE DIRECTION — HUZ AIF CREATES</span>
          <a href="#">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
