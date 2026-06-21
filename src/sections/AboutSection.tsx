import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '@/components/SectionLabel';
import IconContainer from '@/components/IconContainer';
import { Users, Target, Award } from '@/lib/icons';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    icon: <Users size={24} />,
    title: 'Who We Help',
    description: 'Families, Corporate Professionals, and Business Owners seeking clear financial direction.',
  },
  {
    icon: <Target size={24} />,
    title: 'Our Philosophy',
    description: 'Risk-managed growth. We prioritize capital protection while aiming for consistent returns.',
  },
  {
    icon: <Award size={24} />,
    title: 'Credibility',
    description: 'Decades of combined experience in wealth management.',
  },
];

const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(headerRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: headerRef.current, start: 'top 85%', toggleActions: 'play none none none' },
          }
        );
      }

      if (cardsRef.current) {
        const cardEls = cardsRef.current.querySelectorAll('.about-card');
        gsap.fromTo(cardEls,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
            scrollTrigger: { trigger: cardsRef.current, start: 'top 80%', toggleActions: 'play none none none' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="section-padding bg-soft-white">
      <div className="content-container">
        <div ref={headerRef} className="text-center mb-14" style={{ opacity: 0 }}>
          <SectionLabel text="ABOUT US" centered />
          <h2 className="mt-4 text-[#1A1A1A] font-semibold" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1, letterSpacing: '-0.02em' }}>
            Building Wealth with Integrity
          </h2>
          <p className="mt-4 text-body-gray max-w-[640px] mx-auto leading-relaxed">
            We focus on credibility, not story drama. Our mission is to provide risk-managed growth strategies for those who value long-term financial security.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, i) => (
            <div
              key={i}
              className="about-card bg-white rounded-2xl p-8 lg:p-10 border border-brand-blue/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              style={{ opacity: 0 }}
            >
              <IconContainer>{card.icon}</IconContainer>
              <h3 className="mt-5 text-xl font-semibold text-[#1A1A1A]">{card.title}</h3>
              <p className="mt-2 text-body-gray text-sm leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#about" className="inline-flex items-center gap-1.5 text-lg font-semibold text-brand-blue hover:gap-2.5 transition-all duration-200 group">
            Learn more about us <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
