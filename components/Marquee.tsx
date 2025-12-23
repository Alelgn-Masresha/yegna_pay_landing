
import React from 'react';

interface MarqueeProps {
  text?: string;
  direction?: 'normal' | 'reverse';
}

const Marquee: React.FC<MarqueeProps> = ({ 
  text = "YEGNA PAY • FAST • SECURE • LOCAL • RELIABLE • ", 
  direction = 'normal' 
}) => {
  const content = Array(10).fill(text).join("");
  
  return (
    <div className="py-12 bg-gray-50 overflow-hidden border-y border-gray-100 select-none">
      <div 
        className="animate-marquee whitespace-nowrap text-8xl md:text-[12rem] font-black text-gray-100/50 flex"
        style={{ animationDirection: direction }}
      >
        <span className="px-4">{content}</span>
        <span className="px-4">{content}</span>
      </div>
    </div>
  );
};

export default Marquee;
