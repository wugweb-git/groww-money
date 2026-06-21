import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  centered?: boolean;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
  distance?: number;
  duration?: number;
  triggerPoint?: string;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  centered = false,
  delay = 0,
  direction = 'up',
  distance = 40,
  duration = 0.8,
  triggerPoint = 'top 85%',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const fromVars: gsap.TweenVars = { opacity: 0 };
    if (direction === 'up') fromVars.y = distance;
    else if (direction === 'left') fromVars.x = -distance;
    else if (direction === 'right') fromVars.x = distance;

    const tween = gsap.from(containerRef.current, {
      ...fromVars,
      duration,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: triggerPoint,
        toggleActions: 'play none none none',
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === containerRef.current) st.kill();
      });
    };
  }, [delay, direction, distance, duration, triggerPoint]);

  return (
    <div ref={containerRef} className={`${className} ${centered ? 'text-center' : ''}`}>
      {children}
    </div>
  );
};

export default ScrollReveal;
