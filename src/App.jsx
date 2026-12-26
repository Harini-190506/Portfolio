import { useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import ContactForm from "./components/ContactForm.jsx";
import ProjectCaseStudy from "./components/ProjectCaseStudy.jsx";
import Reveal from "./components/Reveal.jsx";
import SectionHeading from "./components/SectionHeading.jsx";
import {
  certifications,
  contact,
  education,
  interests,
  navigation,
  projects,
  skills,
  socialLinks,
} from "./data/portfolio.js";

function SocialLink({ label, href }) {
  return (
    <a className="social-link" href={href} target="_blank" rel="noreferrer">
      {label} <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}

function Monogram({ footer = false }) {
  return (
    <span className={`monogram${footer ? " monogram-footer" : ""}`} aria-hidden="true">
      <span>J</span>
      <span>S</span>
    </span>
  );
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a
          className="brand-link"
          href="#home"
          aria-label="Jayaharini S — home"
          onClick={() => setMenuOpen(false)}
        >
          <Monogram />
        </a>
        <div className={`nav-links${menuOpen ? " nav-links-open" : ""}`}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a
            className="nav-resume"
            href="/Jayaharini_S_AIML_Profile.pdf"
            download="Jayaharini_S_AIML_Profile.pdf"
            onClick={() => setMenuOpen(false)}
          >
            Resume <ArrowDown size={13} aria-hidden="true" />
          </a>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero page-shell" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          <span className="availability-dot" />
          HELLO, I’M
        </p>
        <h1 id="hero-title">
          JAYAHARINI <span className="hero-surname">S.</span>
        </h1>
        <p className="hero-description">
          Motivated and detail-oriented aspiring Web Developer and AI Engineer
          with a strong interest in developing responsive web applications and
          intelligent AI solutions.
        </p>
        <p className="hero-detail">
          Passionate about learning emerging technologies, solving real-world
          challenges, and contributing to innovative projects while
          continuously enhancing technical and professional skills.
        </p>
        <p className="hero-role">
          MACHINE LEARNING <span>/</span> DATABASE MANAGEMENT SYSTEMS
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="#projects">
            Explore my work <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a
            className="button button-quiet"
            href="/Jayaharini_S_AIML_Profile.pdf"
            download="Jayaharini_S_AIML_Profile.pdf"
          >
            Download resume <ArrowDown size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-socials">
          {socialLinks.slice(0, 2).map((item) => (
            <SocialLink key={item.label} {...item} />
          ))}
        </div>
      </div>
      <div className="hero-visual" aria-label="Personal monogram artwork">
        <div className="cover-topline">
          <span>PORTFOLIO / 2026</span>
          <span>ERODE, INDIA</span>
        </div>
        <div className="cover-center">
          <span className="cover-index">WEB · AI · LEARNING</span>
          <span className="cover-monogram" aria-hidden="true">
            JS
          </span>
          <span className="cover-caption">Building skills. Solving problems.</span>
        </div>
        <div className="cover-baseline">
          <span>JAYAHARINI S</span>
          <span>2023 — 2027</span>
        </div>
        <span className="cover-side-note">A PERSONAL PRACTICE</span>
      </div>
      <a className="scroll-cue" href="#about">
        SCROLL TO EXPLORE <ArrowDownRight size={15} aria-hidden="true" />
      </a>
    </section>
  );
}

function About() {
  return (
    <>
      <section className="section page-shell" id="about">
        <SectionHeading
          number="01"
          eyebrow="ABOUT ME"
          title="Learning with purpose."
        />
        <div className="about-layout">
          <p className="about-lead">
            An aspiring <span className="serif-italic">Web Developer</span> and{" "}
            <span className="serif-italic">AI Engineer</span>, interested in
            building useful things for real people.
          </p>
          <div className="about-aside">
            <p>
              I’m interested in machine learning, responsive web applications
              and intelligent solutions. I enjoy learning emerging
              technologies, solving real-world challenges and developing my
              technical and professional skills.
            </p>
            <p>
              I’m currently pursuing a B.Tech in Artificial Intelligence and
              Machine Learning at Kongu Engineering College.
            </p>
            <a className="text-link" href="#education">
              Education <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <section className="interest-strip" aria-labelledby="interest-heading">
        <div className="page-shell interest-inner">
          <h2 id="interest-heading">AREAS OF INTEREST</h2>
          <ul>
            {interests.map((interest, index) => (
              <li key={interest}>
                <span>0{index + 1}</span> {interest}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function Skills() {
  return (
    <section className="section section-tinted" id="skills">
      <div className="page-shell">
        <SectionHeading
          number="02"
          eyebrow="TECHNICAL SKILLS"
          title="A considered toolkit."
        />
        <div className="skills-list">
          {skills.map((group, index) => (
            <Reveal className="skill-row" key={group.category} delay={index * 0.04}>
              <h3>{group.category}</h3>
              <ul>
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section page-shell" id="projects">
      <SectionHeading
        number="03"
        eyebrow="SELECTED WORK"
        title="Ideas, put into practice."
      />
      <p className="section-intro">
        Four projects exploring prediction, personalized guidance,
        multilingual translation and wholesale grocery operations.
      </p>
      <div className="project-list">
        {projects.map((project, index) => (
          <ProjectCaseStudy key={project.number} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section section-tinted" id="education">
      <div className="page-shell">
        <SectionHeading
          number="04"
          eyebrow="EDUCATION"
          title="A foundation for what’s next."
        />
        <div className="education-list">
          {education.map((item) => (
            <Reveal className="education-row" key={item.number}>
              <span className="education-index">{item.number}</span>
              <div className="education-main">
                <p className="detail-label">{item.dates}</p>
                <h3>{item.institution}</h3>
                <p>{item.qualification}</p>
              </div>
              <p className="education-result">{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="section page-shell" id="certifications">
      <SectionHeading
        number="05"
        eyebrow="CERTIFICATIONS"
        title="Learning, recognized."
      />
      <div className="certification-list">
        {certifications.map((certification, index) => (
          <Reveal className="certification-row" key={certification.name} delay={index * 0.04}>
            <span className="certification-index">0{index + 1}</span>
            <div className="certification-copy">
              <h3>{certification.name}</h3>
              <p>{certification.detail}</p>
            </div>
            {certification.href ? (
              <a
                className="certification-link"
                href={certification.href}
                target="_blank"
                rel="noreferrer"
              >
                View Certificate <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : (
              <span className="certification-note">
                PDF needs re-upload (0 KB)
              </span>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section section-tinted" id="contact">
      <div className="page-shell">
        <SectionHeading
          number="06"
          eyebrow="CONTACT"
          title="Let’s connect."
        />
        <div className="contact-layout">
          <div className="contact-copy">
            <p className="contact-lead">
              Building skills. Solving problems. Creating meaningful solutions.
            </p>
            <div className="contact-details">
              <a href={`mailto:${contact.email}`}>
                <span>EMAIL</span> {contact.email}
              </a>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                <span>PHONE</span> {contact.phone}
              </a>
              <p>
                <span>LOCATION</span> {contact.location}
              </p>
            </div>
            <div className="contact-socials">
              {socialLinks.map((item) => (
                <SocialLink key={item.label} {...item} />
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <a
          className="footer-brand"
          href="#home"
          aria-label="Jayaharini S — back to home"
        >
          <Monogram footer />
          <span>JAYAHARINI S</span>
        </a>
        <p className="footer-tagline">
          Building skills. Solving problems. Creating meaningful solutions.
        </p>
        <div className="footer-socials" aria-label="Social profiles">
          {socialLinks.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
              {item.label}
            </a>
          ))}
        </div>
        <a className="back-to-top" href="#home" aria-label="Back to top">
          <ArrowUpRight size={18} />
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
