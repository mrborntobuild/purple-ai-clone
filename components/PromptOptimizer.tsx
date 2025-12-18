import React, { useState } from 'react';
import { optimizePrompt } from '../services/gemini';
import { OptimizationTarget, OptimizationResult } from '../types';

export const PromptOptimizer: React.FC = () => {
  const [input, setInput] = useState('');
  const [target, setTarget] = useState<OptimizationTarget>(OptimizationTarget.CHATGPT);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OptimizationResult | null>(null);

  const handleOptimize = async () => {
    if (!input.trim()) return;

    setIsLoading(true);
    setResult(null);

    const data = await optimizePrompt(input, target);
    setResult({
        original: input,
        optimized: data.optimized,
        explanation: data.explanation
    });
    
    setIsLoading(false);
  };

  const suggestions = [
    "Make this prompt sound more confident: I'm not sure if this is right.",
    "Rewrite this to be shorter but still clear.",
    "Can you make this prompt sound more formal?"
  ];

  // Helper to get display label from Enum
  const getLabel = (t: OptimizationTarget) => {
      switch(t) {
          case OptimizationTarget.CHATGPT: return "Conversational";
          case OptimizationTarget.MIDJOURNEY: return "Image Generation";
          case OptimizationTarget.CODING: return "Coding";
          default: return t;
      }
  };

  return (
    <section className="relative w-full bg-black py-20 px-4 md:px-6 flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center space-y-6 mb-16 relative z-10">
            <div className="inline-block px-3 py-1 rounded-full border border-white/20 bg-white/5 text-[10px] tracking-widest uppercase text-gray-300">
                Badge
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-white">
                Try it instantly.
            </h2>
            <p className="text-gray-400 max-w-md mx-auto font-light leading-relaxed">
                Build smarter prompts faster — and keep them all in one organized place.
            </p>
        </div>

        {/* Main Interface Card */}
        <div className="w-full max-w-5xl mx-auto relative z-20">
            {/* Dark Container */}
            <div className="bg-[#18181b] rounded-3xl border border-white/5 shadow-2xl overflow-hidden min-h-[600px] flex flex-col relative">
                
                {/* Window Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
                    {/* Star Icon */}
                    <div className="w-8 h-8 flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                           <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                    </div>
                    
                    {/* Model Pill */}
                    <button className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#27272a] text-xs font-medium text-gray-300 hover:bg-[#333] transition-colors border border-white/5">
                        <span className="w-2 h-2 rounded-full bg-purple-500 flex items-center justify-center"></span>
                        v-mini
                        <svg className="w-3 h-3 text-gray-500 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>

                    {/* Avatar */}
                    <div className="w-8 h-8 rounded-full border border-white/10 overflow-hidden">
                         <img src="https://i.pravatar.cc/100?img=5" alt="Profile" className="w-full h-full object-cover opacity-90" />
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 flex flex-col items-center pt-16 px-6 md:px-20 relative">
                    
                    {!result ? (
                        <>
                            <h3 className="text-3xl md:text-4xl font-serif text-white mb-10 text-center">
                                What can I help with?
                            </h3>

                            {/* Input Container */}
                            <div className="w-full max-w-3xl bg-[#27272a]/50 rounded-2xl border border-white/5 p-4 relative group focus-within:ring-1 focus-within:ring-white/10 transition-all shadow-inner">
                                <textarea 
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Message to Purple"
                                    className="w-full bg-transparent text-white placeholder-gray-500 resize-none h-32 focus:outline-none text-lg p-2"
                                />
                                
                                <div className="flex items-center justify-between mt-2 px-1">
                                    <div className="flex items-center gap-3">
                                        <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#3f3f46]/50 text-gray-300 text-xs font-medium hover:bg-[#3f3f46] hover:text-white transition-colors">
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                            </svg>
                                            Add media
                                        </button>
                                        <button className="p-2 rounded-full bg-[#3f3f46]/30 text-gray-400 hover:bg-[#3f3f46]/50 hover:text-white transition-colors">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                            </svg>
                                        </button>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <button className="p-2 text-gray-400 hover:text-white transition-colors">
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                                            </svg>
                                        </button>
                                        <button 
                                            onClick={handleOptimize}
                                            disabled={isLoading || !input.trim()}
                                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                                                input.trim() 
                                                ? 'bg-[#3f3f46] text-white hover:bg-white hover:text-black' 
                                                : 'bg-[#27272a] text-gray-600 cursor-not-allowed'
                                            }`}
                                        >
                                            {isLoading ? (
                                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            ) : (
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Mode Pills */}
                            <div className="flex items-center gap-2 mt-8 mb-12">
                                {Object.values(OptimizationTarget).map((t) => {
                                    const label = getLabel(t);
                                    const isActive = target === t;
                                    return (
                                        <button 
                                            key={t}
                                            onClick={() => setTarget(t)}
                                            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                                                isActive 
                                                ? 'bg-[#27272a] text-white border border-white/10' 
                                                : 'text-gray-500 hover:text-gray-300'
                                            }`}
                                        >
                                            {label}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Suggestions */}
                            <div className="w-full max-w-3xl space-y-0 border-b border-white/5">
                                {suggestions.map((suggestion, idx) => (
                                    <button 
                                        key={idx}
                                        onClick={() => setInput(suggestion.split(':')[1]?.trim() || suggestion)}
                                        className="w-full text-left py-4 border-t border-white/5 text-gray-400 hover:text-white transition-colors text-base font-light"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="w-full max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                             <div className="flex items-center justify-between mb-8">
                                <h3 className="text-2xl font-serif text-white">Purple's Suggestion</h3>
                                <button 
                                    onClick={() => setResult(null)}
                                    className="text-sm text-gray-500 hover:text-white"
                                >
                                    Start over
                                </button>
                             </div>

                             <div className="space-y-6">
                                <div className="bg-[#27272a] rounded-xl p-6 border border-white/10">
                                    <div className="flex justify-between items-start mb-4">
                                        <span className="text-xs font-mono text-green-400 uppercase tracking-wider">Optimized Prompt</span>
                                        <button 
                                            onClick={() => navigator.clipboard.writeText(result.optimized)}
                                            className="text-gray-400 hover:text-white"
                                        >
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                            </svg>
                                        </button>
                                    </div>
                                    <p className="text-gray-200 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                                        {result.optimized}
                                    </p>
                                </div>

                                <div className="bg-[#27272a]/50 rounded-xl p-6 border border-white/5">
                                    <span className="text-xs font-mono text-blue-400 uppercase tracking-wider block mb-3">Reasoning</span>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        {result.explanation}
                                    </p>
                                </div>
                             </div>
                        </div>
                    )}

                </div>
            </div>
            
            {/* Background ambient glow behind card */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-purple-900/10 blur-[120px] -z-10 rounded-full"></div>
        </div>

    </section>
  );
};