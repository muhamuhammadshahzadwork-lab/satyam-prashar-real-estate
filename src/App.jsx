
import React from "react";
import {
  ArrowUpRight,
  Menu,
  MapPin,
  ArrowRight,
  Check
} from "lucide-react";

const properties = [
  {
    type: "Residential",
    name: "A Place to Call Home",
    location: "London, Ontario",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000"
  },
  {
    type: "Commercial",
    name: "Room to Grow",
    location: "Southwestern Ontario",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000"
  },
  {
    type: "Farm & Land",
    name: "Space Beyond the Ordinary",
    location: "Ontario Countryside",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000"
  }
];

export default function App() {
  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#">SATYAM<span> PRASHAR.</span></a>
        <div className="nav-links">
          <a href="#approach">My Approach</a>
          <a href="#properties">Property Types</a>
          <a href="#about">About</a>
          <a className="nav-cta" href="#contact">
            Let's Connect <ArrowUpRight size={16}/>
          </a>
        </div>
        <a className="mobile-contact" href="#contact">
          <Menu />
        </a>
      </nav>

      <section className="hero">
        <div className="hero-image"></div>
        <div className="hero-content">
          <p className="eyebrow">REAL ESTATE · LONDON, ONTARIO</p>
          <h1>A more considered<br/><em>move.</em></h1>
          <p className="hero-copy">
            Real estate is more than a transaction. It's about finding the
            right opportunity, making confident decisions and moving forward
            with clarity.
          </p>
          <a href="#properties" className="primary-btn">
            Explore possibilities <ArrowUpRight size={18}/>
          </a>
        </div>
        <div className="hero-bottom">
          <span>RESIDENTIAL · COMMERCIAL · FARM</span>
          <span>01 — 03</span>
        </div>
      </section>

      <section className="intro" id="approach">
        <p className="eyebrow">A DIFFERENT PERSPECTIVE</p>
        <h2>Every move has a story.<br/><em>Let's make yours count.</em></h2>
        <p className="intro-copy">
          Whether you're buying your first home, exploring a commercial
          opportunity or considering land, the right guidance makes all
          the difference.
        </p>
      </section>

      <section className="property-section" id="properties">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE YOUR OPTIONS</p>
            <h2>Find your <em>direction.</em></h2>
          </div>
          <span className="section-number">01 / PROPERTY</span>
        </div>

        <div className="property-grid">
          {properties.map((p) => (
            <article className="property-card" key={p.type}>
              <div
                className="property-image"
                style={{backgroundImage: `url(${p.image})`}}
              >
                <span className="property-type">{p.type}</span>
                <span className="image-arrow"><ArrowUpRight/></span>
              </div>
              <div className="property-info">
                <div>
                  <h3>{p.name}</h3>
                  <p><MapPin size={14}/> {p.location}</p>
                </div>
                <ArrowRight size={20}/>
              </div>
            </article>
          ))}
        </div>

        <p className="disclaimer">
          Illustrative imagery and sample property categories for this website concept.
        </p>
      </section>

      <section className="about-section" id="about">
        <div className="about-image">
          <div className="about-image-label">
            YOUR NEXT CHAPTER STARTS HERE.
          </div>
        </div>
        <div className="about-content">
          <p className="eyebrow">GET TO KNOW YOUR REALTOR</p>
          <h2>Guidance built<br/>around <em>you.</em></h2>
          <p>
            Real estate decisions deserve thoughtful attention. My approach
            is centred on understanding your goals, exploring the right
            opportunities and helping you navigate each step with confidence.
          </p>
          <p>
            From residential properties to commercial spaces and farm land,
            let's start with what matters most to you.
          </p>
          <a href="#contact" className="text-link">
            Let's talk about your goals <ArrowUpRight size={17}/>
          </a>
        </div>
      </section>

      <section className="services">
        <p className="eyebrow">THE PROCESS</p>
        <h2>Clear steps. <em>Confident moves.</em></h2>
        <div className="service-grid">
          {[
            ["01", "Understand", "We start by understanding your priorities, timeline and vision."],
            ["02", "Explore", "Identify opportunities and options that align with your goals."],
            ["03", "Move forward", "Navigate the next steps with clarity and considered guidance."]
          ].map(([num, title, desc]) => (
            <div className="service-item" key={num}>
              <span>{num}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="eyebrow">START A CONVERSATION</p>
        <h2>Your next move<br/>starts with <em>a conversation.</em></h2>
        <p>
          Have a property in mind or simply exploring your options? Let's connect.
        </p>
        <a href="mailto:" className="primary-btn">
          Get in touch <ArrowUpRight size={18}/>
        </a>
        <span className="contact-note">
          Contact details and enquiry integration to be added after client approval.
        </span>
      </section>

      <footer>
        <a className="brand footer-brand" href="#">
          SATYAM<span> PRASHAR.</span>
        </a>
        <p>Real estate with a more considered perspective.</p>
        <div className="footer-bottom">
          <span>© 2026 SATYAM PRASHAR · CONCEPT WEBSITE</span>
          <span>DESIGNED BY HUZ AIF CREATES</span>
        </div>
      </footer>
    </main>
  );
}
