import React, { useState, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from '@/lib/icons';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Who We Advise', href: '#about' },
  { label: 'Process', href: '#performance' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const Navigation: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!navRef.current) return;

    // Entrance animation
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 0.6,
      delay: 0.5,
      ease: 'power3.out',
    });

    // Scroll-triggered backdrop
    ScrollTrigger.create({
      start: 100,
      onUpdate: (self) => {
        if (!navRef.current) return;
        if (self.scroll() > 100) {
          navRef.current.style.backgroundColor = 'rgba(4,28,44,0.92)';
          navRef.current.style.backdropFilter = 'blur(12px)';
          navRef.current.style.borderBottomColor = 'rgba(255,255,255,0.08)';
        } else {
          navRef.current.style.backgroundColor = 'transparent';
          navRef.current.style.backdropFilter = 'none';
          navRef.current.style.borderBottomColor = 'transparent';
        }
      },
    });
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-colors duration-300 border-b border-transparent"
      >
        <div className="content-container w-full flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 text-white">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M4 20L10 12L14 16L24 4" stroke="#1B6392" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 20H24" stroke="#1B6392" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <span className="font-bold text-xl tracking-tight">Grow Money</span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Sign In + Mobile Menu */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center px-5 py-2 rounded-full border border-white/25 text-white text-sm font-medium hover:bg-white/10 transition-colors duration-200"
            >
              Sign In
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white p-2"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[rgba(4,28,44,0.98)] transition-all duration-300 lg:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ paddingTop: '72px' }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 -mt-16">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-xl font-medium text-white/80 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navigation;
