
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Page } from '../App';

interface NavbarProps {
  onNavigate: (page: 'home' | 'course' | 'about' | 'method' | 'blog') => void;
  currentPage: Page;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (dest: 'home' | 'course' | 'about' | 'method' | 'blog') => {
    setIsMenuOpen(false);
    onNavigate(dest);
  };

  const menuItems = [
    { label: 'Az oktatóról', id: 'about' as const },
    { label: 'A módszerről', id: 'method' as const },
    { label: 'Tanfolyamok', id: 'course' as const },
    { label: 'Blog', id: 'blog' as const },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-4 pt-4 md:pt-6 pointer-events-none">
      <div 
        className={`mx-auto max-w-7xl transition-all duration-500 ease-out pointer-events-auto
          ${isScrolled 
            ? 'bg-white/95 backdrop-blur-lg shadow-[0_15px_40px_rgba(232,139,125,0.15)] py-3 px-6 rounded-full border border-white/50' 
            : 'bg-white/40 backdrop-blur-md py-4 px-8 rounded-[2rem] border border-white/30 shadow-sm'
          }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleLinkClick('home')}>
             <img 
              src="https://framerusercontent.com/images/qXCMhQM7hzzDqyUzYTcCEvJdbk.png" 
              alt="Viva La Aviva Logo" 
              className={`transition-all duration-300 object-contain ${isScrolled ? 'h-8 md:h-10' : 'h-10 md:h-14'}`}
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {menuItems.map((item) => (
              <button 
                key={item.id} 
                onClick={() => handleLinkClick(item.id)}
                className={`text-gray-600 hover:text-[#E88B7D] font-bold text-sm uppercase tracking-wider transition-all hover:scale-105 ${
                  (item.id === 'course' && currentPage === 'course-list') || 
                  (item.id === 'about' && currentPage === 'about') ||
                  (item.id === 'method' && currentPage === 'method') ||
                  (item.id === 'blog' && (currentPage === 'blog-list' || currentPage === 'blog-detail'))
                    ? 'text-[#E88B7D]' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
            <button className="bg-[#E88B7D] text-white px-8 py-2.5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-gray-900 transition-all transform hover:scale-105 shadow-md active:scale-95">
              Kapcsolat
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-gray-800 p-2 pointer-events-auto"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden transition-all duration-300 ease-in-out pointer-events-auto border border-gray-100 ${
        isMenuOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
      }`}>
        <div className="flex flex-col p-8 space-y-6">
          {menuItems.map((item) => (
            <button 
              key={item.id} 
              className="text-xl text-gray-800 font-black uppercase tracking-tight border-b border-gray-50 pb-2 text-left"
              onClick={() => handleLinkClick(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button className="bg-[#E88B7D] text-white px-6 py-4 rounded-2xl font-black uppercase tracking-widest shadow-lg">
            Kapcsolat
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
