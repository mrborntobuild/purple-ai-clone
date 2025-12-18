import React from 'react';

export const Features: React.FC = () => {
  return (
    <section className="py-24 bg-black px-4 md:px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
                <div className="inline-flex items-center px-3 py-1 rounded-full border border-white/20 bg-white/5">
                    <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Features</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-medium text-white tracking-tight">
                    What you can do with Purple
                </h2>
                <p className="text-gray-400 max-w-lg text-sm md:text-base">
                    Level up your prompt workflow with tools built for speed, clarity, and creativity.
                </p>
            </div>
            <button className="px-5 py-2 rounded-full bg-[#1c1c1e] text-white text-sm hover:bg-[#2c2c2e] transition-colors border border-white/10">
                All features
            </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Card 1: Smart Optimization */}
            <div className="bg-[#111] rounded-2xl p-6 border border-white/10 flex flex-col justify-between h-[400px] relative overflow-hidden group hover:border-purple-500 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] transition-all duration-300">
                <div className="flex-1 flex flex-col justify-center items-center relative z-10">
                    <div className="text-2xl font-serif text-gray-500 text-center leading-relaxed">
                        <span className="text-4xl absolute -top-4 -left-2 opacity-30">“</span>
                        <span className="bg-white/10 text-white px-1">Make</span> this prompt sound more confident: I'm not sure if this is right.
                    </div>
                    <div className="mt-8 flex items-center justify-between w-full bg-white text-black px-4 py-2 rounded-full text-xs font-medium cursor-pointer hover:bg-gray-200 transition-colors">
                         <span className="flex items-center gap-2">
                             <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
                             Optimize with Purple
                         </span>
                         <span className="text-gray-500 text-[10px] border border-gray-300 rounded px-1">B</span>
                    </div>
                </div>
                <div className="mt-6 z-10">
                    <h3 className="text-lg font-medium text-white mb-1 group-hover:text-purple-400 transition-colors">Smart optimization</h3>
                    <p className="text-gray-500 text-sm">Instantly improve clarity, tone, and impact.</p>
                </div>
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 pointer-events-none"></div>
            </div>

            {/* Card 2: AI Tone Control */}
            <div className="bg-[#111] rounded-2xl p-6 border border-white/10 flex flex-col justify-between h-[400px] relative overflow-hidden group hover:border-purple-500 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] transition-all duration-300">
                 <div className="flex-1 flex items-center justify-center relative">
                    {/* Simulated Radial Menu */}
                    <div className="relative w-40 h-40 rounded-full border border-dashed border-white/20 flex items-center justify-center group-hover:border-purple-500/30 transition-colors">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#222] px-2 py-1 rounded text-[10px] text-gray-400 border border-white/10">Playful</div>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white text-black px-3 py-1 rounded-full text-[10px] font-medium shadow-lg">Friendly</div>
                        <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#222] px-2 py-1 rounded text-[10px] text-gray-400 border border-white/10 rotate-90 origin-center transform -translate-x-4">Formal</div>
                        <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 bg-[#222] px-2 py-1 rounded text-[10px] text-gray-400 border border-white/10 rotate-90 origin-center transform translate-x-4">Bold</div>
                        
                        <div className="w-20 h-20 bg-black rounded-full border border-white/20 flex items-center justify-center z-10 group-hover:border-purple-500/50 transition-colors">
                            <div className="text-center">
                                <span className="text-2xl text-white">”</span>
                                <div className="text-[8px] text-gray-400 leading-tight">Let's get<br/>started</div>
                            </div>
                        </div>
                        {/* Connecting lines */}
                        <div className="absolute inset-0 border border-white/5 rounded-full scale-75 group-hover:border-purple-500/20 transition-colors"></div>
                    </div>
                 </div>
                 <div className="mt-6 relative z-10">
                    <h3 className="text-lg font-medium text-white mb-1 group-hover:text-purple-400 transition-colors">AI tone control</h3>
                    <p className="text-gray-500 text-sm">Switch between formal, playful, or bold styles.</p>
                </div>
            </div>

            {/* Card 3: Prompt Library */}
            <div className="bg-[#111] rounded-2xl p-6 border border-white/10 flex flex-col justify-between h-[400px] relative overflow-hidden group hover:border-purple-500 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] transition-all duration-300">
                 <div className="flex-1 p-2 relative">
                    <div className="bg-[#1c1c1e] w-full h-full rounded-lg p-3 space-y-3 overflow-hidden border border-white/5 group-hover:border-purple-500/20 transition-colors">
                        <div className="flex items-center justify-between pb-2 border-b border-white/5">
                            <div className="w-4 h-4 bg-white/20 rounded-full"></div>
                            <div className="w-4 h-4 border border-white/20 rounded"></div>
                        </div>
                        <div className="space-y-2">
                             <div className="h-2 w-16 bg-white/10 rounded"></div>
                             <div className="h-8 bg-black/50 rounded flex items-center px-2 text-[10px] text-gray-500 gap-2 border border-white/5">
                                 <div className="w-3 h-3 rounded-full border border-gray-600"></div> Search chat
                             </div>
                             <div className="space-y-1 pt-2">
                                <div className="flex items-center gap-2 text-[10px] text-gray-400 p-1 hover:bg-white/5 rounded">
                                    <span className="w-3 h-3 bg-white/10 rounded-sm"></span> Library
                                </div>
                                <div className="flex items-center gap-2 text-[10px] text-gray-400 p-1 hover:bg-white/5 rounded">
                                    <span className="w-3 h-3 bg-white/10 rounded-sm"></span> Favorites
                                </div>
                             </div>
                             <div className="pt-2 pl-2 space-y-2">
                                 <div className="text-[9px] text-gray-600">#working</div>
                                 <div className="text-[9px] text-gray-600">#design</div>
                                 <div className="text-[9px] text-gray-600">#development</div>
                             </div>
                        </div>
                    </div>
                 </div>
                 <div className="mt-6 relative z-10">
                    <h3 className="text-lg font-medium text-white mb-1 group-hover:text-purple-400 transition-colors">Prompt library</h3>
                    <p className="text-gray-500 text-sm">Save, tag, and organize your favorite prompts.</p>
                </div>
            </div>

            {/* Card 4: Templates */}
            <div className="bg-[#111] rounded-2xl p-6 border border-white/10 flex flex-col justify-between h-[400px] relative overflow-hidden group hover:border-purple-500 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] transition-all duration-300">
                 <div className="flex-1 relative pt-2">
                    <div className="flex gap-2 mb-4 overflow-hidden">
                        <span className="px-2 py-1 rounded bg-[#222] text-[10px] text-gray-300 border border-white/10 flex items-center gap-1">
                             <span className="w-2 h-2 rounded-full bg-purple-500"></span> Image
                        </span>
                        <span className="px-2 py-1 rounded bg-[#222] text-[10px] text-gray-300 border border-white/10 flex items-center gap-1">
                             <span className="w-2 h-2 rounded-full bg-blue-500"></span> Prompt
                        </span>
                        <span className="px-2 py-1 rounded bg-[#222] text-[10px] text-gray-300 border border-white/10 flex items-center gap-1">
                             <span className="w-2 h-2 rounded-full bg-green-500"></span> Workflow
                        </span>
                    </div>
                    
                    <div className="space-y-3">
                        <div className="bg-[#1c1c1e] p-3 rounded-xl border border-white/5 relative group-hover:border-purple-500/20 transition-colors">
                             <div className="text-[10px] text-gray-400 mb-1">Create me a</div>
                             <div className="bg-white text-black text-xs px-2 py-1 rounded-md inline-block font-medium mb-1">"Purple horse logo"</div>
                             <div className="text-[10px] text-gray-400 flex items-center gap-1">
                                 with using <span className="bg-white/10 px-1 rounded text-white flex items-center gap-0.5"><span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span> ChatGPT</span>
                             </div>
                        </div>
                        <div className="px-2 flex justify-end">
                             <button className="text-[10px] bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded-full flex items-center gap-1 transition-colors">
                                 Start <svg className="w-2 h-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                             </button>
                        </div>
                    </div>
                 </div>
                 <div className="mt-6 relative z-10">
                    <h3 className="text-lg font-medium text-white mb-1 group-hover:text-purple-400 transition-colors">Templates</h3>
                    <p className="text-gray-500 text-sm">Use ready-made prompts for ChatGPT, Midjourney, and more.</p>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};