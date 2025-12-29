
import React from 'react';
import { Check, Heart, Sparkles, Clock, Star, ShieldCheck, ArrowRight } from 'lucide-react';
import { Page } from '../App';

interface OvulaciosViewProps {
  onNavigate: (page: Page) => void;
}

const OvulaciosView: React.FC<OvulaciosViewProps> = ({ onNavigate }) => {
  const kinekAjanlom = [
    "Babára vágyó nőknek, a fogantatás támogatására",
    "Akiknek peteérési problémáik vagy elmaradó ovulációjuk van",
    "Akik szeretnék természetesen serkenteni a petefészek működését",
    "Lombik vagy inszemináció program előtt állóknak",
    "Akik szeretnék jobban rákapcsolódni a ciklusukra",
    "PCO-val vagy hormonális peteérési zavarokkal küzdőknek"
  ];

  const mibenTamogat = [
    "A petefészkek vérellátásának célzott fokozásában",
    "Az ovulációt megelőző hormonális folyamatok segítésében",
    "A petesejt érésének és repedésének támogatásában",
    "A méhnyálkahártya felépülésének optimalizálásában",
    "A fogantatás esélyeinek növelésében természetes úton",
    "A ciklus tudatos követésében és támogatásában"
  ];

  const otherCourses: { id: Page; title: string; img: string }[] = [
    { id: 'alaptanfolyam', title: 'Alaptanfolyam', img: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=2070&auto=format&fit=crop' },
    { id: 'gyakorlo', title: 'Gyakorló óra', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop' },
    { id: 'gatizom', title: 'Gátizomtorna', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop' }
  ];

  return (
    <div className="bg-[#FFFDFD] min-h-screen">
      <section className="pt-40 pb-20 bg-[#FDE8E4] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center lg:text-left">
          <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="inline-flex items-center space-x-2 bg-white/40 px-4 py-1.5 rounded-full text-[#E88B7D] text-xs font-bold uppercase tracking-widest mx-auto lg:mx-0">
              <Sparkles size={14} fill="#E88B7D" />
              <span>A termékenység támogatása</span>
            </div>
            <h1 className="text-6xl md:text-9xl font-black text-gray-900 leading-[0.9] uppercase tracking-tighter">
              Aviva <br />
              <span className="serif italic font-normal text-[#E88B7D]">Ovulációs torna</span>
            </h1>
            <div className="space-y-6 max-w-2xl mx-auto lg:mx-0">
              <p className="text-2xl md:text-3xl text-gray-900 font-bold leading-tight uppercase tracking-tight">
                Ébreszd fel a belső életerőd.
              </p>
              <p className="text-xl text-gray-600 font-light leading-relaxed">
                Speciális 15 perces gyakorlatsor, ami kifejezetten a ciklus ovulációs fázisára fókuszál. Segítsd a tested a legfontosabb napokon.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-40 reveal">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="lg:w-1/2 space-y-10">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tight leading-none">Mikor válaszd <br/><span className="text-[#E88B7D]">ezt a tornát?</span></h2>
                <div className="h-1.5 w-20 bg-[#E88B7D] rounded-full"></div>
              </div>
              <div className="space-y-6">
                {kinekAjanlom.map((item, i) => (
                  <div key={i} className="flex items-start space-x-5 group">
                    <div className="mt-1.5 bg-[#E88B7D] p-1.5 rounded-full text-white group-hover:scale-110 transition-transform shadow-md"><Check size={12} strokeWidth={4} /></div>
                    <p className="text-gray-700 font-medium leading-relaxed text-lg">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative group">
              <div className="absolute inset-0 bg-[#F9CFCC] rounded-tr-[10rem] rounded-bl-[10rem] rotate-3 scale-105 opacity-20 transition-transform group-hover:rotate-6"></div>
              <img 
                src="https://images.unsplash.com/photo-1518611012118-29a8d63ee0c2?q=80&w=2070&auto=format&fit=crop" 
                className="rounded-tr-[10rem] rounded-bl-[10rem] shadow-2xl relative z-10 w-full object-cover h-[550px]"
                alt="Fertility support"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-[#FDE8E4]/40 reveal">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase tracking-tight">Hogyan tanulhatod meg?</h2>
            <p className="text-xl text-gray-600 font-light mt-4">Ez a speciális sorozat az alaptanfolyam ismeretére épül.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto mb-20">
            <div className="bg-white p-12 rounded-tr-[4rem] rounded-bl-[4rem] shadow-xl border border-white">
              <Star className="text-[#E88B7D] mb-6" size={40} />
              <h3 className="text-2xl font-black mb-4 uppercase">Személyes betanítás</h3>
              <p className="text-gray-600 leading-relaxed">Egyéni konzultáció keretében, ahol csak veled foglalkozom és a te ciklusodhoz igazítjuk a gyakorlást.</p>
            </div>
            <div className="bg-white p-12 rounded-tr-[4rem] rounded-bl-[4rem] shadow-xl border border-white">
              <ShieldCheck className="text-[#E88B7D] mb-6" size={40} />
              <h3 className="text-2xl font-black mb-4 uppercase">Szakmai támogatás</h3>
              <p className="text-gray-600 leading-relaxed">Pontos ütemterv a ciklusnapokhoz, hogy tudd, mikor és hányszor érdemes végezni a 15 perces sort.</p>
            </div>
          </div>
          <div className="bg-[#E88B7D] text-white p-12 rounded-tr-[5rem] rounded-bl-[5rem] shadow-2xl text-center max-w-2xl mx-auto">
            <h3 className="text-4xl font-black mb-6 uppercase tracking-tighter">Érdeklődj a részletekről</h3>
            <p className="text-lg opacity-90 mb-10">Mivel ez egy nagyon speciális terület, mindenképpen egyeztessünk előtte!</p>
            <button className="bg-white text-[#E88B7D] px-12 py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl transform hover:scale-105 transition-all">
              Kapcsolatfelvétel
            </button>
          </div>
        </div>
      </section>

      {/* Other Courses Navigator */}
      <section className="py-24 bg-white reveal border-t border-gray-50">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <h2 className="text-3xl font-black text-gray-900 mb-12 uppercase tracking-tight text-center">További tanfolyamaink</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {otherCourses.map(course => (
              <button 
                key={course.id} 
                onClick={() => onNavigate(course.id)}
                className="group relative bg-gray-50 rounded-tr-[2.5rem] rounded-bl-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 text-left w-full"
              >
                <div className="h-40 overflow-hidden">
                  <img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6 flex items-center justify-between">
                  <span className="font-black text-gray-900 uppercase tracking-tight text-sm">{course.title}</span>
                  <ArrowRight size={18} className="text-[#E88B7D] group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OvulaciosView;
