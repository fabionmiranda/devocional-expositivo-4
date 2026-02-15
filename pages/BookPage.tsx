
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Zap, Sparkles, Loader2, BookOpen, Quote } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { OT_BOOKS, NT_BOOKS, JOAO_1_CONTENT } from '../constants';

const BookPage: React.FC = () => {
  const { bookId } = useParams();
  const [loading, setLoading] = useState(false);
  const [devotional, setDevotional] = useState<any>(null);
  
  const allBooks = [...OT_BOOKS, ...NT_BOOKS];
  const book = allBooks.find(b => b.id === bookId);

  useEffect(() => {
    // Reset devotional when book changes
    setDevotional(null);
    if (bookId === 'joao') {
      setDevotional(JOAO_1_CONTENT);
    }
  }, [bookId]);

  const generateDevotional = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Crie um devocional expositivo para o livro de ${book?.name}. 
      Siga exatamente o método P.A.L.A.V.R.A estruturado em 6 partes:
      I - Vamos Ler?
      II - Vamos Entender?
      III - Vamos Orar?
      IV - Vamos Viver?
      V - Vamos Compartilhar?
      VI - Vamos Aprofundar?
      Foque no capítulo 1 deste livro. Seja profundo e teológico.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              verse: { type: Type.STRING },
              sections: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    content: { type: Type.STRING }
                  },
                  required: ["id", "title", "content"]
                }
              }
            },
            required: ["title", "verse", "sections"]
          }
        }
      });

      const data = JSON.parse(response.text || '{}');
      setDevotional(data);
    } catch (error) {
      console.error("Error generating devotional:", error);
      if (bookId !== 'joao') {
        setDevotional({
          title: `Mergulho Expositivo em ${book?.name}`,
          verse: `${book?.name} 1:1`,
          sections: [
            { id: "I", title: "Vamos Ler?", content: "Inicie a leitura do primeiro capítulo para contemplar o início da revelação divina através deste texto sagrado." },
            { id: "II", title: "Vamos Entender?", content: "Busque o contexto eterno e teológico deste livro. Como ele se conecta com o plano redentor de Cristo?" }
          ]
        });
      }
    } finally {
      setLoading(false);
    }
  };

  if (!book) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-white text-center font-sans-modern font-black tracking-widest">ARQUIVO NÃO ENCONTRADO</div>
    </div>
  );

  return (
    <div className="container mx-auto px-6 py-16">
      <Link to="/" className="inline-flex items-center gap-3 text-amber-500 font-sans-modern text-[10px] font-black tracking-[0.3em] mb-20 hover:translate-x-[-8px] transition-transform uppercase">
        <ChevronLeft size={14} /> Voltar à Biblioteca
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
        {/* Left Column */}
        <div className="space-y-16">
          <div className="relative">
            <h1 className="text-8xl md:text-9xl font-display italic font-light text-white leading-none drop-shadow-xl">{book.name}</h1>
            <p className="text-amber-500 font-sans-modern tracking-[0.5em] text-[10px] font-black mt-10 uppercase border-b border-amber-500/30 pb-8">
              {book.testament === 'AT' ? 'Fundação Teológica' : 'Cumprimento Messiânico'}
            </p>
            <div className="mt-8 font-garamond italic text-white/70 text-2xl">
              Gênero: {book.category}
            </div>
          </div>

          <div className="p-12 glass-card rounded-[3rem] space-y-8 shadow-xl">
            <h3 className="font-display italic text-white text-3xl">A Essência</h3>
            <p className="text-white leading-relaxed italic font-garamond text-2xl">
              "{book.name} é um elo vital na tapeçaria da redenção, revelando a glória inescrutável de Deus em cada linha."
            </p>
          </div>

          {!devotional && !loading && (
            <button 
              onClick={generateDevotional}
              className="w-full py-7 bg-amber-500 text-black font-sans-modern font-black tracking-[0.2em] text-xs rounded-full hover:scale-105 transition-all flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(212,175,55,0.4)] uppercase"
            >
              <Sparkles size={18} />
              EXECUTAR EXEGESE
            </button>
          )}
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-56 space-y-10">
              <Loader2 className="w-20 h-20 text-amber-500 animate-spin" />
              <div className="text-center space-y-6">
                <p className="font-sans-modern text-amber-500 text-xs font-black tracking-[0.5em] animate-pulse uppercase">Processando Revelação Sagrada...</p>
                <p className="text-white/60 font-garamond italic text-2xl">"A Tua Palavra é a Lâmpada."</p>
              </div>
            </div>
          ) : devotional ? (
            <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000">
              <div className="glass-card p-12 md:p-24 rounded-[4rem] relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-16 opacity-[0.05]">
                  <Quote className="w-64 h-64 text-amber-500" />
                </div>
                
                <header className="mb-24 border-b border-amber-500/30 pb-16">
                  <h2 className="text-5xl md:text-7xl font-display italic font-light text-white mb-8 leading-tight drop-shadow-lg">{devotional.title}</h2>
                  <div className="inline-flex items-center gap-6 text-amber-500 bg-amber-500/10 px-10 py-4 rounded-full font-sans-modern font-bold tracking-[0.3em] text-[10px] uppercase border border-amber-500/40">
                    <BookOpen size={14} />
                    {devotional.verse}
                  </div>
                </header>

                <div className="space-y-20">
                  {devotional.sections.map((section: any) => (
                    <div key={section.id} className="relative pl-20 group">
                      <div className="absolute left-0 top-0 w-12 h-12 rounded-full border border-amber-500/40 flex items-center justify-center text-amber-500 font-sans-modern font-black text-xs group-hover:bg-amber-500 group-hover:text-black transition-all shadow-md">
                        {section.id}
                      </div>
                      <h4 className="font-sans-modern text-white text-lg mb-6 tracking-widest font-black uppercase">{section.title}</h4>
                      <p className="text-white leading-relaxed text-3xl font-garamond italic">
                        {section.content}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-32 pt-16 border-t border-white/20 flex flex-col md:flex-row gap-12 justify-between items-center">
                  <div className="flex items-center gap-8">
                    <div className="w-16 h-16 bg-amber-500/20 border border-amber-500/40 rounded-2xl flex items-center justify-center text-amber-500 shadow-lg">
                      <Zap size={28} />
                    </div>
                    <div>
                      <p className="text-white font-sans-modern text-[10px] font-black tracking-[0.4em] uppercase">Sincronização Finalizada</p>
                      <p className="text-white/60 font-garamond italic text-xl">Soli Deo Gloria</p>
                    </div>
                  </div>
                  <button className="px-12 py-5 bg-amber-500 text-black font-sans-modern font-black text-[10px] tracking-[0.3em] rounded-full hover:bg-white transition-all uppercase shadow-xl">
                    Exportar Estudo
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[600px] flex items-center justify-center border border-dashed border-white/30 rounded-[4rem] p-24 text-center">
              <div className="max-w-md space-y-12">
                <BookOpen className="w-24 h-24 text-amber-500/10 mx-auto" />
                <p className="text-white/60 font-display italic text-3xl leading-snug">Inicie a análise de {book.name} para visualizar o conteúdo expositivo completo.</p>
                <button onClick={generateDevotional} className="text-amber-500 font-sans-modern font-black tracking-[0.5em] text-[10px] hover:text-white transition-colors uppercase border-b border-amber-500/30 pb-2">Ativar Sistema</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookPage;
