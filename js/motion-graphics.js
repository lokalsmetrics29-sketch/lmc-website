import React, { useEffect, useState } from 'react';
import htm from 'htm';
import { motion } from 'framer-motion';
import { CAMPAIGN_SHOWCASE } from './config.js';

const html = htm.bind(React.createElement);

/* ============================================================================
   HERO EDITORIAL CAMPAIGN MONTAGE (Beauty, Fashion, Food, Lifestyle & Product)
   ============================================================================ */
export function HeroCampaignStage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const id = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % CAMPAIGN_SHOWCASE.length);
    }, 3800);
    return () => clearInterval(id);
  }, []);

  const current = CAMPAIGN_SHOWCASE[activeSlide];

  return html`
    <div className="hero-campaign-stage" aria-label="Animated advertising campaign montage">
      <!-- Top Studio Bar -->
      <div className="stage-topbar">
        <span className="stage-rec">
          <span className="stage-rec-dot"></span>
          ${current.tag}
        </span>
        <span className="stage-timecode">0${activeSlide + 1} / 0${CAMPAIGN_SHOWCASE.length}</span>
      </div>

      <!-- Main Editorial Campaign Photography Frame with Mask Transition -->
      <div className="stage-artboard-wrap">
        <${motion.div}
          key=${current.id}
          initial=${{ clipPath: 'inset(0 100% 0 0)', opacity: 0.5 }}
          animate=${{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
          transition=${{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="stage-artboard stage-photo-board"
        >
          <img
            src=${current.image}
            alt=${current.imageAlt}
            className="stage-photo-img"
          />
          <div className="stage-photo-scrim" aria-hidden="true"></div>
          <div className="stage-lines" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="stage-artboard-meta">
            <span className="stage-frame-code" style=${{ color: current.accent }}>
              ${current.category}
            </span>
            <h3 className="stage-frame-title">${current.title}</h3>
            <p className="stage-frame-sub">${current.description}</p>
          </div>
        </${motion.div}>

        <!-- Multi-Frame Campaign Thumbnail Strip & Secondary Production Tags -->
        <div className="stage-montage-bar">
          <div className="stage-thumb-grid">
            ${CAMPAIGN_SHOWCASE.map(
              (item, idx) => html`
                <button
                  key=${item.id}
                  type="button"
                  aria-label=${`Preview ${item.category} campaign`}
                  className=${`stage-thumb-btn ${idx === activeSlide ? 'active' : ''}`}
                  onClick=${() => setActiveSlide(idx)}
                >
                  <img src=${item.image} alt=${item.category} className="stage-thumb-img" />
                  <span className="stage-thumb-label">${item.category.split(' ')[0]}</span>
                </button>
              `
            )}
          </div>
          <div className="stage-secondary-tags" aria-label="Supporting campaign stages">
            ${current.frames.map(
              (f) => html`<span key=${f} className="stage-secondary-pill">${f}</span>`
            )}
          </div>
        </div>
      </div>

      <!-- Horizontal Moving Campaign Filmstrip -->
      <div className="hero-filmstrip" aria-hidden="true">
        <div className="hero-filmstrip-track">
          ${[
            'BEAUTY CAMPAIGNS',
            'FASHION EDITORIALS',
            'FOOD STORYTELLING',
            'LIFESTYLE VISUALS',
            'CONSUMER PRODUCTS',
            'CREATIVE DIRECTION',
            'BEAUTY CAMPAIGNS',
            'FASHION EDITORIALS',
            'FOOD STORYTELLING',
            'LIFESTYLE VISUALS',
            'CONSUMER PRODUCTS',
            'CREATIVE DIRECTION',
          ].map(
            (label, i) => html`
              <span key=${`${label}-${i}`} className="filmstrip-chip">
                <span className="filmstrip-dot"></span>
                ${label}
              </span>
            `
          )}
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
   PHILOSOPHY STORYTELLING SEQUENCE (4 Editorial Campaign Visuals)
   ============================================================================ */
export function PhilosophyStoryVisual({ number, accent }) {
  return html`
    <div className="philosophy-motion-box" aria-hidden="true">
      ${number === '01' &&
      html`
        <div className="pm-scene pm-blueprint">
          <div className="pm-product-frame">
            <div className="pm-scan-line"></div>
            <span className="pm-tag">USP / VALUE</span>
          </div>
        </div>
      `}
      ${number === '02' &&
      html`
        <div className="pm-scene pm-narrative">
          <div className="pm-card-back"></div>
          <div className="pm-card-front">
            <span className="pm-line wide"></span>
            <span className="pm-line short"></span>
          </div>
        </div>
      `}
      ${number === '03' &&
      html`
        <div className="pm-scene pm-recall">
          <div className="pm-mask-block" style=${{ borderColor: accent }}>
            <span className="pm-kinetic-word">RECALL</span>
          </div>
        </div>
      `}
      ${number === '04' &&
      html`
        <div className="pm-scene pm-metrics">
          <div className="pm-bar b1"></div>
          <div className="pm-bar b2"></div>
          <div className="pm-bar b3"></div>
          <div className="pm-bar b4"></div>
        </div>
      `}
    </div>
  `;
}

/* ============================================================================
   SIX CUSTOM SERVICE MOTION GRAPHICS
   ============================================================================ */
export function ServiceMotionGraphic({ number }) {
  return html`
    <div className="service-motion-stage" aria-hidden="true">
      ${number === '01' &&
      html`
        <div className="sm-filmstrip">
          <div className="sm-reel-frame">
            <span className="sm-play-tri"></span>
            <span className="sm-badge">9:16 REEL</span>
          </div>
          <div className="sm-reel-frame alt">
            <span className="sm-time">00:15</span>
          </div>
          <div className="sm-reel-frame">
            <span className="sm-badge">HOOK</span>
          </div>
        </div>
      `}

      ${number === '02' &&
      html`
        <div className="sm-carousel">
          <div className="sm-slide s1">Aa</div>
          <div className="sm-slide s2">GRID</div>
          <div className="sm-slide s3">TYPE</div>
        </div>
      `}

      ${number === '03' &&
      html`
        <div className="sm-product-mask">
          <div className="sm-product-sil">
            <div className="sm-product-cap"></div>
            <div className="sm-product-body"></div>
          </div>
          <div className="sm-sweep"></div>
          <span className="sm-caption">PRODUCT STORY</span>
        </div>
      `}

      ${number === '04' &&
      html`
        <div className="sm-chart">
          <div className="sm-chart-bars">
            <span className="c-bar c1"></span>
            <span className="c-bar c2"></span>
            <span className="c-bar c3"></span>
            <span className="c-bar c4"></span>
            <span className="c-bar c5"></span>
          </div>
          <span className="sm-roas-pill">ROAS · CONVERSION</span>
        </div>
      `}

      ${number === '05' &&
      html`
        <div className="sm-social-grid">
          <div className="sm-tile t1"></div>
          <div className="sm-tile t2"></div>
          <div className="sm-tile t3"></div>
          <div className="sm-tile t4"></div>
          <div className="sm-tile t5"></div>
          <div className="sm-tile t6"></div>
        </div>
      `}

      ${number === '06' &&
      html`
        <div className="sm-search-ui">
          <div className="sm-search-bar">
            <span className="sm-search-dot"></span>
            <span className="sm-search-text">SEO + AI SEARCH VISIBILITY</span>
          </div>
          <div className="sm-search-signals">
            <span className="sig">INDEXED</span>
            <span className="sig active">GEO CITED</span>
          </div>
        </div>
      `}
    </div>
  `;
}

/* ============================================================================
   WHY LMC EDITORIAL MANIFESTO BOARD
   ============================================================================ */
export function WhyEditorialManifesto() {
  return html`
    <div className="why-manifesto-board">
      <div className="why-board-header">
        <span>STUDIO MANIFESTO</span>
        <span>BRANDING · MARKETING · GROWTH</span>
      </div>
      <div className="why-board-statement">
        LMC IS NOT JUST ANOTHER SOCIAL MEDIA MARKETING AGENCY.
      </div>
      <div className="why-board-pillars">
        <div className="why-pillar-chip yellow">PRODUCT TRUTH</div>
        <div className="why-pillar-chip teal">STORYTELLING</div>
        <div className="why-pillar-chip coral">COMMERCIAL INTENT</div>
      </div>
      <div className="why-board-ticker" aria-hidden="true">
        <div className="why-ticker-track">
          <span>PRODUCT IS THE KING · STORYTELLING IS THE DIFFERENCE · METRICS ARE THE MEASURE · </span>
          <span>PRODUCT IS THE KING · STORYTELLING IS THE DIFFERENCE · METRICS ARE THE MEASURE · </span>
        </div>
      </div>
    </div>
  `;
}
