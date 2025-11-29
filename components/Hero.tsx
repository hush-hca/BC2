import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen pt-20 flex flex-col items-center justify-center overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center">
        {/* Video Container - Simulating the Glassmorphism Card Video */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/20 border border-white/10 bg-black/40 backdrop-blur-sm mb-12 group">
          
          {/* Attempt to load local file, fallback to placeholder */}
          <video 
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            src="Glassmorphism_Card_Video_Gerenation.mp4"
            poster="https://picsum.photos/1920/1080?blur=5"
          >
            {/* Fallback content if video fails to load (e.g. file missing) */}
             <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-900 to-blue-950">
                 <div className="text-center">
                    <div className="w-64 h-40 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl mx-auto mb-4 animate-pulse shadow-[0_0_50px_rgba(59,130,246,0.3)] flex items-center justify-center">
                        <span className="text-white/20 font-bold text-lg">BaseCard</span>
                    </div>
                    <p className="text-blue-300/50 text-sm">Video placeholder</p>
                 </div>
             </div>
          </video>
          
          <div className="absolute inset-0 bg-gradient-to-t from-[#02050e] via-transparent to-transparent opacity-60" />
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-gray-400 tracking-tight mb-6">
          Right people <br />
          Right time onchain
        </h1>
        
        <p className="text-blue-200/60 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Your identity, reputation, and opportunities synced in one glass card.
        </p>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white/50 rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
};

export default Hero;