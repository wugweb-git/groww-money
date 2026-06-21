import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '@/components/SectionLabel';
import IconContainer from '@/components/IconContainer';
import { TrendingUp, PieChart, CalendarCheck, Calculator, ShieldHeart, ClipboardCheck } from '@/lib/icons';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { icon: <TrendingUp size={24} />, title: 'Investment Planning', description: 'Strategic asset allocation tailored to your life goals.' },
  { icon: <PieChart size={24} />, title: 'Mutual Funds', description: 'Curated selection of high-performing funds for optimal diversification.' },
  { icon: <CalendarCheck size={24} />, title: 'Retirement Planning', description: 'Secure your golden years with a robust corpus.' },
  { icon: <Calculator size={24} />, title: 'Tax Planning', description: 'Strategies to minimize liability and maximize savings.' },
  { icon: <ShieldHeart size={24} />, title: 'Insurance Advisory', description: 'Holistic protection for life, health, and assets.' },
  { icon: <ClipboardCheck size={24} />, title: 'Portfolio Review', description: 'Regular health checks to realign with your goals.' },
];

const ExpertiseSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.service-card');
        gsap.fromTo(cards,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out',
            scrollTrigger: { trigger: gridRef.current, start: 'top 80%', toggleActions: 'play none none none' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="pb-16 md:pb-20 lg:pb-[120px] bg-soft-white">
      <div className="content-container">
        <div ref={headerRef} className="text-center mb-14" style={{ opacity: 0 }}>
          <SectionLabel text="OUR EXPERTISE" centered />
          <h2 className="mt-4 text-[#1A1A1A] font-semibold" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1, letterSpacing: '-0.02em' }}>
            The Engine Behind Your Wealth Growth
          </h2>
          <p className="mt-4 text-body-gray max-w-[600px] mx-auto leading-relaxed">
            We don't just "save" money. We deploy it into high-growth sectors while hedging downside risk.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="service-card group relative bg-white rounded-2xl p-8 border border-brand-blue/[0.12] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover overflow-hidden"
              style={{ opacity: 0 }}
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-blue to-light-blue origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400 ease-out" />
              <IconContainer dark={false}>{service.icon}</IconContainer>
              <h3 className="mt-5 text-lg font-semibold text-[#1A1A1A]">{service.title}</h3>
              <p className="mt-2 text-sm text-body-gray leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#services" className="inline-flex items-center gap-1.5 text-lg font-semibold text-brand-blue hover:gap-2.5 transition-all duration-200 group">
            Explore all services <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
