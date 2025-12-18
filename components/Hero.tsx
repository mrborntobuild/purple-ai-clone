import React from 'react';
import { Button } from './ui/Button';

interface HeroProps {
  onStartClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartClick }) => {
  return (
    <section className="relative min-h-screen flex flex-col items-center pt-40 px-6 overflow-hidden">
      
      {/* Background Image Composition */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* This creates the landscape effect from the screenshot using the provided image */}
        <div 
            className="absolute bottom-0 left-0 right-0 h-[90vh] bg-cover bg-[center_bottom] bg-no-repeat"
            style={{
                backgroundImage: `url('https://vxsjiwlvradiyluppage.supabase.co/storage/v1/object/public/Test/14bb36cd878b1f9551cc9147fac59443_1765940325_xpf2x22c%20(1).png')`,
                maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)'
            }}
        />
        {/* Gradient overlays to merge image with black bg */}
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-black/10 to-black"></div>
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto text-center space-y-8">
        
        {/* Pill Label */}
        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <span className="text-[10px] md:text-xs font-semibold tracking-widest text-gray-300 uppercase">
            Powerful AI Tool
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-white leading-[1.1]">
          AI filmmakers.<br />
          <span className="text-white">Limitless stories.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
          Create cinema-quality scenes, characters, and worlds with AI. No crew. No budget. Just vision.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
          <Button onClick={onStartClick} variant="primary" size="lg" className="min-w-[160px]">
            Start free
          </Button>
          <Button variant="secondary" size="lg" className="min-w-[160px]">
            Watch demo
          </Button>
        </div>

      </div>
    </section>
  );
};