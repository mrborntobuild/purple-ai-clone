import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white relative pt-32 overflow-hidden">
        
        {/* Main Content - Increased bottom padding to prevent overlap with the tree/hill */}
        <div className="max-w-7xl mx-auto px-6 relative z-10 pb-[400px] md:pb-[600px] lg:pb-[700px]">
            {/* Top Row */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
                {/* Brand & Newsletter */}
                <div className="md:col-span-4 space-y-8">
                     <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#7C3AED] rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(124,58,237,0.3)]">
                        </div>
                        <span className="font-serif text-2xl tracking-tight font-medium">Purple</span>
                    </div>
                    
                    <div className="space-y-4">
                        <p className="text-gray-400 text-sm">Think deeper, right smarter.</p>
                        <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                            <input 
                                type="email" 
                                placeholder="Enter your email..." 
                                className="bg-[#111] border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white/30 flex-1 bg-black/50 backdrop-blur-sm"
                            />
                            <button className="bg-white text-black px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
                                Submit
                            </button>
                        </form>
                    </div>

                     <div className="pt-8 text-xs text-gray-500">
                        Purple Inc. All rights reserved, 2025.
                    </div>
                </div>

                {/* Links Columns */}
                <div className="md:col-span-2 space-y-4">
                    <h4 className="text-sm font-semibold text-gray-400">Product</h4>
                    <ul className="space-y-3 text-sm text-gray-300">
                        <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Use cases</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
                    </ul>
                </div>

                <div className="md:col-span-2 space-y-4">
                    <h4 className="text-sm font-semibold text-gray-400">Resources</h4>
                    <ul className="space-y-3 text-sm text-gray-300">
                        <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                        <li><a href="#" className="hover:text-white transition-colors flex items-center gap-1">Help <span className="text-[10px]">↗</span></a></li>
                        <li><a href="#" className="hover:text-white transition-colors flex items-center gap-1">Tutorials <span className="text-[10px]">↗</span></a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Start here</a></li>
                    </ul>
                </div>
                
                 <div className="md:col-span-2 space-y-4">
                    <h4 className="text-sm font-semibold text-gray-400">Company</h4>
                    <ul className="space-y-3 text-sm text-gray-300">
                        <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Career</a></li>
                    </ul>
                </div>

                 <div className="md:col-span-2 space-y-4">
                    <h4 className="text-sm font-semibold text-gray-400">Legal</h4>
                    <ul className="space-y-3 text-sm text-gray-300">
                        <li><a href="#" className="hover:text-white transition-colors">Privacy policy</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Terms of use</a></li>
                    </ul>
                </div>
            </div>
            
            {/* Socials - Absolute positioning to match layout or just flow */}
            <div className="flex justify-end gap-6 text-sm text-gray-400 relative z-20">
                 <a href="#" className="hover:text-white">X (Twitter)</a>
                 <a href="#" className="hover:text-white">LinkedIn</a>
                 <a href="#" className="hover:text-white">Dribbble</a>
            </div>
        </div>

        {/* Tree Image at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 w-full pointer-events-none z-0">
             {/* w-full and h-auto ensures the image scales by width and shows full height, min-h ensures it's tall enough on mobile */}
             <img 
                src="https://vxsjiwlvradiyluppage.supabase.co/storage/v1/object/public/Test/5e14511661e6343abc8ea87291b74a0f_1765937445.png" 
                alt="Purple Tree Landscape" 
                className="w-full h-auto min-h-[800px] object-cover object-bottom opacity-90"
             />
             {/* Gradient to blend top of image into black background */}
             <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-black"></div>
        </div>
    </footer>
  );
};