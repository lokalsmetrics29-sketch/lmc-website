import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import htm from 'htm';
import {
  Navbar,
  HeroSection,
  PhilosophySection,
  ServicesSection,
  ProcessSection,
  CampaignShowcaseSection,
  WhyLMCSection,
  TestimonialsSection,
  ContactSection,
  Footer,
} from './components.js';

const html = htm.bind(React.createElement);

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = ['home', 'about', 'services', 'process', 'why-lmc', 'testimonials', 'contact'];
    const mapNavSection = (id) => {
      if (id === 'process' || id === 'why-lmc') return 'services';
      return id;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(mapNavSection(entry.target.id));
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const initGSAP = () => {
      if (!window.gsap || !window.ScrollTrigger) return false;
      const { gsap, ScrollTrigger } = window;
      gsap.registerPlugin(ScrollTrigger);

      gsap.from('.gs-kt-word', {
        yPercent: 110,
        opacity: 0,
        duration: 0.78,
        stagger: 0.06,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.gs-hero', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.gs-hero-stage', {
        y: 30,
        opacity: 0,
        duration: 0.95,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.gs-hero-stage', {
        y: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray('.gs-reveal').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.gs-stagger').forEach((el, idx) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          delay: (idx % 4) * 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      const processLine = document.querySelector('.gs-process-line');
      if (processLine) {
        gsap.from(processLine, {
          scaleX: 0,
          duration: 1.1,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '.process-timeline-wrap',
            start: 'top 80%',
            once: true,
          },
        });
      }

      gsap.utils.toArray('.gs-stars').forEach((row) => {
        const stars = row.querySelectorAll('.gs-star-item');
        if (!stars.length) return;
        gsap.from(stars, {
          scale: 0.4,
          opacity: 0,
          duration: 0.4,
          stagger: 0.06,
          ease: 'back.out(1.7)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#testimonials',
            start: 'top 80%',
            once: true,
          },
        });
      });

      return true;
    };

    if (!initGSAP()) {
      const timer = setInterval(() => {
        if (initGSAP()) clearInterval(timer);
      }, 120);
      return () => clearInterval(timer);
    }
  }, []);

  return html`
    <div>
      <${Navbar} activeSection=${activeSection} />
      <main>
        <${HeroSection} />
        <${PhilosophySection} />
        <${ServicesSection} />
        <${ProcessSection} />
        <${CampaignShowcaseSection} />
        <${WhyLMCSection} />
        <${TestimonialsSection} />
        <${ContactSection} />
      </main>
      <${Footer} />
    </div>
  `;
}

const root = createRoot(document.getElementById('root'));
root.render(html`<${App} />`);
