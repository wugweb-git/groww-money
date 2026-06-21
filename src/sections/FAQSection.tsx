import React, { useState, useRef, useLayoutEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollReveal from '@/components/ScrollReveal';
import SectionLabel from '@/components/SectionLabel';
import { ChevronDown } from '@/lib/icons';

gsap.registerPlugin(ScrollTrigger);

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: 'Is my investment safe with Grow Money?',
    answer: 'Yes. We act as your strategic advisors, but your assets are always held directly in your name with regulated custodians, AMCs, and banks.',
  },
  {
    question: 'What is your typical client profile?',
    answer: 'Our clients include high-net-worth individuals, business owners, and corporate professionals with investable assets of ₹50 Lakhs and above.',
  },
  {
    question: 'How is your approach different from a bank?',
    answer: 'Banks offer standardized products. We create bespoke strategies tailored to your goals, risk tolerance, and time horizon—actively managed for optimal returns.',
  },
];

const FAQItemComponent: React.FC<{
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}> = ({ item, isOpen, onToggle }) => {
  const answerRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (!answerRef.current || !chevronRef.current) return;

    if (isOpen) {
      gsap.to(answerRef.current, {
        height: 'auto',
        duration: 0.4,
        ease: 'power2.out',
      });
      gsap.to(chevronRef.current, {
        rotation: 180,
        duration: 0.3,
        ease: 'power2.out',
      });
    } else {
      gsap.to(answerRef.current, {
        height: 0,
        duration: 0.4,
        ease: 'power2.out',
      });
      gsap.to(chevronRef.current, {
        rotation: 0,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  }, [isOpen]);

  return (
    <div className="border-b border-brand-blue/10 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 px-6 lg:px-8 text-left group"
        aria-expanded={isOpen}
      >
        <span className={`text-base font-semibold transition-colors duration-200 ${isOpen ? 'text-brand-blue' : 'text-[#1A1A1A] group-hover:text-brand-blue'}`}>
          {item.question}
        </span>
        <span ref={chevronRef} className="flex-shrink-0 ml-4 text-brand-blue">
          <ChevronDown size={20} />
        </span>
      </button>
      <div ref={answerRef} className="overflow-hidden" style={{ height: isOpen ? 'auto' : 0 }}>
        <div className="px-6 lg:px-8 pb-5">
          <p className="text-body-gray leading-relaxed">{item.answer}</p>
        </div>
      </div>
    </div>
  );
};

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const handleToggle = useCallback((index: number) => {
    setOpenIndex(prev => prev === index ? -1 : index);
  }, []);

  return (
    <section id="faq" className="section-padding bg-soft-white">
      <div className="content-container max-w-[800px]">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <ScrollReveal>
            <SectionLabel text="FAQ" />
            <h2 className="mt-4 text-[#1A1A1A] font-semibold" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1, letterSpacing: '-0.02em' }}>
              Common Questions
            </h2>
            <p className="mt-3 text-body-gray">Clear answers for serious investors.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <a href="#faq" className="inline-flex items-center gap-1 text-lg font-semibold text-brand-blue hover:gap-2 transition-all duration-200">
              View all FAQ <span>→</span>
            </a>
          </ScrollReveal>
        </div>

        <ScrollReveal>
          <div className="bg-white rounded-2xl border border-brand-blue/10 overflow-hidden">
            {faqData.map((item, i) => (
              <FAQItemComponent
                key={i}
                item={item}
                isOpen={openIndex === i}
                onToggle={() => handleToggle(i)}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FAQSection;
