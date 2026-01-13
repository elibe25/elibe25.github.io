
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { UI_TRANSLATIONS } from '../translations';
import { Language } from '../types';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t = UI_TRANSLATIONS[language].nav;

  const navLinks = [
    { name: t.home, path: '/' },
    { name: t.dev, path: '/desenvolvimento' },
    { name: t.shop, path: '/seja-alfa' },
  ];

  const langs: { code: Language; label: string; flag: string }[] = [
    { code: 'pt', label: 'BR', flag: '🇧🇷' },
    { code: 'en', label: 'EN', flag: '🇺🇸' },
    { code: 'es', label: 'ES', flag: '🇪🇸' },
    { code: 'fr', label: 'FR', flag: '🇫🇷' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-extrabold tracking-tighter flex items-center">
          <span className="text-white">ALPHA</span>
          <span className="gold-text ml-1">CODE</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className="text-sm font-semibold text-gray-400 hover:text-white transition-colors"
            >
              {link.name}
            </Link>
          ))}
          
          <div className="flex items-center bg-white/5 rounded-full px-2 py-1 border border-white/10">
            {langs.map((l) => (
              <button
                key={l.code}
                onClick={() => setLanguage(l.code)}
                className={`px-2 py-1 rounded-full text-xs font-bold transition-all ${
                  language === l.code ? 'gold-bg text-black' : 'text-gray-500 hover:text-white'
                }`}
                title={l.label}
              >
                {l.flag}
              </button>
            ))}
          </div>

          <Link to="/seja-alfa" className="px-5 py-2 gold-bg text-black text-xs font-bold rounded-full hover:bg-yellow-600 transition-all uppercase tracking-widest">
            {t.cta}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-transparent text-white text-xs font-bold focus:outline-none"
            >
              {langs.map(l => <option key={l.code} value={l.code} className="bg-black">{l.flag} {l.label}</option>)}
            </select>
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/95 border-b border-white/10 p-6 space-y-4 flex flex-col">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              onClick={() => setIsOpen(false)}
              className="text-lg font-bold text-white border-b border-white/5 pb-2"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4">
            <Link to="/seja-alfa" onClick={() => setIsOpen(false)} className="block w-full px-5 py-3 gold-bg text-black text-center font-bold rounded-lg">
              {t.cta}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
