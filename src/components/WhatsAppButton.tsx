import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WhatsAppIcon } from '@/lib/icons';

gsap.registerPlugin(ScrollTrigger);

const WhatsAppButton: React.FC = () => {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const [visible, setVisible] = useState(false);

  useLayoutEffect(() => {
    if (!btnRef.current) return;

    ScrollTrigger.create({
      trigger: document.body,
      start: 'top -500',
      onEnter: () => {
        setVisible(true);
        gsap.fromTo(btnRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
      },
      onLeaveBack: () => {
        gsap.to(btnRef.current, { opacity: 0, scale: 0.8, duration: 0.3, onComplete: () => setVisible(false) });
      },
    });
  }, []);

  return (
    <a
      ref={btnRef}
      href="https://wa.me/918591760862"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-[99] w-14 h-14 rounded-full bg-success-green flex items-center justify-center shadow-whatsapp transition-transform duration-200 hover:scale-110 ${visible ? '' : 'pointer-events-none'}`}
      aria-label="Contact us on WhatsApp"
      style={{ opacity: 0 }}
    >
      <WhatsAppIcon size={28} className="text-white" />
    </a>
  );
};

export default WhatsAppButton;
