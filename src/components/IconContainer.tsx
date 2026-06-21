import React from 'react';

interface IconContainerProps {
  children: React.ReactNode;
  dark?: boolean;
  accentColor?: string;
  className?: string;
}

const IconContainer: React.FC<IconContainerProps> = ({ children, dark = false, accentColor, className = '' }) => {
  const bgStyle = accentColor
    ? { backgroundColor: `${accentColor}20` }
    : dark
    ? { backgroundColor: 'rgba(27,99,146,0.15)' }
    : { backgroundColor: 'rgba(27,99,146,0.08)' };

  const iconColor = accentColor || (dark ? '#1B6392' : '#1B6392');

  return (
    <div
      className={`w-12 h-12 rounded-xl flex items-center justify-center ${className}`}
      style={bgStyle}
    >
      <span style={{ color: iconColor }}>{children}</span>
    </div>
  );
};

export default IconContainer;
