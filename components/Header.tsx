import React from 'react';
import { Button } from './ui/Button';

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 bg-[#7C3AED] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_10px_rgba(124,58,237,0.3)]">
          </div>
          <span className="font-serif text-2xl tracking-tight text-white font-medium">Purple</span>
        </div>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <Button variant="secondary" size="sm">Start here</Button>
        </div>
      </div>
    </header>
  );
};