
import React, { useState } from 'react';
import { View } from '../types';

interface NavbarProps {
  activeView: View;
  setView: (view: View) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeView, setView }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Beranda', view: View.HOME },
    { name: 'Produk', view: View.PRODUCTS },
    { name: 'Tentang Kami', view: View.ABOUT },
    { name: 'Kontak', view: View.CONTACT },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-orange-100">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => setView(View.HOME)}
          >
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
              K
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              Kokky Snack
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.view}
                onClick={() => setView(link.view)}
                className={`text-sm font-medium transition-colors hover:text-orange-500 ${activeView === link.view ? 'text-orange-600' : 'text-slate-600'
                  }`}
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => setView(View.ADMIN)}
              className="bg-slate-800 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-700 transition"
            >
              Control Panel
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute top-20 left-0 w-full bg-white border-t border-orange-100 shadow-xl transition-all duration-300 ease-in-out transform origin-top ${isOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'}`}>
        <div className="py-4 px-4 space-y-4">
          {navLinks.map((link) => (
            <button
              key={link.view}
              onClick={() => {
                setView(link.view);
                setIsOpen(false);
              }}
              className={`block w-full text-left px-4 py-2 text-base font-medium rounded-lg transition-colors ${activeView === link.view ? 'text-orange-600 bg-orange-50' : 'text-slate-600 hover:bg-slate-50'
                }`}
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => {
              setView(View.ADMIN);
              setIsOpen(false);
            }}
            className="block w-full text-left px-4 py-2 text-base font-medium text-slate-800 border-t pt-4 hover:bg-slate-50 rounded-lg transition-colors"
          >
            Control Panel
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
