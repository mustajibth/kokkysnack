
import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-20 bg-amber-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/kitchen/800/1000" 
                alt="Kokky Snack Kitchen" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-2xl shadow-xl max-w-xs hidden sm:block">
              <p className="text-orange-600 font-bold text-4xl mb-1">10+</p>
              <p className="text-slate-800 font-semibold mb-2">Tahun Pengalaman</p>
              <p className="text-slate-500 text-sm">Menjaga resep warisan keluarga untuk kepuasan lidah Anda.</p>
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">Cerita Kokky Snack</h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Berawal dari dapur mungil di sudut kota, Kokky Snack lahir dari semangat untuk melestarikan cita rasa camilan tradisional Indonesia dengan kemasan dan standar kualitas modern.
              </p>
              <p>
                Kami percaya bahwa camilan bukan sekadar pengganjal lapar, tapi bagian dari perayaan kecil dalam kehidupan sehari-hari—saat berkumpul bersama keluarga, teman, atau sekadar waktu luang sendiri.
              </p>
              <p>
                Setiap butir kacang, setiap iris kripik, dan setiap gigitan pia kami buat dengan pengawasan ketat untuk memastikan kebersihan dan rasa yang konsisten.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="flex flex-col space-y-2">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="font-bold text-slate-800">Bahan Alami</h4>
                <p className="text-sm text-slate-500">Tanpa bahan pengawet berbahaya.</p>
              </div>
              <div className="flex flex-col space-y-2">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 mb-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="font-bold text-slate-800">Selalu Fresh</h4>
                <p className="text-sm text-slate-500">Dibuat setiap hari sesuai pesanan.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
