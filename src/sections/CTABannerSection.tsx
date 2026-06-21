import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PrimaryButton from '@/components/PrimaryButton';
import SecondaryButton from '@/components/SecondaryButton';

gsap.registerPlugin(ScrollTrigger);

const CTABannerSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headline1Ref = useRef<HTMLSpanElement>(null);
  const headline2Ref = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !panelRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      });

      tl.fromTo(panelRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' });
      tl.fromTo(headline1Ref.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.5');
      tl.fromTo(headline2Ref.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.4');
      tl.fromTo(descRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.3');
      tl.fromTo(btnsRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.2');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="pb-16 md:pb-20 lg:pb-[120px] bg-soft-white">
      <div className="content-container">
        <div
          ref={panelRef}
          className="relative bg-deep-navy rounded-[32px] py-16 px-8 md:py-20 md:px-16 overflow-hidden opacity-0"
        >
          {/* Background image */}
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80')`,
              backgroundSize: 'cover',
              backgroundPosition: 'right center',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, #041C2C 40%, rgba(4,28,44,0.7) 100%)',
            }}
          />

          {/* Content */}
          <div className="relative z-10 max-w-[600px]">
            <span
              ref={headline1Ref}
              className="block text-white font-semibold opacity-0"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 0.95, letterSpacing: '-0.02em' }}
            >
              Wealth Management
            </span>
            <span
              ref={headline2Ref}
              className="block text-brand-blue font-bold italic opacity-0"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 0.95, letterSpacing: '-0.02em' }}
            >
              Redefined.
            </span>
            <p
              ref={descRef}
              className="mt-5 max-w-[440px] leading-relaxed opacity-0"
              style={{ color: 'rgba(255,255,255,0.6)' }}
            >
              Experience the difference of a dedicated partner in your financial journey.
            </p>
            <div ref={btnsRef} className="mt-8 flex flex-col sm:flex-row gap-4 opacity-0">
              <PrimaryButton href="#contact">Contact Us</PrimaryButton>
              <SecondaryButton href="#about">Learn More</SecondaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABannerSection;
