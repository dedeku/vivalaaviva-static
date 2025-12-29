
import React from 'react';
import { Check, Heart, Sparkles, Clock, Star, ShieldCheck, ArrowRight } from 'lucide-react';
import { Page } from '../App';

interface GatizomViewProps {
  onNavigate: (page: Page) => void;
}

const GatizomView: React.FC<GatizomViewProps> = ({ onNavigate }) => {
  const kinekAjanlom = [
    "Minden nőnek és férfinak, aki sokat ül a nap folyamán",
    "Akik megelőzni szeretnék az inkontinencia tüneteit",
    "Szülés előtt állóknak és szülés után regenerálódni vágyóknak",
    "Akiknek aranyeres panaszaik vagy süllyedéses tüneteik vannak",
    "Akik szeretnék fokozni szexuális életük minőségét",
    "Műtéti beavatkozások előtti felkészüléshez vagy utólagos rehabilitációhoz"
  ];

  const mibenTamogat = [
    "A gátizmok tudatos irányításában és erősítésében",
    "A kismedencei szervek alátámasztásának javításában",
    "A vizelettartási problémák megszűntetésében",
    "A kötőszövetek rugalmasságának visszanyerésében",
    "A bélműködés és a szexuális funkciók javításában",
    "Az önbizalom és a testkép pozitív irányú változásában"
  ];

  const otherCourses: { id: Page; title: string; img: string }[] = [
    { id: 'alaptanfolyam', title: 'Alaptanfolyam', img: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=2070&auto=format&fit=crop' },
    { id: 'gyakorlo', title: 'Gyakorló óra', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop' },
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
              <span>Erős alapok, belső biztonság</span>
            </div>
            <h1 className="text-6xl md:text-9xl font-black text-gray-900 leading-[0.9] uppercase tracking-tighter">
              Aviva <br />
              <span className="serif italic font-normal text-[#E88B7D]">Gátizomtorna</span>
            </h1>
            <div className="space-y-6 max-w-2xl mx-auto lg:mx-0">
              <p className="text-2xl md:text-3xl text-gray-900 font-bold leading-tight uppercase tracking-tight">
                Láthatatlan izmok, látható eredmények.
              </p>
              <p className="text-xl text-gray-600 font-light leading-relaxed">
                A gátizomzat a testünk egyik legfontosabb, mégis legelhanyagoltabb része. Tanuld meg uralni és védeni ezt a területet.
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
                <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tight leading-none">Miért fontos <br/><span className="text-[#E88B7D]">a gátizomtorna?</span></h2>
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
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop" 
                className="rounded-tr-[10rem] rounded-bl-[10rem] shadow-2xl relative z-10 w-full object-cover h-[550px]"
                alt="Health awareness"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-[#FDE8E4]/40 reveal">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl text-center">
          <h2 className="text-5xl font-black mb-16 uppercase tracking-tight">Tréning részletei</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-24">
            <div className="bg-white p-10 rounded-tr-[4rem] rounded-bl-[4rem] shadow-xl space-y-6">
              <Clock className="mx-auto text-[#E88B7D]" size={48} />
              <h3 className="text-xl font-black uppercase">4 órás workshop</h3>
              <p className="text-gray-500 text-sm">Elméleti alapok és gyakorlati betanulás egyetlen alkalommal.</p>
            </div>
            <div className="bg-white p-10 rounded-tr-[4rem] rounded-bl-[4rem] shadow-xl space-y-6">
              <ShieldCheck className="mx-auto text-[#E88B7D]" size={48} />
              <h3 className="text-xl font-black uppercase">Szakmai protokoll</h3>
              <p className="text-gray-500 text-sm">Az Aviva módszer speciális gátizom-erősítő gyakorlatai alapján.</p>
            </div>
            <div className="bg-white p-10 rounded-tr-[4rem] rounded-bl-[4rem] shadow-xl space-y-6">
              <Star className="mx-auto text-[#E88B7D]" size={48} />
              <h3 className="text-xl font-black uppercase">Segédlet</h3>
              <p className="text-gray-500 text-sm">Otthoni gyakorlást segítő útmutató minden résztvevőnek.</p>
            </div>
          </div>
          <div className="bg-white p-12 rounded-tr-[5rem] rounded-bl-[5rem] shadow-2xl border-2 border-[#E88B7D]/20 max-w-xl mx-auto">
            <h3 className="text-4xl font-black text-gray-900 mb-4">28.000 Ft</h3>
            <button className="bg-[#E88B7D] text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest shadow-lg hover:scale-105 transition-all">
              Jelentkezem a tréningre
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

export default GatizomView;
