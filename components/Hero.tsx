
import React from 'react';

interface HeroProps {
  onExplore: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-sm font-bold tracking-wide uppercase mb-6">
            ✨ Snack Tradisional dengan Sentuhan Modern
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-8">
            Kelezatan <span className="text-orange-600">Kokky Snack</span> di Setiap Gigitan.
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
            Menghadirkan aneka camilan lezat berkualitas tinggi dari bahan pilihan. Kami percaya setiap momen berharga layak ditemani dengan snack terbaik.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={onExplore}
              className="px-8 py-4 bg-orange-600 text-white rounded-xl font-bold text-lg hover:bg-orange-700 transition transform hover:-translate-y-1 shadow-lg shadow-orange-200"
            >
              Cek Menu Snack
            </button>
            <button className="px-8 py-4 bg-white text-slate-800 border-2 border-slate-200 rounded-xl font-bold text-lg hover:border-orange-200 hover:bg-orange-50 transition transform hover:-translate-y-1">
              Hubungi Kami
            </button>
          </div>

          <div className="mt-12 flex items-center space-x-6 text-slate-500">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/100/100`}
                  className="w-10 h-10 rounded-full border-2 border-white"
                  alt="Customer"
                />
              ))}
            </div>
            <p className="text-sm font-medium">
              <span className="text-orange-600 font-bold">1,000+</span> Pelanggan Puas
            </p>
          </div>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-20 right-0 -mr-20 w-1/2 h-full opacity-20 pointer-events-none hidden lg:block">
        <div className="w-[600px] h-[600px] bg-orange-400 rounded-full blur-3xl animate-pulse"></div>
      </div>
      <div className="absolute bottom-0 left-0 -ml-20 w-1/3 h-1/2 opacity-10 pointer-events-none">
        <div className="w-[400px] h-[400px] bg-amber-400 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default Hero;
