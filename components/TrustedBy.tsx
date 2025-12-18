import React from 'react';

export const TrustedBy: React.FC = () => {
  return (
    <section className="w-full py-20 bg-black flex flex-col items-center justify-center space-y-12">
      <div className="flex flex-col items-center space-y-4">
        {/* Avatars */}
        <div className="flex -space-x-3">
          {[1, 2, 3, 4].map((i) => (
            <img 
              key={i}
              src={`https://i.pravatar.cc/100?img=${i + 10}`} 
              alt="User" 
              className="w-10 h-10 rounded-full border-2 border-black grayscale opacity-80 hover:grayscale-0 transition-all"
            />
          ))}
        </div>
        
        <p className="text-gray-400 text-sm font-light">
          Trusted by 1000+ people <br className="md:hidden" /> from the brands like
        </p>
      </div>

      {/* Brand Logos */}
      <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-70">
        <span className="text-xl tracking-[0.2em] font-sans text-white">AETHER</span>
        <span className="text-xl font-serif italic text-white">Perfect Days</span>
        <span className="text-xl font-medium tracking-tight text-white">Rasala</span>
        <span className="text-xl font-light tracking-widest text-white">Chromatic</span>
      </div>
    </section>
  );
};