import React from 'react';
import { ArrowRight } from '@/lib/icons';

interface PrimaryButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  arrow?: boolean;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({ children, href, onClick, className = '', arrow = true }) => {
  const baseClasses = `group inline-flex items-center gap-2 bg-brand-blue text-white font-semibold text-sm rounded-lg px-7 py-3.5 shadow-subtle transition-all duration-250 hover:bg-light-blue hover:shadow-card hover:-translate-y-px focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="transition-transform duration-250 group-hover:translate-x-1" size={16} />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={baseClasses}>
        {inner}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses}>
      {inner}
    </button>
  );
};

export default PrimaryButton;
