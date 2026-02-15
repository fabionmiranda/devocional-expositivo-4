
import React from 'react';
import { Mail, Instagram, Twitter, Shield, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-32 pb-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-32">
          <div className="col-span-1 md:col-span-2 space-y-10">
            <h3 className="font-sans-modern text-xl font-black text-amber-500 tracking-[0.6em] uppercase">PALAVRA</h3>
            <p className="text-white/80 max-w-sm leading-relaxed font-garamond italic text-2xl">
              Tecnologia e teologia em convergência para a glória do Verbo. Exposição fiel para uma geração que busca a Verdade Absoluta.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-white/40 hover:text-amber-500 transition-colors"><Instagram size={22} /></a>
              <a href="#" className="text-white/40 hover:text-amber-500 transition-colors"><Twitter size={22} /></a>
              <a href="#" className="text-white/40 hover:text-amber-500 transition-colors"><Mail size={22} /></a>
            </div>
          </div>
          
          <div className="space-y-10">
            <h4 className="font-sans-modern text-white/60 text-[10px] font-black tracking-[0.4em] uppercase">Ecossistema</h4>
            <nav className="flex flex-col gap-5 text-white/70 font-garamond italic text-xl">
              <a href="/" className="hover:text-amber-500 transition-colors">A Plataforma</a>
              <a href="/#modelo" className="hover:text-amber-500 transition-colors">O Modelo</a>
              <a href="/#biblioteca" className="hover:text-amber-500 transition-colors">Biblioteca</a>
            </nav>
          </div>

          <div className="space-y-10">
            <h4 className="font-sans-modern text-white/60 text-[10px] font-black tracking-[0.4em] uppercase">Newsletter</h4>
            <div className="space-y-4">
              <input 
                type="email" 
                placeholder="SEU_EMAIL" 
                className="bg-white/10 border border-white/20 px-6 py-4 text-white w-full focus:outline-none focus:border-amber-500/50 font-sans-modern text-xs tracking-widest rounded-xl placeholder:text-white/30"
              />
              <button className="w-full bg-amber-500 text-black py-4 font-black font-sans-modern text-[10px] tracking-widest uppercase rounded-xl hover:bg-white transition-all">
                Inscrever
              </button>
            </div>
          </div>
        </div>

        <div className="pt-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 text-white/50 font-sans-modern text-[9px] font-bold tracking-[0.5em] uppercase">
          <p>© 2026 PALAVRA SYSTEM / TECNOLOGIA A SERVIÇO DO REINO</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">SOLI DEO GLORIA <Heart size={10} className="text-amber-500" /></span>
            <Shield size={10} className="opacity-50" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
