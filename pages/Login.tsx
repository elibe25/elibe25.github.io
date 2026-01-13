
import React from 'react';
import { Link } from 'react-router-dom';

const Login: React.FC = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="max-w-md w-full glass p-10 rounded-3xl border-white/5 shadow-2xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black mb-2 tracking-tighter">BEM-VINDO DE VOLTA</h1>
          <p className="text-gray-500">Mantenha o foco em seus objetivos.</p>
        </div>
        
        <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-amber-500 mb-2">Usuário</label>
            <input 
              type="text" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-amber-500 transition-colors"
              placeholder="ex: wolf_alpha"
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-amber-500 mb-2">Senha</label>
            <input 
              type="password" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-amber-500 transition-colors"
              placeholder="••••••••"
            />
          </div>
          
          <button className="w-full gold-bg text-black font-black py-4 rounded-xl hover:scale-[1.02] transition-transform uppercase tracking-widest">
            Entrar
          </button>
        </form>
        
        <div className="mt-8 text-center text-sm">
          <span className="text-gray-500">Ainda não tem uma conta? </span>
          <Link to="/signup" className="gold-text font-bold hover:underline">Criar agora</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
