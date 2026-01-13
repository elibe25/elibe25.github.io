
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getQuickAdvice } from '../services/gemini';

const Home: React.FC = () => {
  const [advice, setAdvice] = useState<string>('Carregando sabedoria...');

  useEffect(() => {
    const fetchAdvice = async () => {
      try {
        const res = await getQuickAdvice('Disciplina Masculina');
        setAdvice(res || 'A disciplina é a liberdade.');
      } catch (e) {
        setAdvice('A disciplina é o que separa os homens dos meninos.');
      }
    };
    fetchAdvice();
  }, []);

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1490131784822-b56a45664a9a?auto=format&fit=crop&q=80&w=2000" 
            alt="Foco Masculino" 
            className="w-full h-full object-cover opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black"></div>
        </div>

        <div className="relative z-10 max-w-4xl text-center">
          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-tight uppercase">
            Desenvolva sua <span className="gold-text">confiança</span>, presença e mentalidade.
          </h1>
          <p className="text-lg md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto font-medium">
            Aprenda sedução natural, linguagem corporal e comunicação de alto nível com métodos reais.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/desenvolvimento" className="w-full sm:w-auto px-10 py-4 gold-bg text-black font-bold rounded-lg hover:scale-105 transition-transform uppercase tracking-widest">
              Acessar Conteúdo
            </Link>
            <Link to="/seja-alfa" className="w-full sm:w-auto px-10 py-4 border-2 gold-border gold-text font-bold rounded-lg hover:bg-amber-500/10 transition-colors uppercase tracking-widest">
              Conhecer Ebook
            </Link>
          </div>
        </div>
      </section>

      {/* Advice Section */}
      <section className="py-24 px-6 bg-zinc-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs font-bold gold-text uppercase tracking-widest mb-4 block">Conselho do Dia (IA)</span>
          <p className="text-2xl md:text-4xl italic text-gray-200 font-light leading-relaxed">
            "{advice}"
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-16 text-center tracking-tight">O PILAR DO HOMEM DE <span className="gold-text">VALOR</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Mentalidade Inabalável', desc: 'Controle suas emoções e domine seus pensamentos em qualquer situação.' },
            { title: 'Presença Física', desc: 'Ocupe seu espaço. Aprenda a subcomunicar autoridade e segurança.' },
            { title: 'Comunicação Alfa', desc: 'Fale menos, diga mais. Domine a arte da conversação e do carisma.' }
          ].map((item, i) => (
            <div key={i} className="p-8 glass rounded-2xl hover:border-amber-500/30 transition-all group">
              <div className="w-12 h-1 bg-amber-500 mb-6 group-hover:w-24 transition-all"></div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
