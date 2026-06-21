import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '@/components/SectionLabel';

gsap.registerPlugin(ScrollTrigger);

const comparisonData = [
  { label: 'Rental Yield', value: 8, color: 'rgba(27,99,146,0.15)' },
  { label: 'Bank FD', value: 15, color: 'rgba(27,99,146,0.25)' },
  { label: 'Gold', value: 25, color: 'rgba(27,99,146,0.35)' },
  { label: 'Mutual Funds', value: 50, color: 'rgba(27,99,146,0.5)' },
  { label: 'Real Estate', value: 65, color: 'rgba(27,99,146,0.65)' },
  { label: 'Grow Money', value: 100, color: '#1B6392' },
];

const PerformanceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header
      if (headerRef.current) {
        gsap.fromTo(headerRef.current, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        });
      }

      // Bars
      if (chartRef.current) {
        barRefs.current.forEach((bar, i) => {
          if (!bar) return;
          gsap.fromTo(bar, { scaleX: 0 }, {
            scaleX: 1, duration: 0.6, delay: i * 0.08, ease: 'power2.out',
            scrollTrigger: { trigger: chartRef.current, start: 'top 75%', toggleActions: 'play none none none' },
          });
        });
      }

      // Stats count-up
      if (statsRef.current) {
        const statEls = statsRef.current.querySelectorAll('.stat-number');
        gsap.fromTo(statEls, { y: 20, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: statsRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="performance" className="section-padding bg-soft-white">
      <div className="content-container">
        <div ref={headerRef} className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-12" style={{ opacity: 0 }}>
          <div className="lg:max-w-[560px]">
            <SectionLabel text="PERFORMANCE" />
            <h2 className="mt-4 text-[#1A1A1A] font-semibold" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1, letterSpacing: '-0.02em' }}>
              Outperforming Traditional Assets
            </h2>
            <p className="mt-4 text-body-gray leading-relaxed">
              See how our strategic portfolios compare against traditional investment avenues like Fixed Deposits, Gold, and standard Real Estate.
            </p>
          </div>

          <div className="lg:mt-8 bg-brand-blue/5 rounded-2xl px-8 py-6 flex-shrink-0">
            <div className="flex items-center gap-3 mb-1">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B6392" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              </svg>
              <span className="text-xs font-medium tracking-[0.08em] uppercase text-body-gray">Average Annual Return</span>
            </div>
            <div className="text-brand-blue font-bold" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1 }}>
              42% CAGR
            </div>
            <p className="text-xs mt-1" style={{ color: 'rgba(0,0,0,0.35)' }}>
              Past performance is not indicative of future results. Based on 2023-2025 data.
            </p>
          </div>
        </div>

        {/* Chart */}
        <div ref={chartRef} className="space-y-5">
          {comparisonData.map((item, i) => (
            <div key={item.label} className="flex items-center gap-4">
              <span className="text-sm font-semibold text-[#1A1A1A] min-w-[110px] text-right">{item.label}</span>
              <div className="flex-1 h-3 rounded-full overflow-hidden bg-brand-blue/5">
                <div
                  ref={el => { barRefs.current[i] = el; }}
                  className="h-full rounded-full origin-left"
                  style={{
                    width: `${item.value}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          ))}
          <div className="flex justify-end gap-8 ml-[126px] mt-2">
            {['0%', '10%', '20%', '30%', '40%', '50%'].map((m) => (
              <span key={m} className="text-xs" style={{ color: 'rgba(0,0,0,0.25)' }}>{m}</span>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-6">
          {[
            { label: 'TRADITIONAL', color: 'rgba(27,99,146,0.15)' },
            { label: 'MARKET AVG', color: 'rgba(27,99,146,0.5)' },
            { label: 'GROW MONEY', color: '#1B6392' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-xs font-medium tracking-[0.08em]" style={{ color: 'rgba(0,0,0,0.4)' }}>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div ref={statsRef} className="mt-12">
          <div className="bg-white rounded-2xl p-8 lg:p-10 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-0">
            <div className="text-center sm:pr-12 sm:border-r border-brand-blue/10">
              <div className="stat-number text-brand-blue font-bold" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1 }}>
                250+
              </div>
              <p className="text-sm text-body-gray mt-1">Crores Assets Managed</p>
            </div>
            <div className="text-center sm:pl-12">
              <div className="stat-number text-brand-blue font-bold" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1 }}>
                14%
              </div>
              <p className="text-sm text-body-gray mt-1">Real Estate Avg Growth</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceSection;
