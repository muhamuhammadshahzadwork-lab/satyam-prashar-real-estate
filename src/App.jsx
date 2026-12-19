
import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Plus,
  Minus,
} from "lucide-react";

const CONTACT = {
  email: "YOUR_EMAIL@example.com",
  phone: "+1 000 000 0000",
  linkedin: "https://www.linkedin.com/",
};

const properties = [
  {
    number: "01",
    category: "RESIDENTIAL",
    title: "Modern living.",
    location: "London, Ontario",
    details: "A considered approach to finding the right place to call home.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
    className: "property-large",
  },
  {
    number: "02",
    category: "COMMERCIAL",
    title: "Space for business.",
    location: "Southwestern Ontario",
    details: "Spaces that support ambition, growth and opportunity.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    className: "property-small",
  },
  {
    number: "03",
    category: "LAND & ACREAGE",
    title: "Room to grow.",
    location: "Ontario Countryside",
    details: "Discover the potential of land and a different kind of lifestyle.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85",
    className: "property-wide",
  },
];

const principles = [
  {
    number: "01",
    title: "Listen first.",
    description:
      "Every property journey starts with understanding what matters to you.",
  },
  {
    number: "02",
    title: "Look closer.",
    description:
      "Thoughtful research and attention to detail help you see the full picture.",
  },
  {
    number: "03",
    title: "Move with clarity.",
    description:
      "Clear communication and a considered process at every stage.",
  },
];

const faqs = [
  {
    question: "I'm thinking about buying. Where should I start?",
    answer:
      "Start with a conversation about your goals, preferred locations and budget. The next steps can then be shaped around your needs.",
  },
  {
    question: "Can you help me sell my property?",
    answer:
      "Get in touch to discuss your property, your expectations and the right approach to preparing for a sale.",
  },
  {
    question: "Do you work with commercial properties?",
    answer:
      "This concept website presents residential, commercial and land-related services. Confirm the services and areas directly with Satyam.",
  },
];

function Header() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu}>
        <span className="brand-mark">SP.</span>
        <span className="brand-name">
          SATYAM PRASHAR
          <small>REAL ESTATE ADVISOR</small>
        </span>
      </a>

      <nav className={`navigation-links ${open ? "is-open" : ""}`}>
        <a href="#approach" onClick={closeMenu}>Approach</a>
        <a href="#properties" onClick={closeMenu}>Property</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#faq" onClick={closeMenu}>FAQ</a>
        <a className="nav-contact" href="#contact" onClick={closeMenu}>
          Let's talk <ArrowUpRight size={15} />
        </a>
      </nav>

      <button
        className="mobile-menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-editorial" id="home">
      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90"
          alt="Contemporary architectural interior"
        />
      </div>

      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="eyebrow light">REAL ESTATE · LONDON, ONTARIO</p>
        <h1>
          A place to
          <br />
          <em>begin.</em>
        </h1>
        <p className="hero-description">
          Thoughtful guidance for finding your place,
          building your future and making your next move.
        </p>
        <a href="#properties" className="hero-link">
          EXPLORE THE POSSIBILITIES <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="hero-bottom">
        <span>01 — A MORE CONSIDERED APPROACH</span>
        <span>LONDON · ONTARIO</span>
      </div>
    </section>
  );
}

function Introduction() {
  return (
    <section className="intro-section" id="approach">
      <p className="eyebrow">THE RIGHT MOVE STARTS HERE</p>
      <div className="intro-grid">
        <h2>
          Real estate is
          <br />
          more than a
          <br />
          <em>transaction.</em>
        </h2>
        <div className="intro-copy">
          <p>
            It's about the people, the possibilities and the decisions
            that shape what comes next.
          </p>
          <p>
            Whether you're exploring a new home, considering an investment
            or looking for commercial space, the right guidance makes
            the process more meaningful.
          </p>
          <a href="#about" className="text-link">
            GET TO KNOW SATYAM <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Properties() {
  return (
    <section className="property-section" id="properties">
      <div className="section-heading">
        <div>
          <p className="eyebrow">EXPLORE YOUR OPTIONS</p>
          <h2>Find your <em>possibility.</em></h2>
        </div>
        <span className="section-index">01 / PROPERTY</span>
      </div>

      <div className="property-grid">
        {properties.map((property) => (
          <article
            className={`collection-card ${property.className}`}
            key={property.number}
          >
            <div className="collection-image">
              <img src={property.image} alt={property.title} loading="lazy" />
              <span className="property-number">{property.number}</span>
              <span className="property-category">{property.category}</span>
            </div>

            <div className="collection-info">
              <div>
                <h3>{property.title}</h3>
                <p><MapPin size={14} /> {property.location}</p>
                <span className="property-description">{property.details}</span>
              </div>
              <a href="#contact" aria-label={`Ask about ${property.title}`}>
                <ArrowUpRight size={22} />
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="demo-note">
        CONCEPT PRESENTATION — PROPERTY IMAGES AND DESCRIPTIONS ARE
        ILLUSTRATIVE, NOT VERIFIED ACTIVE LISTINGS.
      </p>
    </section>
  );
}

function About() {
  return (
    <section className="about-editorial" id="about">
      <div className="about-image">
        <img
          src="/satyam-prashar.jpg"
          alt="Satyam Prashar"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
        <div className="about-image-placeholder">
          <span>SP.</span>
          <small>PORTRAIT TO BE ADDED</small>
        </div>
      </div>

      <div className="about-content">
        <p className="eyebrow">A PERSONAL APPROACH</p>
        <h2>
          Meet
          <br />
          <em>Satyam.</em>
        </h2>
        <p>
          Every property decision deserves attention, perspective and
          a clear understanding of what matters most.
        </p>
        <p>
          This is a space to introduce Satyam's experience, approach
          and professional story.
        </p>
        <a href="#contact" className="text-link">
          START A CONVERSATION <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section className="principles-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">WHAT MATTERS</p>
          <h2>A better way <em>forward.</em></h2>
        </div>
        <span className="section-index">02 / APPROACH</span>
      </div>

      <div className="principles-list">
        {principles.map((item) => (
          <div className="principle-item" key={item.number}>
            <span>{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section className="faq-section" id="faq">
      <div className="faq-heading">
        <p className="eyebrow">A FEW THINGS YOU MAY BE WONDERING</p>
        <h2>Good questions.<br /><em>Clear answers.</em></h2>
      </div>

      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div className="faq-item" key={faq.question}>
            <button
              className="faq-question"
              onClick={() => setActive(active === index ? -1 : index)}
              aria-expanded={active === index}
            >
              <span>{faq.question}</span>
              {active === index ? <Minus size={18} /> : <Plus size={18} />}
            </button>

            {active === index && (
              <p className="faq-answer">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="closing-section" id="contact">
      <p className="eyebrow light">YOUR NEXT CHAPTER</p>
      <h2>
        Let's find
        <br />
        <em>your place.</em>
      </h2>
      <p>
        Have a question or considering your next move?
        Start with a conversation.
      </p>

      <a
        href={`mailto:${CONTACT.email}`}
        className="closing-button"
      >
        GET IN TOUCH <ArrowUpRight size={18} />
      </a>

      <div className="contact-details">
        <a href={`mailto:${CONTACT.email}`}>
          <Mail size={16} /> {CONTACT.email}
        </a>
        <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>
          <Phone size={16} /> {CONTACT.phone}
        </a>
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
          PROFESSIONAL PROFILE <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="editorial-footer">
      <a href="#home" className="footer-brand">SP.</a>
      <p>SATYAM PRASHAR · REAL ESTATE ADVISOR</p>
      <a href="#home" className="back-top">
        BACK TO TOP <ArrowUpRight size={14} />
      </a>
      <span className="footer-bottom">
        © 2026 SATYAM PRASHAR · CONCEPT WEBSITE
      </span>
      <span className="footer-credit">
        CREATIVE DIRECTION — HUZAIF CREATES
      </span>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Introduction />
        <Properties />
        <About />
        <Principles />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
