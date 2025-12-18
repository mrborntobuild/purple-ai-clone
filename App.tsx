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
    </div>
  );
};

export default App;