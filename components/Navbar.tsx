
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Desenvolvimento', path: '/desenvolvimento' },
    { name: 'Seja Alfa', path: '/seja-alfa' },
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
          <Link to="/seja-alfa" className="px-5 py-2 gold-bg text-black text-xs font-bold rounded-full hover:bg-yellow-600 transition-all uppercase tracking-widest">
            Quero ser Alfa
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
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
              Quero ser Alfa
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
