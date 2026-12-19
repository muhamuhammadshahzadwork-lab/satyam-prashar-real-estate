
import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Linkedin,
  CalendarDays,
  ChevronDown,
  Plus,
  Minus,
  Instagram
} from "lucide-react";

const CONTACT = {
  email: "YOUR_EMAIL@example.com",
  phone: "+1 000 000 0000",
  linkedin: "https://www.linkedin.com/",
  instagram: "#"
};

const properties = [
  {
    number: "01",
    category: "RESIDENTIAL",
    name: "Modern living",
    location: "London, Ontario",
    price: "PRICE UPON REQUEST",
    beds: "4 Bedrooms",
    baths: "3 Bathrooms",
    area: "2,400 Sq Ft",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=85",
    description:
      "A contemporary home defined by natural light, thoughtful architecture and comfortable living."
  },
  {
    number: "02",
    category: "COMMERCIAL",
    name: "Space for business",
    location: "Southwestern Ontario",
    price: "PRICE UPON REQUEST",
    beds: "Commercial",
    baths: "Flexible space",
    area: "Details on request",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=85",
    description:
      "Explore commercial spaces with potential for your next business chapter."
  },
  {
    number: "03",
    category: "LAND & ACREAGE",
    name: "Room to grow",
    location: "Ontario Countryside",
    price: "PRICE UPON REQUEST",
    beds: "Land",
    baths: "Open possibilities",
    area: "Details on request",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=85",
    description:
      "Discover open landscapes and land opportunities with room for new possibilities."
  }
];

const principles = [
  {
    number: "01",
    title: "Listen first.",
    description:
      "Your priorities, expectations and timeline shape the direction of every conversation."
  },
  {
    number: "02",
    title: "Look closer.",
    description:
      "Understand the details, explore the possibilities and consider what matters beyond appearances."
  },
  {
    number: "03",
    title: "Move with clarity.",
    description:
      "A thoughtful process helps you understand your options and make informed decisions."
  }
];

const faqs = [
  {
    question: "I'm thinking about buying. Where do I start?",
    answer:
      "Start with a conversation about your goals, preferred locations, budget and timeline. This helps establish the right next steps."
  },
  {
    question: "Can I discuss selling my property?",
    answer:
      "Yes. Share your property details and expectations to begin a conversation about your potential selling strategy."
  },
  {
    question: "Do you work with commercial properties?",
    answer:
      "Commercial property enquiries can be discussed directly. Contact Satyam to confirm the opportunities and services available."
  },
  {
    question: "Can I arrange an appointment?",
    answer:
      "Use the appointment section to contact Satyam by phone or email and discuss a suitable time."
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);

  const closeMenu = () => setMenuOpen(false);

  const emailLink = `mailto:${CONTACT.email}`;
  const phoneLink = `tel:${CONTACT.phone.replace(/\s/g, "")}`;

  return (
    <main className="site-shell">

      {/* NAVIGATION */}

      <header className="navigation">
        <a className="wordmark" href="#home" onClick={closeMenu}>
          SATYAM<span> PRASHAR</span>
          <small>REAL ESTATE ADVISOR</small>
        </a>

        <nav className={`navigation-links ${menuOpen ? "is-open" : ""}`}>
          <a href="#perspective" onClick={closeMenu}>Perspective</a>
          <a href="#properties" onClick={closeMenu}>Properties</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" className="navigation-contact" onClick={closeMenu}>
            Book a conversation <ArrowUpRight size={16} />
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

      <section className="hero-editorial" id="home">
        <div className="hero-photo" />

        <div className="hero-topline">
          <span>REAL ESTATE · PERSONAL PERSPECTIVE</span>
          <span>LONDON · ONTARIO · CANADA</span>
        </div>

        <div className="hero-main">
          <p className="hero-kicker">A MORE CONSIDERED APPROACH</p>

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
              Property decisions deserve a personal approach.
              Explore opportunities and take your next step with clarity.
            </p>

            <a href="#properties" className="round-link" aria-label="Explore properties">
              <ArrowUpRight size={22} />
            </a>
          </div>
        </div>

        <div className="hero-bottomline">
          <span>RESIDENTIAL / COMMERCIAL / LAND</span>
          <a href="#about">MEET SATYAM ↓</a>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="statement-section" id="perspective">
        <div className="statement-label">
          <span>01 — THE PERSPECTIVE</span>
          <span>BEYOND THE TRANSACTION</span>
        </div>

        <div className="statement-content">
          <p className="section-overline">PROPERTY IS PERSONAL</p>

          <h2>
            Every move
            <br />
            begins with
            <br />
            <i>a reason.</i>
          </h2>

          <div className="statement-bottom">
            <span className="vertical-marker">A HUMAN APPROACH</span>

            <p>
              A home is more than an address. A commercial
              space is more than a building. Behind every
              property decision is a person, a purpose
              and a future worth considering.
            </p>
          </div>
        </div>
      </section>

      {/* PROPERTIES */}

      <section className="collection-section" id="properties">
        <div className="collection-header">
          <div>
            <p className="section-overline">02 — PROPERTY COLLECTION</p>
            <h2>
              Explore the
              <br />
              <i>possibilities.</i>
            </h2>
          </div>

          <p className="collection-intro">
            Different spaces. Different ambitions.
            Find the property direction that makes sense for you.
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
                  alt={`${property.category} illustrative property`}
                  loading="lazy"
                />
                <span className="collection-image-index">
                  N° {property.number}
                </span>
              </div>

              <div className="collection-info">
                <div>
                  <h3>{property.name}</h3>

                  <p className="collection-location">
                    <MapPin size={14} />
                    {property.location}
                  </p>

                  <p className="property-price">{property.price}</p>
                </div>

                <div className="collection-description">
                  <p>{property.description}</p>
                  <a href="#contact" aria-label={`Enquire about ${property.name}`}>
                    <ArrowUpRight size={20} />
                  </a>
                </div>
              </div>

              <div className="property-features">
                <span>{property.beds}</span>
                <span>{property.baths}</span>
                <span>{property.area}</span>
              </div>
            </article>
          ))}
        </div>

        <p className="demo-disclaimer">
          CONCEPT PRESENTATION · SAMPLE IMAGES AND PROPERTY DETAILS.
          THESE ARE NOT VERIFIED ACTIVE LISTINGS.
        </p>
      </section>

      {/* ABOUT SATYAM */}

      <section className="about-editorial" id="about">
        <div className="about-visual">
          <img
            src="/satyam-prashar.webp"
            alt="Satyam Prashar"
            loading="lazy"
          />

          <div className="about-visual-caption">
            <span>SATYAM PRASHAR</span>
            <span>REAL ESTATE</span>
          </div>
        </div>

        <div className="about-copy">
          <p className="section-overline">
            03 — THE PERSON BEHIND THE PROCESS
          </p>

          <h2>
            Real estate
            <br />
            starts with
            <br />
            <i>people.</i>
          </h2>

          <div className="about-copy-bottom">
            <p>
              Property is personal. Every buyer, seller and
              investor brings a different perspective and
              a different set of priorities.
            </p>

            <p>
              This concept introduces a more thoughtful
              approach to real estate conversations,
              decisions and opportunities.
            </p>

            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="editorial-link">
              CONNECT ON LINKEDIN
              <Linkedin size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}

      <section className="principles-section">
        <div className="principles-heading">
          <p className="section-overline">04 — THE APPROACH</p>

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
          <p className="section-overline">05 — QUESTIONS</p>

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
                onClick={() =>
                  setActiveFaq(activeFaq === index ? -1 : index)
                }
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

      {/* APPOINTMENT */}

      <section className="closing-section" id="contact">
        <div className="closing-top">
          <span>06 — LET'S CONNECT</span>
          <span>YOUR NEXT CHAPTER STARTS HERE</span>
        </div>

        <div className="closing-content">
          <p className="section-overline">START A CONVERSATION</p>

          <h2>
            Let's find
            <br />
            your next
            <br />
            <i>direction.</i>
          </h2>

          <p className="closing-description">
            Whether you're buying, selling or exploring
            opportunities, start with a conversation.
          </p>

          <div className="appointment-actions">
            <a href={phoneLink} className="closing-button">
              <Phone size={18} />
              CALL TO BOOK
              <ArrowUpRight size={20} />
            </a>

            <a href={emailLink} className="secondary-contact">
              <Mail size={17} />
              SEND AN EMAIL
            </a>
          </div>

          <div className="contact-details">
            <a href={phoneLink}>
              <Phone size={15} />
              {CONTACT.phone}
            </a>

            <a href={emailLink}>
              <Mail size={15} />
              {CONTACT.email}
            </a>

            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={15} />
              LinkedIn profile
            </a>
          </div>

          <span className="closing-note">
            DEMO CONTACT DETAILS — REPLACE WITH VERIFIED INFORMATION.
          </span>
        </div>

        <div className="closing-footer">
          <span>SATYAM PRASHAR</span>
          <span>REAL ESTATE · ONTARIO</span>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="editorial-footer">
        <a href="#home" className="footer-wordmark">
          SATYAM PRASHAR<span>®</span>
        </a>

        <p>A considered perspective on real estate.</p>

        <div className="footer-socials">
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={19} />
          </a>
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <Instagram size={19} />
          </a>
          <a href={emailLink} aria-label="Email">
            <Mail size={19} />
          </a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 SATYAM PRASHAR · CONCEPT WEBSITE</span>
          <span>CREATIVE DIRECTION — HUZAIF CREATES</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}

export default App;
