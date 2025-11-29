import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import EconomySection from './components/EconomySection';
import VideoGeneratorModal from './components/VideoGeneratorModal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#02050e] text-white selection:bg-blue-500/30">
      <Header onGetCard={() => setIsModalOpen(true)} />
      
      <main>
        <Hero />
        <EconomySection />
      </main>

      <footer className="py-12 border-t border-white/5 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} BaseCard. All rights reserved.</p>
      </footer>

      <VideoGeneratorModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default App;