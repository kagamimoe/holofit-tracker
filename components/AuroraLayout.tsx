import React from 'react';

interface AuroraLayoutProps {
  children: React.ReactNode;
}

export const AuroraLayout: React.FC<AuroraLayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full bg-slate-50 selection:bg-cyan-200 selection:text-cyan-900">
      {/* Pastel Background Layers - Fixed to viewport */}
      <div className="fixed inset-0 overflow-hidden z-0 pointer-events-none">
        {/* Soft base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50"></div>
        
        {/* Animated Pastel Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob"></div>
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob animation-delay-4000"></div>
        
        {/* Subtle texture for paper feel */}
        <div className="absolute inset-0 opacity-[0.4]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%239C92AC' fill-opacity='0.05' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='1'/%3E%3Ccircle cx='13' cy='13' r='1'/%3E%3C/g%3E%3C/svg%3E")` }}></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full min-h-screen flex flex-col text-slate-800 overflow-x-hidden">
        {children}
      </div>
    </div>
  );
};