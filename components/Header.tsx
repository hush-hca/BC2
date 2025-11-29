import React from 'react';
import { Menu } from 'lucide-react';

interface HeaderProps {
  onGetCard: () => void;
}

const Header: React.FC<HeaderProps> = ({ onGetCard }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#02050e]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Logo Icon */}
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center rotate-3 shadow-[0_0_15px_rgba(37,99,235,0.5)]">
            <div className="w-4 h-4 bg-white rounded-sm" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">BaseCard</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
           <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Vision</a>
           <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Economy</a>
           <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Developers</a>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onGetCard}
            className="hidden sm:block bg-white text-black px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-gray-200 transition-colors shadow-lg shadow-white/10"
          >
            GET MY CARD
          </button>
          <button className="md:hidden text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;