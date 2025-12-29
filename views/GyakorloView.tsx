
import React from 'react';
import { Check, Heart, Sparkles, Clock, Star, Gift, ShieldCheck, ArrowRight } from 'lucide-react';
import { Page } from '../App';

interface GyakorloViewProps {
  onNavigate: (page: Page) => void;
}

const GyakorloView: React.FC<GyakorloViewProps> = ({ onNavigate }) => {
  const kinekAjanlom = [
    "Azoknak, akik már elvégezték az Aviva alaptanfolyamot",
    "Akik szeretnének közösségben, oktatói felügyelet mellett tornázni",
    "Akiknek nehéz otthon rávenniük magukat a rendszeres gyakorlásra",
    "Akik szeretnék pontosítani a mozdulataikat",
    "Akik heti szinten szeretnék támogatni a hormonrendszerüket",
    "Nőknek, akik vágynak egy támogató, női energiájú közegre"
  ];

  const mibenTamogat = [
    "A tanult mozdulatok elmélyítésében és pontos kivitelezésében",
    "A rendszeresség kialakításában, ami kulcsfontosságú az eredményekhez",
    "A hormonszint folyamatos szinten tartásában",
    "A stresszoldásban és a medencei terület vérkeringésének fokozásában",
    "Az önbizalom növelésében a saját tested irányítása felett",
    "Személyes kérdések megválaszolásában a gyakorlás közben",
    "A motiváció fenntartásában hosszú távon"
  ];

  const otherCourses: { id: Page; title: string; img: string }[] = [
    { id: 'alaptanfolyam', title: 'Alaptanfolyam', img: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=2070&auto=format&fit=crop' },
    { id: 'gatizom', title: 'Gátizomtorna', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop' },
    { id: 'ovulacios', title: 'Ovulációs torna', img: 'https://images.unsplash.com/photo-1518611012118-29a8d63ee0c2?q=80&w=2070&auto=format&fit=crop' }
  ];

  return (
    <div className="bg-[#FFFDFD] min-h-screen">
      <section className="pt-40 pb-20 bg-[#FDE8E4] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center lg:text-left">
          <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="inline-flex items-center space-x-2 bg-white/40 px-4 py-1.5 rounded-full text-[#E88B7D] text-xs font-bold uppercase tracking-widest mx-auto lg:mx-0">
              <Sparkles size={14} fill="#E88B7D" />
              <span>Gyakoroljunk együtt rendszeresen</span>
            </div>
            <h1 className="text-6xl md:text-9xl font-black text-gray-900 leading-[0.9] uppercase tracking-tighter">
              Aviva <br />
              <span className="serif italic font-normal text-[#E88B7D]">Gyakorló óra</span>
            </h1>
            <div className="space-y-6 max-w-2xl mx-auto lg:mx-0">
              <p className="text-2xl md:text-3xl text-gray-900 font-bold leading-tight uppercase tracking-tight">
                A rendszeresség a siker kulcsa.
              </p>
              <p className="text-xl text-gray-600 font-light leading-relaxed">
                60 perc, ami csak rólad szól. Frissítsd fel a tudásod, pontosítsd a mozdulataidat és töltsd fel a raktáraidat energiával.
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
                <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tight leading-none">Kinek szól <br/><span className="text-[#E88B7D]">a gyakorló óra?</span></h2>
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
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop" 
                className="rounded-tr-[10rem] rounded-bl-[10rem] shadow-2xl relative z-10 w-full object-cover h-[550px]"
                alt="Aviva Practice Group"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-40 bg-[#FFFDFD] relative overflow-hidden reveal">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#FDE8E4]/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
          <div className="text-center space-y-8 mb-24">
            <h2 className="text-5xl md:text-7xl font-black text-gray-900 uppercase tracking-tighter leading-none">
              Miért gyere <br />
              <span className="text-[#E88B7D]">gyakorló órára?</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {mibenTamogat.map((item, i) => (
              <div key={i} className="flex items-start space-x-6 p-8 md:p-10 bg-white border border-[#FDE8E4] shadow-sm hover:shadow-xl transition-all rounded-tr-[4rem] rounded-bl-[4rem]">
                <div className="mt-1.5 text-[#E88B7D] shrink-0 bg-[#FDE8E4] p-2.5 rounded-2xl">
                  <Heart size={20} fill="#E88B7D" />
                </div>
                <p className="text-gray-600 text-lg md:text-xl font-light leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-[#FDE8E4]/40 reveal">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="grid md:grid-cols-3 gap-8 mb-24">
            <div className="bg-white p-10 rounded-tr-[4rem] rounded-bl-[4rem] shadow-xl border border-white space-y-6 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform">
              <div className="bg-[#FDE8E4] p-4 rounded-3xl text-[#E88B7D]">
                <Clock size={48} />
              </div>
              <h3 className="text-xl font-black text-gray-900 uppercase leading-tight">60 perc torna</h3>
              <p className="text-gray-500 text-sm font-light">Intenzív gyakorlás, ami átmozgatja a teljes altestet.</p>
            </div>
            <div className="bg-white p-10 rounded-tr-[4rem] rounded-bl-[4rem] shadow-xl border border-white space-y-6 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform">
              <div className="bg-[#FDE8E4] p-4 rounded-3xl text-[#E88B7D]">
                <Star size={48} />
              </div>
              <h3 className="text-xl font-black text-gray-900 uppercase leading-tight">Szakértő figyelem</h3>
              <p className="text-gray-500 text-sm font-light">Folyamatos korrigálás, hogy minden mozdulatod a célodat szolgálja.</p>
            </div>
            <div className="bg-white p-10 rounded-tr-[4rem] rounded-bl-[4rem] shadow-xl border border-white space-y-6 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform">
              <div className="bg-[#FDE8E4] p-4 rounded-3xl text-[#E88B7D]">
                <ShieldCheck size={48} />
              </div>
              <h3 className="text-xl font-black text-gray-900 uppercase leading-tight">Rugalmas formák</h3>
              <p className="text-gray-500 text-sm font-light">Online és személyes alkalmak a kényelmed érdekében.</p>
            </div>
          </div>
          <div className="bg-white p-12 rounded-tr-[5rem] rounded-bl-[5rem] shadow-2xl border-2 border-[#E88B7D]/20 max-w-3xl mx-auto flex flex-col items-center text-center gap-8">
            <h3 className="text-5xl font-black text-gray-900 uppercase tracking-tighter">4.500 Ft / alkalom</h3>
            <p className="text-gray-600 font-light text-lg">Vagy válts bérletet a kedvezményesebb árért és a biztosabb elköteleződésért.</p>
            <button className="bg-[#E88B7D] text-white px-12 py-5 rounded-2xl font-black text-xl uppercase tracking-widest shadow-xl transform hover:scale-105 transition-all">
              Jelentkezem tornára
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

export default GyakorloView;
