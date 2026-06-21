import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '@/components/SectionLabel';
import PrimaryButton from '@/components/PrimaryButton';
import SecondaryButton from '@/components/SecondaryButton';
import { ShieldCheck, RupeeTrend, Star } from '@/lib/icons';

gsap.registerPlugin(ScrollTrigger);

const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
  const line4Ref = useRef<HTMLSpanElement>(null);
  const line5Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(gradientRef.current, { opacity: 0 }, { opacity: 1, duration: 1, ease: 'none' }, 0);
      tl.fromTo(labelRef.current, { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, 0.2);

      const headlineLines = [line1Ref, line2Ref, line3Ref, line4Ref, line5Ref];
      headlineLines.forEach((ref, i) => {
        tl.fromTo(ref.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 0.4 + i * 0.12);
      });

      tl.fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 1.0);
      tl.fromTo(trustRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 1.2);
      tl.fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, 1.4);
      tl.fromTo(cardRef.current, { x: 40, opacity: 0, scale: 0.95 }, { x: 0, opacity: 1, scale: 1, duration: 1, ease: 'power3.out' }, 0.6);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center bg-deep-navy overflow-hidden pt-[72px]">
      {/* Animated gradient blob */}
      <div
        ref={gradientRef}
        className="absolute animate-gradient-drift pointer-events-none"
        style={{
          width: '80vw',
          height: '80vw',
          right: '-20vw',
          top: '-10vh',
          background: 'radial-gradient(circle, rgba(27,99,146,0.2) 0%, transparent 70%)',
          borderRadius: '50%',
          opacity: 0,
        }}
      />

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Watermark */}
      <div className="absolute right-[-20vw] top-[-20vh] text-white/[0.03] font-bold pointer-events-none select-none" style={{ fontSize: '60vw' }}>
        ₹
      </div>

      <div className="content-container relative z-10 w-full py-12 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-8">
          {/* Left Column */}
          <div className="flex-1 lg:max-w-[55%]">
            <div ref={labelRef} style={{ opacity: 0 }}>
              <SectionLabel text="Wealth Management Redefined" dark />
            </div>

            <h1 className="mt-5 lg:mt-6">
              <span ref={line1Ref} className="block text-white font-semibold" style={{ fontSize: 'clamp(1.75rem, 4vw, 3.5rem)', lineHeight: 1.05, letterSpacing: '-0.02em', opacity: 0 }}>
                Turn
              </span>
              <span ref={line2Ref} className="block text-brand-blue font-bold" style={{ fontSize: 'clamp(2.25rem, 6vw, 5.5rem)', lineHeight: 1, letterSpacing: '-0.03em', opacity: 0 }}>
                ₹10 Lakhs
              </span>
              <span ref={line3Ref} className="block text-white font-semibold" style={{ fontSize: 'clamp(1.75rem, 4vw, 3.5rem)', lineHeight: 1.05, letterSpacing: '-0.02em', opacity: 0 }}>
                Into
              </span>
              <span ref={line4Ref} className="block text-brand-blue font-bold" style={{ fontSize: 'clamp(2.25rem, 6vw, 5.5rem)', lineHeight: 1, letterSpacing: '-0.03em', opacity: 0 }}>
                ₹45 Lakhs in 10
              </span>
              <span ref={line5Ref} className="block text-white font-semibold" style={{ fontSize: 'clamp(1.75rem, 4vw, 3.5rem)', lineHeight: 1.05, letterSpacing: '-0.02em', opacity: 0 }}>
                Years.
              </span>
            </h1>

            <p ref={subRef} className="mt-5 lg:mt-6 text-base leading-relaxed max-w-[520px]" style={{ color: 'rgba(255,255,255,0.6)', opacity: 0 }}>
              While Banks offer <span className="line-through text-warning-amber/60">9.8%</span>, Smart Investors secure{' '}
              <span className="text-brand-blue font-semibold">27%+ Annual Returns</span> through strategic sector allocation.
            </p>

            <div ref={trustRef} className="mt-6 lg:mt-8 flex flex-wrap gap-5 lg:gap-8" style={{ opacity: 0 }}>
              <div className="flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
                <ShieldCheck size={16} className="text-brand-blue flex-shrink-0" />
                <span className="text-sm">Independent Advisors</span>
              </div>
              <div className="flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
                <RupeeTrend size={16} className="text-brand-blue flex-shrink-0" />
                <span className="text-sm">₹250Cr+ Assets Advisory</span>
              </div>
              <div className="flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
                <Star size={16} className="text-brand-blue flex-shrink-0" />
                <span className="text-sm">Trusted by 500+ Families</span>
              </div>
            </div>

            <div ref={ctaRef} className="mt-8 lg:mt-10 flex flex-col sm:flex-row gap-4" style={{ opacity: 0 }}>
              <PrimaryButton href="#contact">Get Free Portfolio Analysis</PrimaryButton>
              <SecondaryButton href="#performance">See How It Works</SecondaryButton>
            </div>
          </div>

          {/* Right Column - Growth Card */}
          <div className="flex-1 flex justify-center lg:justify-end w-full">
            <div
              ref={cardRef}
              className="animate-float w-full max-w-[340px] rounded-3xl p-7 lg:p-8"
              style={{
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.1)',
                opacity: 0,
              }}
            >
              <span className="text-xs font-medium tracking-[0.08em] uppercase" style={{ color: 'rgba(255,255,255,0.4)' }}>
                Growth Projection
              </span>
              <div className="mt-3 text-white font-bold" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1 }}>
                4.5x
              </div>
              <div className="mt-2 flex items-center gap-3 flex-wrap">
                <span className="text-success-green font-semibold text-sm">+27% CAGR</span>
                <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>vs 9.8% (Bank FD)</span>
              </div>
              <div className="mt-5 flex items-end gap-1.5 h-14">
                {[15, 30, 60, 100].map((h, i) => (
                  <div
                    key={i}
                    className="w-2 rounded-sm"
                    style={{
                      height: `${h}%`,
                      background: `linear-gradient(to top, rgba(27,99,146,0.3), #1B6392)`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
