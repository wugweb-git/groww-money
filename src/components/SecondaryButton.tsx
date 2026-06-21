import React from 'react';

interface SecondaryButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

const SecondaryButton: React.FC<SecondaryButtonProps> = ({ children, href, onClick, className = '' }) => {
  const baseClasses = `inline-flex items-center gap-2 bg-transparent text-white font-semibold text-sm rounded-lg px-7 py-3.5 border border-white/30 transition-all duration-250 hover:bg-white/[0.08] hover:border-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 ${className}`;

  if (href) {
    return (
      <a href={href} className={baseClasses}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses}>
      {children}
    </button>
  );
};

export default SecondaryButton;
