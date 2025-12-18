import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PromptOptimizer } from './components/PromptOptimizer';
import { TrustedBy } from './components/TrustedBy';
import { Features } from './components/Features';
import { CreatorTools } from './components/CreatorTools';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [showOptimizer, setShowOptimizer] = useState(false);

  const handleStartFree = () => {
    setShowOptimizer(true);
    // Smooth scroll to optimizer section
    setTimeout(() => {
      document.getElementById('optimizer-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden selection:bg-white selection:text-black">
      <Header />
      
      <main>
        <Hero onStartClick={handleStartFree} />
        
        <TrustedBy />

        <div id="optimizer-section">
          <PromptOptimizer />
        </div>

        <Features />
        
        <CreatorTools />
      </main>

      <Footer />
      
      {/* Floating Badge (Visual Only) */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold flex items-center shadow-lg cursor-pointer hover:bg-gray-200 transition-colors">
          <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L24 12L12 24L0 12L12 0Z" />
          </svg>
          Made with React
        </div>
      </div>
    </div>
  );
};

export default App;