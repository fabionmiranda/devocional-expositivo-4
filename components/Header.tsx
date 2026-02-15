
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, BookOpen } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-black/95 backdrop-blur-xl py-3 border-b border-white/10' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center border border-amber-500/40 group-hover:bg-amber-500 transition-colors">
            <BookOpen className="w-4 h-4 text-amber-500 group-hover:text-black transition-colors" />
          </div>
          <span className="font-sans-modern text-xs font-bold tracking-[0.4em] text-white uppercase">
            PALAVRA
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-12">
          {[
            { name: 'Início', path: '/' },
            { name: 'Modelo', path: '/#modelo' },
            { name: 'Biblioteca', path: '/#biblioteca' }
          ].map((item) => (
            <Link 
              key={item.name}
              to={item.path} 
              className="text-white/70 hover:text-amber-500 transition-colors font-sans-modern text-[11px] font-semibold tracking-widest uppercase"
            >
              {item.name}
            </Link>
          ))}
          <Link to="/#home" className="px-6 py-2 bg-amber-500/20 border border-amber-500/50 text-amber-500 font-bold font-sans-modern text-[10px] tracking-widest hover:bg-amber-500 hover:text-black transition-all rounded-full">
            ESTUDAR AGORA
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white p-2">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden fixed inset-0 h-screen bg-zinc-950 transition-transform duration-700 z-50 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-between items-center p-8 border-b border-white/5">
          <span className="font-sans-modern text-xs font-bold text-amber-500 tracking-widest uppercase italic">Devocional</span>
          <button onClick={closeMenu} className="text-white"><X size={28} /></button>
        </div>
        <nav className="flex flex-col items-center justify-center gap-10 h-full">
          {[
            { name: 'Início', path: '/' },
            { name: 'Modelo', path: '/#modelo' },
            { name: 'Biblioteca', path: '/#biblioteca' }
          ].map((item) => (
            <Link 
              key={item.name}
              to={item.path} 
              onClick={closeMenu} 
              className="text-4xl font-display italic text-white hover:text-amber-500 transition-colors"
            >
              {item.name}
            </Link>
          ))}
          <Link to="/#home" onClick={closeMenu} className="mt-8 px-12 py-4 bg-amber-500 text-black font-black font-sans-modern text-xs tracking-[0.2em] rounded-full uppercase">
            Começar Jornada
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
