import React, { useState } from 'react';

enum CreatorRole {
    DESIGNERS = 'Designers',
    WRITERS = 'Writers',
    MARKETERS = 'Marketers'
}

export const CreatorTools: React.FC = () => {
  const [activeRole, setActiveRole] = useState<CreatorRole>(CreatorRole.DESIGNERS);

  return (
    <section className="py-24 bg-black px-4 md:px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
                <div className="inline-flex items-center px-3 py-1 rounded-full border border-white/20 bg-white/5">
                    <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Badge</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-medium text-white tracking-tight">
                    Built for creators of all kinds
                </h2>
                <p className="text-gray-400 max-w-lg text-sm md:text-base">
                    Easily craft, refine, and manage prompts tailored for ChatGPT and Midjourney.
                </p>
            </div>
            
            <div className="flex gap-2">
                 {Object.values(CreatorRole).map((role) => (
                     <button
                        key={role}
                        onClick={() => setActiveRole(role)}
                        className={`px-4 py-2 text-sm font-medium transition-colors rounded-full ${activeRole === role ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
                     >
                         {role}
                     </button>
                 ))}
                 <div className="flex gap-2 ml-4">
                     <button className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/10">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                     </button>
                     <button className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/10">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                     </button>
                 </div>
            </div>
        </div>

        {/* Dynamic Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Card 1: Tone/Copy (Orangeish) */}
            <div className="bg-[#8b6f52] rounded-3xl p-8 flex flex-col justify-between min-h-[400px]">
                <div className="mb-8">
                     <span className="text-[10px] font-bold tracking-widest text-white/70 uppercase mb-4 block">Badge</span>
                     <h3 className="text-2xl font-serif text-white mb-4 leading-tight">Craft microcopy and UX text effortlessly.</h3>
                     <p className="text-white/70 text-sm">
                         Get clear, on-brand suggestions for buttons, error states, and onboarding flows — in seconds.
                     </p>
                </div>
                
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-white/90 text-sm">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        Instantly optimize short UI copy
                    </div>
                    <div className="flex items-center gap-3 text-white/90 text-sm">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
                        Tone control for different use cases
                    </div>
                    <div className="flex items-center gap-3 text-white/90 text-sm">
                         <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                        Save to collections for future prompts
                    </div>
                    <div className="flex items-center gap-3 text-white/90 text-sm">
                         <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" /></svg>
                        Reuse copy across multiple projects
                    </div>
                </div>
            </div>

            {/* Card 2: UI Visual (Dark) */}
            <div className="bg-[#1c1c1e] rounded-3xl p-8 border border-white/10 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
                <div className="text-center z-10">
                     <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                         <span className="text-xl">✨</span>
                     </div>
                     <div className="text-sm font-medium text-white mb-8">Created with Purple AI</div>
                     
                     {/* Sliders UI */}
                     <div className="bg-[#111] rounded-xl p-4 w-64 mx-auto border border-white/5 space-y-4">
                         <div className="space-y-2">
                             <div className="flex justify-between text-[10px] text-gray-400">
                                 <span>Base text size</span>
                                 <div className="flex gap-1 text-gray-500">
                                     <span>←</span><span>→</span>
                                 </div>
                             </div>
                             <div className="flex bg-[#222] rounded p-1">
                                 {[12, 14, 16, 18, 20].map(s => (
                                     <div key={s} className={`flex-1 text-center py-1 text-[10px] rounded ${s === 16 ? 'bg-white/10 text-white' : 'text-gray-500'}`}>{s}</div>
                                 ))}
                             </div>
                         </div>
                         
                         <div className="space-y-2">
                             <div className="flex justify-between text-[10px] text-gray-400">
                                 <span>Theme</span>
                             </div>
                             <div className="flex bg-[#222] rounded-full p-1 relative">
                                 <div className="w-1/3 text-center py-1 text-white text-[10px]">🌙</div>
                                 <div className="w-1/3 text-center py-1 text-gray-500 text-[10px]">☀️</div>
                                 <div className="w-1/3 text-center py-1 text-gray-300 text-[10px]">Auto</div>
                                 <div className="absolute top-1 left-1 w-[31%] h-[calc(100%-8px)] bg-white/10 rounded-full"></div>
                             </div>
                         </div>

                         <div className="space-y-2">
                             <div className="flex justify-between text-[10px] text-gray-400">
                                 <span>Style</span>
                                 <div className="flex gap-1 text-gray-500">
                                     <span>←</span><span>→</span>
                                 </div>
                             </div>
                             <div className="flex justify-between bg-[#222] rounded p-1 text-[9px] text-gray-400">
                                  <span>Split color</span>
                                  <span className="text-white">Monochromatic</span>
                                  <span>Complimen</span>
                             </div>
                         </div>
                     </div>
                </div>
                
                {/* Background glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-500/20 blur-[80px] -z-0"></div>
            </div>

            {/* Card 3: Writers (Brownish) */}
             <div className="bg-[#785c49] rounded-3xl p-8 flex flex-col justify-between min-h-[400px]">
                <div className="mb-8">
                     <span className="text-[10px] font-bold tracking-widest text-white/70 uppercase mb-4 block">Badge</span>
                     <h3 className="text-2xl font-serif text-white mb-4 leading-tight">Write smarter intros, titles, and more.</h3>
                     <p className="text-white/70 text-sm">
                         From blog hooks to tweet threads, Purple helps you ideate and polish in your own voice.
                     </p>
                </div>
                
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-white/90 text-sm">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Refine tone and structure
                    </div>
                    <div className="flex items-center gap-3 text-white/90 text-sm">
                         <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
                        Save and tag favorite prompts
                    </div>
                    <div className="flex items-center gap-3 text-white/90 text-sm">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                        Access writing-focused templates
                    </div>
                    <div className="flex items-center gap-3 text-white/90 text-sm">
                         <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                        Generate multiple takes with 1 click
                    </div>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};