
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="text-3xl font-extrabold tracking-tighter mb-4 inline-block">
            <span className="text-white">ALPHA</span>
            <span className="gold-text ml-1">CODE</span>
          </Link>
          <p className="text-gray-500 max-w-sm leading-relaxed">
            Conteúdo educativo para desenvolvimento pessoal masculino. Transformando homens comuns em líderes de si mesmos através de disciplina, comunicação e mentalidade.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6">Explore</h4>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li><Link to="/" className="hover:text-amber-500 transition-colors">Página Inicial</Link></li>
            <li><Link to="/desenvolvimento" className="hover:text-amber-500 transition-colors">Treinamentos</Link></li>
            <li><Link to="/seja-alfa" className="hover:text-amber-500 transition-colors">Ebook Premium</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Legal</h4>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li><a href="#" className="hover:text-amber-500">Privacidade</a></li>
            <li><a href="#" className="hover:text-amber-500">Termos</a></li>
            <li><a href="#" className="hover:text-amber-500">Suporte</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-600 text-xs text-center">
          &copy; {new Date().getFullYear()} Alpha Code. Domínio próprio e responsabilidade radical.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
