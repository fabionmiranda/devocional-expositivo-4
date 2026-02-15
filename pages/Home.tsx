
import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Star, ShieldCheck, Zap, ChevronRight, Scroll, Flame, Target, Sparkles, Feather, Library } from 'lucide-react';
import DevotionalLogo from '../components/BibleLogo';
import { METHOD_SECTIONS, OT_BOOKS, NT_BOOKS } from '../constants';

const Home: React.FC = () => {
  const booksByCategory = (books: any[]) => {
    return books.reduce((acc: any, book) => {
      if (!acc[book.category]) acc[book.category] = [];
      acc[book.category].push(book);
      return acc;
    }, {});
  };

  const otCategorized = booksByCategory(OT_BOOKS);
  const ntCategorized = booksByCategory(NT_BOOKS);

  return (
    <div className="relative pb-32 overflow-x-hidden">
      {/* Background Decorativo Geral */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-20 opacity-[0.05]">
        <div className="absolute top-40 -left-20 transform -rotate-12 hidden md:block">
          <Scroll size={800} strokeWidth={0.3} className="text-amber-500" />
        </div>
        <div className="absolute bottom-40 right-10 transform rotate-12 hidden lg:block">
          <Feather size={900} strokeWidth={0.2} className="text-amber-500" />
        </div>
      </div>

      {/* Hero Section - Marca d'água de Texto */}
      <div className="absolute top-[15%] left-[-5%] watermark-text text-[15rem] md:text-[25rem] opacity-5 -rotate-12">
        Devocional
      </div>

      {/* 1️⃣ HERO SECTION */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center px-6 pt-12 text-center relative overflow-hidden">
        {/* Marca d'água de Imagem (Bíblia Estilizada) Atrás da Headline */}
        <div className="image-watermark flex items-center justify-center">
            <Library size={1000} strokeWidth={0.1} className="text-amber-500" />
        </div>

        <div className="container mx-auto flex flex-col items-center relative z-10">
          <div className="animate-in fade-in zoom-in duration-1000">
            <DevotionalLogo layout="centered" />
          </div>

          <div className="mt-16 md:mt-24 max-w-4xl space-y-12 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
            <p className="text-3xl sm:text-4xl md:text-5xl text-white font-display italic font-light leading-snug drop-shadow-lg">
              "A exposição fiel das Escrituras é o fogo que aquece o coração e a luz que guia a razão."
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
              <Link to="/#biblioteca" className="group relative w-full sm:w-auto px-16 py-6 bg-amber-500 text-black font-sans-modern font-black tracking-widest text-lg rounded-full overflow-hidden transition-all hover:scale-105 shadow-[0_0_60px_rgba(212,175,55,0.5)] active:scale-95">
                INICIAR JORNADA
              </Link>
              <Link to="/#modelo" className="font-sans-modern tracking-[0.2em] text-white/80 hover:text-amber-500 transition-colors uppercase text-[11px] font-bold border-b border-white/50 pb-2">
                Conhecer o Modelo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2️⃣ MODELO P.A.L.A.V.R.A */}
      <section id="modelo" className="container mx-auto px-6 scroll-mt-24 py-32">
        <div className="mb-24 text-center">
          <span className="font-sans-modern text-amber-500 tracking-[0.5em] uppercase text-xs font-bold">O Protocolo Devocional</span>
          <h2 className="text-5xl sm:text-6xl md:text-8xl font-display italic text-white mt-4 mb-4">
            P.A.L.A.V.R.A
          </h2>
          <div className="h-[2px] w-48 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {METHOD_SECTIONS.map((step) => (
            <div key={step.id} className="glass-card p-12 rounded-[2.5rem] group relative overflow-hidden">
              <div className="absolute -top-6 -right-6 text-amber-500/10 font-sans-modern text-9xl font-black">{step.id}</div>
              <div className="w-16 h-16 bg-amber-500/20 border border-amber-500/40 rounded-2xl flex items-center justify-center text-amber-500 mb-10 transition-all group-hover:bg-amber-500 group-hover:text-black shadow-lg">
                {step.icon}
              </div>
              <h4 className="text-white font-sans-modern text-xl mb-4 tracking-widest font-black uppercase">
                {step.title}
              </h4>
              <p className="text-white/90 leading-relaxed text-xl font-garamond italic">
                Um mergulho estruturado para que o Verbo Eterno molde sua realidade diária com clareza e autoridade.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3️⃣ EXEMPLO - JOÃO 1 */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-amber-500/[0.04] -z-10" />
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto glass-card p-12 md:p-24 rounded-[4rem] relative overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="space-y-12">
                <span className="text-amber-500 font-sans-modern tracking-[0.4em] uppercase text-[10px] font-black block">Terminal Expositivo</span>
                <h2 className="text-6xl md:text-8xl font-display font-light text-white leading-none">João <span className="italic font-bold text-amber-500 fire-pulse">1</span></h2>
                <div className="sacred-line w-full" />
                <p className="text-white text-2xl font-garamond italic leading-relaxed">
                  "No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus."
                </p>
                <div className="space-y-8">
                  <div className="flex gap-6 items-start">
                    <Sparkles className="text-amber-500 shrink-0 mt-1" size={24} />
                    <p className="text-white/90 text-2xl font-garamond italic">Contemple a majestade do Verbo que se fez carne para nos resgatar.</p>
                  </div>
                </div>
              </div>
              
              <div className="relative group text-center">
                <div className="bg-black/60 p-16 border border-white/20 rounded-[3rem] space-y-10 backdrop-blur-md">
                  <p className="font-display italic text-white text-3xl leading-snug">"O Verbo habitou entre nós, cheio de graça e de verdade."</p>
                  <Link to="/livro/joao" className="inline-block w-full py-6 bg-amber-500 text-black font-sans-modern font-black text-center rounded-full hover:bg-white transition-all tracking-[0.2em] text-xs uppercase shadow-2xl">
                    ESTUDO COMPLETO
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ & 6️⃣ BIBLIOTECA BÍBLICA - Roteamento para todos os livros */}
      <section id="biblioteca" className="container mx-auto px-6 space-y-40 scroll-mt-24">
        {/* Antigo Testamento */}
        <div className="scroll-mt-28">
          <div className="flex flex-col md:flex-row items-center md:items-baseline gap-10 mb-20 border-b border-white/30 pb-12">
            <h2 className="text-5xl md:text-8xl font-display italic font-light text-white leading-none">
              Antigo <span className="font-bold text-amber-500">Testamento</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {Object.entries(otCategorized).map(([cat, books]: [string, any]) => (
              <div key={cat} className="space-y-10 p-12 glass-card rounded-[3rem] group">
                <h3 className="text-amber-500 font-sans-modern text-sm tracking-[0.4em] uppercase font-black border-b border-amber-500/30 pb-6">{cat}</h3>
                <div className="flex flex-wrap gap-4">
                  {books.map((book: any) => (
                    <Link 
                      to={`/livro/${book.id}`} 
                      key={book.id} 
                      className="px-5 py-2.5 bg-white/10 border border-white/20 text-white rounded-xl hover:border-amber-500 hover:text-amber-500 hover:bg-white/20 transition-all text-[11px] font-sans-modern font-bold uppercase tracking-widest text-center"
                    >
                      {book.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Novo Testamento */}
        <div className="scroll-mt-28">
          <div className="flex flex-col md:flex-row items-center md:items-baseline gap-10 mb-20 border-b border-white/30 pb-12">
            <h2 className="text-5xl md:text-8xl font-display italic font-light text-white leading-none">
              Novo <span className="font-bold text-amber-500">Testamento</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {Object.entries(ntCategorized).map(([cat, books]: [string, any]) => (
              <div key={cat} className="space-y-10 p-12 bg-amber-500/[0.08] border border-amber-500/30 rounded-[3rem]">
                <h3 className="text-amber-500 font-sans-modern text-sm tracking-[0.4em] uppercase font-black border-b border-amber-500/30 pb-6">{cat}</h3>
                <div className="flex flex-wrap gap-4">
                  {books.map((book: any) => (
                    <Link 
                      to={`/livro/${book.id}`} 
                      key={book.id} 
                      className="px-5 py-2.5 bg-black/60 border border-amber-500/40 text-white rounded-xl hover:border-amber-500 hover:text-amber-500 transition-all flex items-center gap-2 text-[11px] font-sans-modern font-bold uppercase tracking-widest shadow-lg"
                    >
                      {book.name} <Zap size={12} className="text-amber-500" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL */}
      <section className="container mx-auto px-6 text-center py-56">
        <h2 className="text-7xl sm:text-9xl md:text-[11rem] font-display italic font-light text-white leading-[0.8] tracking-tight mb-20 drop-shadow-2xl">
          Habite <br /> <span className="font-bold text-amber-500 shimmer-text">na Palavra.</span>
        </h2>
        <Link to="/#home" className="inline-block px-20 py-8 border-2 border-amber-500 text-amber-500 font-sans-modern font-black text-xs tracking-[0.6em] hover:bg-amber-500 hover:text-black transition-all rounded-full uppercase shadow-2xl">
          Reacender a Chama
        </Link>
      </section>
    </div>
  );
};

export default Home;
