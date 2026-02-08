
import React from 'react';
import { View } from '../types';

interface FooterProps {
  setView: (view: View) => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
  return (
    <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div 
              className="flex items-center space-x-2 cursor-pointer mb-6"
              onClick={() => setView(View.HOME)}
            >
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                K
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                Kokky Snack
              </span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed mb-6">
              Penyedia camilan berkualitas yang mengedepankan cita rasa dan keaslian bahan. Berlokasi di jantung kota untuk menemani setiap momen spesial Anda.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-800 mb-6">Navigasi</h4>
            <ul className="space-y-4">
              {['Beranda', 'Produk', 'Tentang Kami', 'Kontak'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => {
                      const v = item === 'Beranda' ? View.HOME : 
                                item === 'Produk' ? View.PRODUCTS :
                                item === 'Tentang Kami' ? View.ABOUT : View.CONTACT;
                      setView(v);
                      window.scrollTo(0, 0);
                    }}
                    className="text-slate-500 hover:text-orange-600 transition"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-800 mb-6">Layanan Pelanggan</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-orange-600 transition">Cara Pemesanan</a></li>
              <li><a href="#" className="text-slate-500 hover:text-orange-600 transition">Pengiriman</a></li>
              <li><a href="#" className="text-slate-500 hover:text-orange-600 transition">Reseller</a></li>
              <li><a href="#" className="text-slate-500 hover:text-orange-600 transition">Kebijakan Privasi</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400 space-y-4 md:space-y-0">
          <p>© 2024 Kokky Snack. Seluruh Hak Cipta Dilindungi.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-600">Instagram</a>
            <a href="#" className="hover:text-slate-600">Facebook</a>
            <a href="#" className="hover:text-slate-600">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
