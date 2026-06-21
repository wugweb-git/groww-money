import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface BarData {
  label: string;
  value: number;
  color?: string;
}

interface AnimatedBarChartProps {
  data: BarData[];
  className?: string;
  dark?: boolean;
  scrub?: boolean;
  triggerPoint?: string;
}

const AnimatedBarChart: React.FC<AnimatedBarChartProps> = ({
  data,
  className = '',
  dark = true,
  scrub = true,
  triggerPoint = 'top 70%',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      data.forEach((item, i) => {
        const bar = barRefs.current[i];
        const label = labelRefs.current[i];
        if (!bar || !label) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: triggerPoint,
            toggleActions: scrub ? undefined : 'play none none none',
            scrub: scrub ? 0.5 : false,
          },
        });

        tl.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: scrub ? 1 : 0.8,
            ease: 'power2.out',
            delay: i * 0.1,
          }
        );

        // Count-up for label
        const obj = { val: 0 };
        tl.to(
          obj,
          {
            val: item.value,
            duration: scrub ? 1 : 0.8,
            ease: 'power2.out',
            onUpdate: () => {
              label.textContent = `${Math.round(obj.val)}%`;
            },
          },
          i * 0.1
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [data, scrub, triggerPoint]);

  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div ref={containerRef} className={`space-y-4 ${className}`}>
      {data.map((item, i) => (
        <div key={item.label} className="flex items-center gap-4">
          <span className={`text-sm font-medium min-w-[140px] ${dark ? 'text-white' : 'text-[#1A1A1A]'}`}>
            {item.label}
          </span>
          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(27,99,146,0.1)' }}>
            <div
              ref={el => { barRefs.current[i] = el; }}
              className="h-full rounded-full origin-left"
              style={{
                width: `${(item.value / maxValue) * 100}%`,
                backgroundColor: item.color || '#1B6392',
              }}
            />
          </div>
          <span
            ref={el => { labelRefs.current[i] = el; }}
            className={`text-sm font-semibold min-w-[40px] text-right ${dark ? 'text-white' : 'text-brand-blue'}`}
          >
            0%
          </span>
        </div>
      ))}
    </div>
  );
};

export default AnimatedBarChart;
