import React from 'react';

interface SectionLabelProps {
  text: string;
  dark?: boolean;
  centered?: boolean;
  className?: string;
}

const SectionLabel: React.FC<SectionLabelProps> = ({ text, dark = false, centered = false, className = '' }) => {
  return (
    <div className={`flex items-center gap-3 ${centered ? 'justify-center' : ''} ${className}`}>
      {!centered && (
        <span className={`hidden sm:block w-10 h-px ${dark ? 'bg-light-blue' : 'bg-brand-blue'}`} />
      )}
      <span className={`text-xs font-medium tracking-[0.15em] uppercase ${dark ? 'text-light-blue' : 'text-brand-blue'}`}>
        {text}
      </span>
    </div>
  );
};

export default SectionLabel;
