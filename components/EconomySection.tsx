import React from 'react';
import { Wallet, CreditCard, User, Zap } from 'lucide-react';

const EconomySection: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-[#02050e]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column: The Orbit Diagram */}
        <div className="relative aspect-square max-w-lg mx-auto w-full flex items-center justify-center">
          {/* Orbital Rings */}
          <div className="absolute inset-0 rounded-full border border-dashed border-blue-800/30 animate-[spin_60s_linear_infinite]" />
          <div className="absolute inset-12 rounded-full border border-dashed border-blue-500/20 animate-[spin_40s_linear_infinite_reverse]" />
          
          {/* Center Hub */}
          <div className="relative z-10 w-32 h-32 rounded-full bg-gradient-to-b from-blue-900/50 to-blue-950/50 backdrop-blur-xl border border-blue-500/30 flex flex-col items-center justify-center shadow-[0_0_60px_rgba(37,99,235,0.2)]">
            <h3 className="text-3xl font-bold text-white">BC</h3>
            <span className="text-xs text-blue-300 uppercase tracking-widest mt-1">Token</span>
          </div>

          {/* Orbiting Elements - Using absolute positioning */}
          
          {/* Top: Create Card */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 flex flex-col items-center gap-3">
             <div className="w-12 h-12 rounded-xl bg-[#0b1221] border border-blue-500/30 flex items-center justify-center shadow-lg shadow-blue-900/20">
                <span className="text-white font-serif font-bold border border-white/20 px-1 rounded text-xs">ID</span>
             </div>
             <span className="text-sm font-semibold text-gray-300">Create Card</span>
          </div>

          {/* Right: Earn BC */}
          <div className="absolute right-0 top-1/2 translate-x-6 -translate-y-1/2 flex flex-col items-center gap-2">
             <span className="text-green-400 font-mono text-sm font-bold tracking-wider">+ EARN BC</span>
             <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-green-500/50" />
          </div>

          {/* Bottom: Apply Bounty */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-6 flex flex-col items-center gap-3">
             <div className="w-12 h-12 rounded-xl bg-[#0b1221] border border-purple-500/30 flex items-center justify-center shadow-lg shadow-purple-900/20">
                <Zap className="w-6 h-6 text-orange-400 fill-orange-400" />
             </div>
             <span className="text-sm font-semibold text-gray-300">Apply Bounty</span>
          </div>

          {/* Left: Spend BC */}
          <div className="absolute left-0 top-1/2 -translate-x-6 -translate-y-1/2 flex flex-col items-center gap-2">
             <span className="text-red-400 font-mono text-sm font-bold tracking-wider">- SPEND 100 BC</span>
             <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-red-500/50" />
          </div>

          {/* Connection Lines (Decorative SVG overlay) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
             <circle cx="50%" cy="50%" r="35%" fill="none" stroke="url(#blue-grad)" strokeWidth="1" strokeDasharray="4 4" />
             <defs>
               <linearGradient id="blue-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                 <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                 <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
                 <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
               </linearGradient>
             </defs>
          </svg>
        </div>

        {/* Right Column: Text Content */}
        <div className="relative">
          <h4 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-2">The Economy</h4>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-10 leading-tight">
            Bridging Identity <br /> & Opportunity
          </h2>

          <div className="bg-[#0f172a]/50 backdrop-blur-sm border border-white/5 rounded-2xl p-6 md:p-8 space-y-8">
            {/* Earn Item */}
            <div className="flex gap-5">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-green-900/20 border border-green-500/20 flex items-center justify-center">
                <Wallet className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Earn BC</h3>
                <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                  When you create your BaseCard, link your socials, or showcase your past work, you earn BC.
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px w-full bg-white/5 relative">
                <div className="absolute left-6 -top-4 bottom-0 w-px h-8 bg-gray-700 block md:hidden"></div> 
            </div>

            {/* Spend Item */}
            <div className="flex gap-5">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-red-900/20 border border-red-500/20 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Spend BC</h3>
                <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                  And when you apply for a bounty on Earn, you spend BC — for example, 100 BC per project.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default EconomySection;