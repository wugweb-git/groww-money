import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const partners = [
  'HDFC Mutual Fund',
  'ICICI Prudential',
  'SBI Mutual Fund',
  'Kotak Mahindra',
  'Nippon India',
  'Axis Mutual Fund',
];

const PartnersMarquee: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const allPartners = [...partners, ...partners];

  return (
    <div ref={sectionRef} className="bg-dark-blue py-12 overflow-hidden">
      <p className="text-center text-xs font-medium tracking-[0.08em] uppercase mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>
        Trusted Partners
      </p>
      <div className="relative" style={{ perspective: '1000px' }}>
        <div
          className="flex items-center gap-20 hover:[animation-play-state:paused]"
          style={{
            transform: 'rotateX(-8deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div className="flex items-center gap-20 animate-marquee whitespace-nowrap">
            {allPartners.map((partner, i) => (
              <span
                key={i}
                className="text-lg md:text-xl font-semibold whitespace-px flex-shrink-0"
                style={{
                  color: 'rgba(255,255,255,0.5)',
                  filter: 'grayscale(1) brightness(1.5)',
                }}
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnersMarquee;
