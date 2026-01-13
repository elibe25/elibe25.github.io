
import React from 'react';

const SejaAlfa: React.FC = () => {
  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Sales Hero */}
        <div className="flex flex-col md:flex-row gap-16 items-center mb-32">
          <div className="w-full md:w-1/2">
            <div className="relative group">
              <div className="absolute -inset-4 bg-amber-500/20 blur-3xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
              <img 
                src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1000" 
                alt="Ebook Alpha" 
                className="relative rounded-3xl shadow-2xl border border-white/10 w-full object-cover aspect-[3/4]"
              />
              <div className="absolute top-8 right-8 gold-bg text-black px-4 py-2 font-black rounded-lg text-lg transform rotate-12">
                BEST SELLER
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter">
              SEJA <span className="gold-text">ALFA</span>: PODER E PRESENÇA.
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              O guia definitivo para o homem que cansou de ser comum. Descubra os fundamentos reais de mentalidade, sedução natural e comunicação confiante.
            </p>
            
            <div className="space-y-6 mb-12">
              {[
                'Mentalidade de Abundância e Foco',
                'Sedução Natural sem Jogos',
                'Linguagem Corporal de Alto Valor',
                'Comunicação Magnética'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full gold-bg flex items-center justify-center">
                    <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg font-bold text-gray-200">{item}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a 
                href="https://pay.kiwify.com/Tbv7VzN" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-6 bg-white text-black rounded-2xl hover:bg-gray-200 transition-all font-bold text-center group"
              >
                <span className="text-sm uppercase tracking-widest opacity-60 mb-1">Versão Português</span>
                <span className="text-lg mb-2">Comprar eBook</span>
                <span className="text-2xl font-black">€10,00</span>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </a>
              
              <a 
                href="https://pay.kiwify.com/OsOcD2C" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-6 glass text-white rounded-2xl hover:bg-white/10 transition-all font-bold text-center group border-amber-500/50"
              >
                <span className="text-sm uppercase tracking-widest opacity-60 mb-1">English Version</span>
                <span className="text-lg mb-2">Buy eBook</span>
                <span className="text-2xl font-black">€10.00</span>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="text-center max-w-3xl mx-auto mb-32">
          <h2 className="text-3xl font-black mb-8">POR QUE ESTE EBOOK?</h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Não vendemos fórmulas mágicas. Vendemos princípios. Este material foi desenhado para homens que buscam excelência real, não apenas atalhos sociais. O verdadeiro poder vem de dentro para fora.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SejaAlfa;
