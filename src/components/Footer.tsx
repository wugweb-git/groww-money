import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PrimaryButton from './PrimaryButton';
import { MapPin, Globe, Phone, Mail, LinkedIn, Twitter, Instagram } from '@/lib/icons';

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!footerRef.current) return;

    const cols = footerRef.current.querySelectorAll('.footer-col');
    const ctx = gsap.context(() => {
      gsap.from(cols, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-deep-sea pt-20 pb-10">
      <div className="content-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="footer-col">
            <a href="#" className="flex items-center gap-2 text-white mb-4">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                <path d="M4 20L10 12L14 16L24 4" stroke="#1B6392" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 20H24" stroke="#1B6392" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <span className="font-bold text-lg">Grow Money</span>
            </a>
            <p className="text-sm text-white/50 leading-relaxed mb-4">
              Empowering individuals and businesses with data-driven wealth management strategies tailored for India's growth story.
            </p>
            <div className="flex items-start gap-2 text-white/50 text-sm mb-2">
              <MapPin size={16} className="mt-0.5 flex-shrink-0" />
              <span>Shivam bldg, kulupwadi lane, near national park, borivali East, Mumbai - 400066</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 text-sm mb-6">
              <Globe size={16} className="flex-shrink-0" />
              <span>Offices in Mumbai, India & Dubai, UAE</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="text-white/50 hover:text-brand-blue transition-colors duration-200" aria-label="LinkedIn">
                <LinkedIn size={20} />
              </a>
              <a href="#" className="text-white/50 hover:text-brand-blue transition-colors duration-200" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-white/50 hover:text-brand-blue transition-colors duration-200" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="footer-col">
            <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-white/40 mb-5">Navigation</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Who We Advise', 'Process', 'FAQ', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm text-white/60 hover:text-brand-blue transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Expertise Column */}
          <div className="footer-col">
            <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-white/40 mb-5">Expertise</h4>
            <ul className="space-y-3">
              {['Investment Planning', 'Mutual Funds', 'Retirement Planning', 'Tax Planning', 'Portfolio Review'].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-sm text-white/60 hover:text-brand-blue transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer-col">
            <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-white/40 mb-5">Get In Touch</h4>
            <div className="space-y-3 mb-6">
              <a href="tel:+918888000216" className="flex items-center gap-2 text-sm text-white/60 hover:text-brand-blue transition-colors duration-200">
                <Phone size={16} />
                <span>+91 8888000216</span>
              </a>
              <a href="mailto:business@growmoneyfinancial.com" className="flex items-center gap-2 text-sm text-white/60 hover:text-brand-blue transition-colors duration-200">
                <Mail size={16} />
                <span>business@growmoneyfinancial.com</span>
              </a>
            </div>
            <PrimaryButton href="#contact" arrow={false}>Contact Us</PrimaryButton>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-brand-blue/20 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/30">© 2026 Grow Money Financial Service. All rights reserved.</p>
          <p className="text-xs text-white/30">Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
