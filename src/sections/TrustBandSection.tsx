import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '@/components/SectionLabel';

gsap.registerPlugin(ScrollTrigger);

const TrustBandSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stat1Ref = useRef<HTMLSpanElement>(null);
  const stat2Ref = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Stat 1 count-up
      const obj1 = { val: 0 };
      gsap.to(obj1, {
        val: 250,
        duration: 2,
        ease: 'power2.out',
        onUpdate: () => {
          if (stat1Ref.current) stat1Ref.current.textContent = `${Math.round(obj1.val)}+`;
        },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      });

      // Stat 2 count-up
      const obj2 = { val: 0 };
      gsap.to(obj2, {
        val: 14,
        duration: 2,
        ease: 'power2.out',
        onUpdate: () => {
          if (stat2Ref.current) stat2Ref.current.textContent = `${Math.round(obj2.val)}%`;
        },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      });

      // Tagline entrance
      gsap.from(taglineRef.current, {
        x: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative bg-dark-blue py-16 md:py-20 overflow-hidden"
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #0C2030 0%, rgba(12,32,48,0.8) 50%, #0C2030 100%)',
        }}
      />

      <div className="content-container relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Stats */}
          <div className="flex items-center gap-12 lg:gap-20">
            <div className="text-center md:text-left">
              <span
                ref={stat1Ref}
                className="block text-white font-bold"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 0.95, letterSpacing: '-0.02em' }}
              >
                0+
              </span>
              <span className="text-sm mt-1 block" style={{ color: 'rgba(255,255,255,0.6)' }}>Crores Assets Managed</span>
            </div>
            <div className="text-center md:text-left">
              <span
                ref={stat2Ref}
                className="block text-white font-bold"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 0.95, letterSpacing: '-0.02em' }}
              >
                0%
              </span>
              <span className="text-sm mt-1 block" style={{ color: 'rgba(255,255,255,0.6)' }}>Real Estate Avg Growth</span>
            </div>
          </div>

          {/* Tagline */}
          <div ref={taglineRef} className="text-center md:text-right">
            <SectionLabel text="TRUST" dark />
            <h2 className="mt-3 text-white font-semibold" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', lineHeight: 1.1, letterSpacing: '-0.01em' }}>
              Building wealth<br />through generations.
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustBandSection;
