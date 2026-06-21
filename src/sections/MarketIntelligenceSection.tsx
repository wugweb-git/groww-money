import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '@/components/SectionLabel';
import { Building, Landmark, Rocket, Warning } from '@/lib/icons';

gsap.registerPlugin(ScrollTrigger);

const comparisonCards = [
  {
    icon: <Building size={24} />,
    title: 'Real Estate Rental',
    value: '2.2% - 3%',
    subtitle: 'Net Annual Rental Yield',
    tag: 'Low Liquidity (3+ Months)',
    iconColor: '#EF4444',
    valueColor: '#EF4444',
    tagBg: 'rgba(239,68,68,0.1)',
    featured: false,
  },
  {
    icon: <Landmark size={24} />,
    title: 'Bank Returns',
    value: 'Max 9.8%',
    subtitle: 'Per Annum',
    tag: 'Safe but beats inflation barely',
    iconColor: '#F59E0B',
    valueColor: '#F59E0B',
    tagBg: 'rgba(245,158,11,0.1)',
    featured: false,
  },
  {
    icon: <Rocket size={24} />,
    title: 'Business Sectors',
    value: 'Up to 60%',
    subtitle: 'Average ROI in Top Sectors',
    tag: 'High Growth Potential',
    iconColor: '#FFFFFF',
    valueColor: '#FFFFFF',
    tagBg: 'rgba(255,255,255,0.15)',
    featured: true,
  },
];

const realEstateData = [
  { label: 'Delhi-NCR', value: 19 },
  { label: 'Mumbai', value: 18 },
  { label: 'Pune', value: 16 },
  { label: 'Chennai', value: 16 },
  { label: 'Bengaluru', value: 15 },
];

const sectorData = [
  { label: 'FMCG', value: 60, color: '#1B6392' },
  { label: 'IT', value: 40, color: '#22C55E' },
  { label: 'Mining & Commodities', value: 35, color: '#8B5CF6' },
  { label: 'Automobile', value: 18, color: '#F59E0B' },
  { label: 'Construction', value: 14, color: '#EF4444' },
];

const MarketIntelligenceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const chartsRef = useRef<HTMLDivElement>(null);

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

      // Comparison cards
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.comparison-card');
        gsap.fromTo(cards, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: cardsRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        });
      }

      // Bar charts
      if (chartsRef.current) {
        const bars = chartsRef.current.querySelectorAll('.chart-bar');
        const labels = chartsRef.current.querySelectorAll('.chart-label');

        bars.forEach((bar, i) => {
          gsap.fromTo(bar, { scaleX: 0 }, {
            scaleX: 1, duration: 0.8, delay: i * 0.1, ease: 'power2.out',
            scrollTrigger: { trigger: chartsRef.current, start: 'top 75%', toggleActions: 'play none none none' },
          });
        });

        labels.forEach((label, i) => {
          const finalValue = parseInt(label.getAttribute('data-value') || '0');
          const obj = { val: 0 };
          gsap.to(obj, {
            val: finalValue, duration: 0.8, delay: i * 0.1, ease: 'power2.out',
            onUpdate: () => { label.textContent = `${Math.round(obj.val)}%`; },
            scrollTrigger: { trigger: chartsRef.current, start: 'top 75%', toggleActions: 'play none none none' },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-deep-navy">
      <div className="content-container">
        <div ref={headerRef} className="text-center mb-14" style={{ opacity: 0 }}>
          <SectionLabel text="MARKET INTELLIGENCE" dark />
          <h2 className="mt-4 text-white font-semibold" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1, letterSpacing: '-0.02em' }}>
            Why Traditional Assets Fail
          </h2>
          <p className="mt-4 max-w-[640px] mx-auto leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Real Estate yields only 2.2% net, while Banks barely beat inflation. Our strategy moves capital to where the real growth is—Business Sectors.
          </p>
        </div>

        {/* Comparison Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {comparisonCards.map((card, i) => (
            <div
              key={i}
              className={`comparison-card rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                card.featured
                  ? 'bg-brand-blue shadow-[0_8px_40px_rgba(27,99,146,0.4)]'
                  : 'bg-mid-blue border border-brand-blue/25 hover:shadow-card'
              }`}
              style={{ opacity: 0 }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ backgroundColor: card.featured ? 'rgba(255,255,255,0.15)' : `${card.iconColor}20` }}
              >
                <span style={{ color: card.iconColor }}>{card.icon}</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{card.title}</h3>
              <div className="font-bold mb-1 text-white" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1, color: card.valueColor }}>
                {card.value}
              </div>
              <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>{card.subtitle}</p>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: card.tagBg, color: card.valueColor }}>
                {card.tag}
              </span>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div ref={chartsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Real Estate Growth */}
          <div className="bg-mid-blue rounded-2xl p-6 lg:p-8 border border-brand-blue/25">
            <h4 className="text-lg font-semibold text-white">Real Estate Growth</h4>
            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>Capital Appreciation vs Liquidity</p>
            <div className="space-y-4">
              {realEstateData.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="text-sm text-white min-w-[100px]">{item.label}</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}>
                    <div
                      className="chart-bar h-full rounded-full origin-left"
                      style={{ width: `${(item.value / 19) * 100}%`, background: 'linear-gradient(90deg, #1B6392, #397195)' }}
                    />
                  </div>
                  <span className="chart-label text-sm font-semibold text-white min-w-[36px] text-right" data-value={item.value}>0%</span>
                </div>
              ))}
            </div>
            <p className="text-center mt-4 text-xs italic" style={{ color: 'rgba(255,255,255,0.3)' }}>+3 more cities tracked...</p>
            <div className="mt-5 flex items-start gap-3 p-4 rounded-xl" style={{ backgroundColor: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
              <Warning size={18} className="text-warning-amber flex-shrink-0 mt-0.5" />
              <p className="text-sm text-warning-amber">
                <strong>Liquidity Warning:</strong> Average growth is 14%, but real estate is illiquid in emergencies (3+ months to sell).
              </p>
            </div>
          </div>

          {/* Sector Performance */}
          <div className="bg-mid-blue rounded-2xl p-6 lg:p-8 border border-brand-blue/25">
            <h4 className="text-lg font-semibold text-white">Sector Performance</h4>
            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>High-Growth Opportunities</p>
            <div className="space-y-4">
              {sectorData.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="text-sm text-white min-w-[100px]">{item.label}</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}>
                    <div
                      className="chart-bar h-full rounded-full origin-left"
                      style={{ width: `${(item.value / 60) * 100}%`, backgroundColor: item.color }}
                    />
                  </div>
                  <span className="chart-label text-sm font-semibold text-white min-w-[36px] text-right" data-value={item.value}>0%</span>
                </div>
              ))}
            </div>
            <div className="mt-6 p-5 rounded-xl" style={{ backgroundColor: 'rgba(27,99,146,0.15)' }}>
              <div className="flex items-center gap-2 mb-2">
                <Rocket size={16} className="text-brand-blue" />
                <span className="text-base font-semibold text-white">The Strategy</span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
                We diversify into FMCG (60%) and Mining (35%) while maintaining stability, aiming to outperform standard SIPs (14%).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketIntelligenceSection;
