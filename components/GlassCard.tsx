import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = '', 
  onClick,
  hoverEffect = false 
}) => {
  return (
    <div 
      onClick={onClick}
      className={`
        relative overflow-hidden
        bg-white/70 
        backdrop-blur-xl 
        border border-white/60 
        shadow-[0_4px_20px_rgba(0,0,0,0.03)] 
        rounded-3xl 
        text-slate-800
        transition-all duration-300 ease-out
        ${hoverEffect ? 'hover:bg-white/90 hover:scale-[1.01] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] cursor-pointer group' : ''}
        ${className}
      `}
    >
      {/* Specular highlight */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};