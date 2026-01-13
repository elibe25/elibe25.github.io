
import React from 'react';
import { Link } from 'react-router-dom';

const Signup: React.FC = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full glass p-10 rounded-3xl border-white/5 shadow-2xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black mb-2 tracking-tighter">JUNTE-SE À ELITE</h1>
          <p className="text-gray-500">Inicie sua jornada de transformação.</p>
        </div>
        
        <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-amber-500 mb-2">Nome de Usuário</label>
            <input 
              type="text" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
              placeholder="Seu Nickname"
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-amber-500 mb-2">Email</label>
            <input 
              type="email" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
              placeholder="contato@exemplo.com"
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-amber-500 mb-2">Senha</label>
            <input 
              type="password" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
              placeholder="••••••••"
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-amber-500 mb-2">Confirmar Senha</label>
            <input 
              type="password" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
              placeholder="••••••••"
            />
          </div>
          
          <button className="w-full gold-bg text-black font-black py-4 rounded-xl hover:scale-[1.02] transition-transform uppercase tracking-widest mt-4">
            Criar Conta
          </button>
        </form>
        
        <div className="mt-8 text-center text-sm">
          <span className="text-gray-500">Já faz parte do time? </span>
          <Link to="/login" className="gold-text font-bold hover:underline">Entrar</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
