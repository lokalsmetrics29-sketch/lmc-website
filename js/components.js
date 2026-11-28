import React, { useEffect, useState } from 'react';
import htm from 'htm';
import { motion } from 'framer-motion';
import {
  LMC_CONFIG,
  NAV_ITEMS,
  PHILOSOPHY_PILLARS,
  SERVICES_LIST,
  SUPPORTING_CAPABILITIES,
  PROCESS_STAGES,
  CAMPAIGN_SHOWCASE,
  WHY_LMC_POINTS,
  TESTIMONIALS,
} from './config.js';
import {
  HeroCampaignStage,
  PhilosophyStoryVisual,
  ServiceMotionGraphic,
  WhyEditorialManifesto,
} from './motion-graphics.js';

const html = htm.bind(React.createElement);

function KineticWords({ text, className = '' }) {
  return html`
    <span className=${className}>
      ${text.split(' ').map(
        (word, idx, arr) => html`
          <span key=${`${word}-${idx}`} className="kt-mask">
            <span className="kt-word gs-kt-word">${word}</span>
          </span>${idx < arr.length - 1 ? ' ' : ''}
        `
      )}
    </span>
  `;
}

/* ============================================================================
   NAVBAR
   ============================================================================ */
export function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return html`
    <header className=${`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#home" className="nav-logo-link" aria-label="LOKALS & METRICS Home">
          <img
            src=${LMC_CONFIG.logoPath}
            alt="LOKALS & METRICS (LMC) Official Logo"
            className="nav-logo-img"
          />
        </a>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links">
            ${NAV_ITEMS.map(
              (item) => html`
                <li key=${item.id}>
                  <a
                    href=${`#${item.id}`}
                    className=${`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  >
                    ${item.label}
                  </a>
                </li>
              `
            )}
          </ul>
        </nav>

        <div className="nav-actions">
          <a href="#contact" className="btn btn-coral nav-cta">LET'S TALK</a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label=${menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded=${menuOpen}
            onClick=${() => setMenuOpen((prev) => !prev)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              ${menuOpen
                ? html`<path d="M18 6L6 18M6 6l12 12" />`
                : html`<path d="M3 6h18M3 12h18M3 18h18" />`}
            </svg>
          </button>
        </div>
      </div>

      <div className=${`mobile-drawer ${menuOpen ? 'open' : ''}`} aria-hidden=${!menuOpen}>
        <ul className="mobile-drawer-links">
          ${NAV_ITEMS.map(
            (item) => html`
              <li key=${item.id}>
                <a
                  href=${`#${item.id}`}
                  className=${`mobile-drawer-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick=${handleNavClick}
                >
                  ${item.label}
                </a>
              </li>
            `
          )}
        </ul>
        <a href="#contact" className="btn btn-coral" onClick=${handleNavClick}>
          LET'S TALK
        </a>
      </div>
    </header>
  `;
}

/* ============================================================================
   HERO SECTION
   ============================================================================ */
export function HeroSection() {
  return html`
    <section id="home" className="hero-section">
      <div className="hero-grid-bg" aria-hidden="true"></div>
      <div className="container hero-layout">
        <div className="hero-content">
          <div className="hero-badge gs-hero">
            <span className="hero-badge-dot"></span>
            <span>${LMC_CONFIG.descriptor}</span>
          </div>

          <h1 className="hero-title">
            <${KineticWords} text="MAKE YOUR BRAND" />
            <br />
            <span className="hero-title-accent">
              <${KineticWords} text="IMPOSSIBLE" />
            </span>${' '}
            <${KineticWords} text="TO IGNORE." />
          </h1>

          <p className="hero-copy gs-hero">
            We transform products into stories, stories into attention, and attention into measurable business growth.
          </p>
          <p className="hero-copy-secondary gs-hero">
            We combine creative storytelling, visual communication, strategic marketing and performance-driven campaigns to help brands build meaningful digital presence.
          </p>

          <div className="hero-ctas gs-hero">
            <a href="#contact" className="btn btn-coral">LET'S BUILD YOUR BRAND</a>
            <a href="#services" className="btn btn-outline-dark">EXPLORE OUR SERVICES</a>
          </div>

          <div className="hero-philosophy-strip gs-hero">
            <div className="hero-strip-item">
              <span className="hero-strip-pip" style=${{ background: '#FFC629' }}></span>
              PRODUCT IS THE KING.
            </div>
            <div className="hero-strip-item">
              <span className="hero-strip-pip" style=${{ background: '#00C6B2' }}></span>
              STORYTELLING IS THE DIFFERENCE.
            </div>
            <div className="hero-strip-item">
              <span className="hero-strip-pip" style=${{ background: '#FF5745' }}></span>
              METRICS ARE THE MEASURE.
            </div>
          </div>
        </div>

        <div className="gs-hero-stage">
          <${HeroCampaignStage} />
        </div>
      </div>
    </section>
  `;
}

/* ============================================================================
   BRAND PHILOSOPHY SECTION
   ============================================================================ */
export function PhilosophySection() {
  return html`
    <section id="about" className="section-dark">
      <div className="container">
        <div className="philosophy-header gs-reveal">
          <div>
            <span className="eyebrow">BRAND PHILOSOPHY</span>
            <h2 className="section-title">PRODUCT IS THE KING.</h2>
          </div>
          <div>
            <p className="section-subtitle">
              Every successful marketing campaign starts with understanding the product. We don't believe in marketing something we don't understand.
            </p>
            <p className="section-subtitle" style=${{ marginTop: '12px' }}>
              We study the product, its purpose, its audience, its competitive advantage and the story behind it. Then we transform that understanding into visual experiences and marketing strategies that attract the right consumers.
            </p>
          </div>
        </div>

        <div className="philosophy-grid">
          ${PHILOSOPHY_PILLARS.map(
            (pillar) => html`
              <article key=${pillar.number} className="philosophy-card gs-stagger">
                <${PhilosophyStoryVisual} number=${pillar.number} accent=${pillar.accent} />
                <div className="philosophy-num">${pillar.number}.</div>
                <h3 className="philosophy-card-title">${pillar.title}</h3>
                <p className="philosophy-card-text">${pillar.description}</p>
              </article>
            `
          )}
        </div>
      </div>
    </section>
  `;
}

/* ============================================================================
   SERVICES SECTION — SIX CORE PILLARS
   ============================================================================ */
export function ServicesSection() {
  const [expandedMap, setExpandedMap] = useState({ '01': true });

  const toggleService = (num) => {
    setExpandedMap((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  return html`
    <section id="services" className="section-light">
      <div className="container">
        <div className="services-header gs-reveal">
          <div>
            <span className="eyebrow">OUR SERVICES</span>
            <h2 className="section-title">WHAT WE BRING TO THE TABLE.</h2>
            <p className="section-subtitle">Creative thinking meets strategic execution.</p>
          </div>
          <a href="#contact" className="btn btn-teal">START A CAMPAIGN</a>
        </div>

        <div className="services-grid">
          ${SERVICES_LIST.map((service) => {
            const isExpanded = !!expandedMap[service.number];
            return html`
              <article
                key=${service.number}
                className=${`service-card gs-stagger ${isExpanded ? 'expanded' : ''}`}
              >
                <div className="service-card-top">
                  <span className="service-num">${service.number}</span>
                  <span
                    style=${{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: service.color,
                    }}
                  ></span>
                </div>

                <${ServiceMotionGraphic} number=${service.number} />

                <h3 className="service-title">${service.title}</h3>
                <p className="service-desc">${service.shortDesc}</p>

                <button
                  type="button"
                  className="service-toggle-btn"
                  aria-expanded=${isExpanded}
                  onClick=${() => toggleService(service.number)}
                >
                  <span>${isExpanded ? 'Hide Service Details' : 'Explore Capabilities'}</span>
                  <span>${isExpanded ? '−' : '+'}</span>
                </button>

                <div className="service-details">
                  <ul className="service-bullets">
                    ${service.details.map((item) => html`<li key=${item}>${item}</li>`)}
                  </ul>
                </div>
              </article>
            `;
          })}
        </div>

        <div className="supporting-capabilities gs-reveal">
          <div>
            <div className="supporting-cap-title">SUPPORTING CAPABILITIES</div>
            <p style=${{ color: 'rgba(255,255,255,0.78)', fontSize: '0.96rem' }}>
              Integrated execution across every digital growth touchpoint.
            </p>
          </div>
          <div className="supporting-cap-pills">
            ${SUPPORTING_CAPABILITIES.map(
              (cap) => html`<span key=${cap} className="cap-pill">${cap}</span>`
            )}
          </div>
        </div>
      </div>
    </section>
  `;
}

/* ============================================================================
   CREATIVE PROCESS SECTION
   ============================================================================ */
export function ProcessSection() {
  const [activeStage, setActiveStage] = useState(0);

  return html`
    <section id="process" className="section-dark">
      <div className="container">
        <div className="gs-reveal">
          <span className="eyebrow">OUR CREATIVE PROCESS</span>
          <h2 className="section-title">FROM PRODUCT TO PREFERENCE.</h2>
          <p className="section-subtitle">
            A structured five-stage system turning product insight into sustained commercial growth.
          </p>
        </div>

        <div className="process-timeline-wrap">
          <div className="process-connector-line" aria-hidden="true">
            <div className="process-connector-fill gs-process-line"></div>
          </div>

          <div className="process-grid">
            ${PROCESS_STAGES.map(
              (stage, idx) => html`
                <div
                  key=${stage.number}
                  role="button"
                  tabIndex="0"
                  className=${`process-step gs-stagger ${activeStage === idx ? 'active' : ''}`}
                  onClick=${() => setActiveStage(idx)}
                  onKeyDown=${(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveStage(idx);
                  }}
                >
                  <div className="process-node-kinetic" style=${{ borderColor: stage.color }}>
                    ${stage.number}
                  </div>
                  <div className="process-step-num">${stage.number} →</div>
                  <h3 className="process-step-title">${stage.title}</h3>
                  <p className="process-step-desc">${stage.description}</p>
                </div>
              `
            )}
          </div>
        </div>
      </div>
    </section>
  `;
}

/* ============================================================================
   CAMPAIGN SHOWCASE SECTION (Finished Advertising Concepts + Multi-Frame Reel)
   ============================================================================ */
export function CampaignShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = CAMPAIGN_SHOWCASE[activeIndex];

  return html`
    <section id="showcase" className="section-light">
      <div className="container">
        <div className="gs-reveal">
          <span className="eyebrow">CAMPAIGN STUDIO</span>
          <h2 className="section-title">IDEAS TURNED INTO IMPACT.</h2>
          <p className="section-subtitle">
            Finished advertising concepts across beauty, fashion, food, lifestyle and consumer products—crafted to command attention.
          </p>
        </div>

        <div className="showcase-stage">
          <${motion.div}
            key=${current.id}
            initial=${{ clipPath: 'inset(0 100% 0 0)', opacity: 0.6 }}
            animate=${{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
            transition=${{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="showcase-preview showcase-photo-preview"
          >
            <img
              src=${current.image}
              alt=${current.imageAlt}
              className="showcase-bg-img"
              loading="lazy"
            />
            <div className="showcase-photo-scrim" aria-hidden="true"></div>

            <div style=${{ position: 'relative', zIndex: 2 }}>
              <span className="portfolio-demo-badge">${current.tag}</span>
              <div style=${{ marginTop: '14px', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: current.accent, fontWeight: 700, letterSpacing: '0.12em' }}>
                ${current.category}
              </div>
            </div>

            <div style=${{ position: 'relative', zIndex: 2 }}>
              <h3 style=${{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.65rem, 2.8vw, 2.4rem)', fontWeight: 800, lineHeight: 1.08, marginBottom: '12px' }}>
                ${current.title}
              </h3>
              <p style=${{ color: 'rgba(255,255,255,0.9)', maxWidth: '540px', fontSize: '0.98rem' }}>
                ${current.description}
              </p>
              <div className="showcase-frames-row" aria-label="Supporting creative framework">
                ${current.frames.map(
                  (f) => html`<span key=${f} className="showcase-frame-pill">${f}</span>`
                )}
              </div>
            </div>
          </${motion.div}>

          <div className="showcase-selector-list">
            ${CAMPAIGN_SHOWCASE.map(
              (item, idx) => html`
                <button
                  key=${item.id}
                  type="button"
                  className=${`showcase-selector-card showcase-thumb-card ${idx === activeIndex ? 'active' : ''}`}
                  onClick=${() => setActiveIndex(idx)}
                >
                  <img src=${item.image} alt=${item.category} className="showcase-selector-thumb" loading="lazy" />
                  <div>
                    <div style=${{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700, color: '#00C6B2', marginBottom: '4px' }}>
                      ${item.category}
                    </div>
                    <div style=${{ fontFamily: 'var(--font-display)', fontSize: '1.06rem', fontWeight: 800, color: '#0D1B32', marginBottom: '4px' }}>
                      ${item.title}
                    </div>
                    <div style=${{ fontSize: '0.82rem', color: 'rgba(13,27,50,0.68)' }}>
                      ${item.tag}
                    </div>
                  </div>
                </button>
              `
            )}
          </div>
        </div>
      </div>
    </section>
  `;
}

/* ============================================================================
   WHY LMC SECTION
   ============================================================================ */
export function WhyLMCSection() {
  return html`
    <section id="why-lmc" className="section-dark">
      <div className="container why-layout">
        <div className="gs-reveal">
          <span className="eyebrow">WHY LMC?</span>
          <h2 className="section-title">
            WE DON'T JUST CREATE CONTENT. WE BUILD BRAND VALUE.
          </h2>
          <p className="section-subtitle" style=${{ marginBottom: '30px' }}>
            LMC is not just another social media marketing agency. We bring product understanding, storytelling, creative communication, and performance together.
          </p>

          <${WhyEditorialManifesto} />
        </div>

        <div className="why-list">
          ${WHY_LMC_POINTS.map(
            (point, i) => html`
              <div key=${point} className="why-item gs-stagger">
                <span className="why-index">0${i + 1}</span>
                <span className="why-text">${point}</span>
              </div>
            `
          )}
        </div>
      </div>
    </section>
  `;
}

/* ============================================================================
   STAR RATING COMPONENT (Supports full, half, and not-provided ratings)
   ============================================================================ */
function StarRating({ rating }) {
  if (rating === null || rating === undefined) {
    return html`
      <div className="star-row">
        <div className="stars" aria-label="Rating not provided">
          ${[0, 1, 2, 3, 4].map(
            (i) => html`
              <svg key=${i} className="star-icon" viewBox="0 0 24 24" fill="#475569" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            `
          )}
        </div>
        <span className="rating-not-provided">Rating not provided</span>
      </div>
    `;
  }

  return html`
    <div className="star-row">
      <div className="stars gs-stars" aria-label=${`${rating} out of 5 stars`}>
        ${[1, 2, 3, 4, 5].map((starIndex) => {
          const isFull = rating >= starIndex;
          const isHalf = !isFull && rating >= starIndex - 0.5;
          const gradId = `half-star-${starIndex}-${String(rating).replace('.', '_')}`;

          return html`
            <svg key=${starIndex} className="star-icon gs-star-item" viewBox="0 0 24 24" aria-hidden="true">
              ${isHalf &&
              html`
                <defs>
                  <linearGradient id=${gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="50%" stopColor="#FFC629" />
                    <stop offset="50%" stopColor="#475569" />
                  </linearGradient>
                </defs>
              `}
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill=${isFull ? '#FFC629' : isHalf ? `url(#${gradId})` : '#475569'}
              />
            </svg>
          `;
        })}
      </div>
      <span className="rating-label">${rating}/5</span>
    </div>
  `;
}

function TestimonialCard({ item }) {
  return html`
    <article className="testimonial-card">
      <div>
        <${StarRating} rating=${item.rating} />
        <p className="testimonial-quote" style=${{ marginTop: '18px' }}>
          "${item.review}"
        </p>
      </div>
      <div className="testimonial-author">
        <div className="testimonial-name">${item.name}</div>
        <div className="testimonial-brand">${item.brand}</div>
      </div>
    </article>
  `;
}

/* ============================================================================
   TESTIMONIALS — FLOATING REVIEW WALL (2 OPPOSITE INFINITE MARQUEE ROWS)
   ============================================================================ */
export function TestimonialsSection() {
  const rowOne = TESTIMONIALS.slice(0, 4);
  const rowTwo = TESTIMONIALS.slice(4, 8);

  return html`
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <div className="testimonials-header gs-reveal">
          <span className="eyebrow">CLIENT TESTIMONIALS</span>
          <h2 className="section-title">
            REAL HOME-GROWN BRANDS.<br />
            REAL PEOPLE. REAL EXPERIENCES.
          </h2>
          <p className="testimonials-supporting">
            DON'T TAKE OUR WORD FOR IT. TAKE THEIRS.
          </p>
        </div>
      </div>

      <div className="marquee-wrapper">
        <div className="marquee-row" aria-label="Client testimonials row 1">
          <div className="marquee-track left">
            ${[...rowOne, ...rowOne].map(
              (item, idx) => html`<${TestimonialCard} key=${`r1-${item.id}-${idx}`} item=${item} />`
            )}
          </div>
        </div>

        <div className="marquee-row" aria-label="Client testimonials row 2">
          <div className="marquee-track right">
            ${[...rowTwo, ...rowTwo].map(
              (item, idx) => html`<${TestimonialCard} key=${`r2-${item.id}-${idx}`} item=${item} />`
            )}
          </div>
        </div>
      </div>
    </section>
  `;
}

/* ============================================================================
   FINAL CONTACT SECTION
   ============================================================================ */
export function ContactSection() {
  const whatsappUrl = LMC_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${LMC_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        'Hi LMC! I would like to discuss a brand project.'
      )}`
    : null;

  const emailUrl = LMC_CONFIG.contact.businessEmail
    ? `mailto:${LMC_CONFIG.contact.businessEmail}?subject=${encodeURIComponent(
        'Project Inquiry for LOKALS & METRICS'
      )}`
    : null;

  return html`
    <section id="contact" className="section-dark">
      <div className="container contact-layout">
        <div className="gs-reveal">
          <span className="eyebrow">CONTACT LMC</span>
          <h2 className="section-title">YOUR NEXT GROWTH STORY STARTS HERE.</h2>
          <p className="section-subtitle">
            Have a product worth talking about? Let's create a brand experience that attracts attention, builds recognition and drives business growth.
          </p>

          <div className="contact-actions">
            <a
              href=${whatsappUrl || emailUrl || '#contact'}
              target=${whatsappUrl ? '_blank' : '_self'}
              rel=${whatsappUrl ? 'noopener noreferrer' : undefined}
              className="btn btn-coral"
            >
              LET'S TALK ABOUT YOUR BRAND.
            </a>
            <a
              href=${emailUrl || whatsappUrl || '#contact'}
              className="btn btn-outline-light"
            >
              START A PROJECT.
            </a>
          </div>
        </div>

        <div className="contact-channels gs-reveal">
          <a
            href=${whatsappUrl || '#contact'}
            target=${whatsappUrl ? '_blank' : '_self'}
            rel=${whatsappUrl ? 'noopener noreferrer' : undefined}
            className="channel-card"
          >
            <div>
              <div className="channel-label">WHATSAPP</div>
              <div className="channel-value">
                ${LMC_CONFIG.contact.whatsappDisplay}
              </div>
            </div>
            <span style=${{ color: '#00C6B2', fontWeight: 700 }}>→</span>
          </a>

          <a href=${emailUrl || '#contact'} className="channel-card">
            <div>
              <div className="channel-label">EMAIL</div>
              <div className="channel-value">
                ${LMC_CONFIG.contact.businessEmail || LMC_CONFIG.contact.emailDisplay}
              </div>
            </div>
            <span style=${{ color: '#FFC629', fontWeight: 700 }}>→</span>
          </a>
        </div>
      </div>
    </section>
  `;
}

/* ============================================================================
   FOOTER
   ============================================================================ */
export function Footer() {
  const footerNav = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
  ];

  return html`
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-logo-wrap">
              <img
                src=${LMC_CONFIG.logoPath}
                alt="LOKALS & METRICS Official Logo"
                className="footer-logo-img"
              />
            </div>
            <div className="footer-brand-name">${LMC_CONFIG.brandName}</div>
            <div className="footer-descriptor">${LMC_CONFIG.descriptor}</div>
          </div>

          <div>
            <div className="footer-col-title">NAVIGATION</div>
            <ul className="footer-links">
              ${footerNav.map(
                (item) => html`
                  <li key=${item.id}>
                    <a href=${`#${item.id}`}>${item.label}</a>
                  </li>
                `
              )}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">CONNECT</div>
            <ul className="footer-links">
              <li>
                <a href=${LMC_CONFIG.social.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href=${LMC_CONFIG.social.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© 2026 LOKALS &amp; METRICS. ALL RIGHTS RESERVED.</div>
          <div className="footer-closing">PRODUCT IS THE KING.</div>
        </div>
      </div>
    </footer>
  `;
}
