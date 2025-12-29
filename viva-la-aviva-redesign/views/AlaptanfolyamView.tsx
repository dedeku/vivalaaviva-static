
import React from 'react';
import { Check, Heart, Sparkles, Clock, Star, Gift, ShieldCheck, ArrowRight } from 'lucide-react';
import { Page } from '../App';

interface AlaptanfolyamViewProps {
  onNavigate: (page: Page) => void;
}

const AlaptanfolyamView: React.FC<AlaptanfolyamViewProps> = ({ onNavigate }) => {
  const kinekAjanlom = [
    "Mindazon nőknek, akik szeretnének fájdalommentes menstruációval élni",
    "A stresszes életmód következtében felborult hormonháztartású nőknek és férfiaknak",
    "Azoknak, akik még nem szeretnének kisbabát, de tudják hogy egyszer majd vágyni fognak rá, ezért szeretnék testileg és lelkileg is ideállis állapotban várni a pillanatot",
    "Azoknak a nőknek és férfiaknak, akik eddig hiába küzdöttek a gyermekáldásért",
    "Pajzsmirigy-gondokkal küzdő nőknek és férfiaknak",
    "Nőgyógyászati problémákkal, változókori tünetekkel küzdő nőknek",
    "Mindenkinek, aki kapcsolódni szeretne a testével"
  ];

  const mibenTamogat = [
    "Mozgáshiányos és ülő életmód esetén, az általános fittség elérésében",
    "Hormonális egyensúlytalanságok esetén, az optimális hormonszint elérésében (magas prolaktin szint, alacsony progeszteron szint, alacsony AMH szint, ösztrogéndominancia)",
    "Ciklus problémák leküzdésében (rendszertelen menstruáció, túl rövid – túl hosszú ciklus, hosszú ideje kimaradt menstruáció)",
    "PMS, fájdalmas, görcsös menstruáció tüneteinek enyhítésében, megszűntetésében",
    "Petevezetékek átjárhatóságának biztosításában",
    "Peteérés és ovuláció serkentésére, termékenység fokozásában",
    "Nőgyógyászati és endokrinológiai megbetegedések tüneteinek mérséklésében, megszűntetésében (ciszta, mióma, polip, endometriózis, PCOS, pajzsmirigy problémák)",
    "Libidó növelésében",
    "Változókori tünetek enyhítésében",
    "Súlyfelesleg leküzdésében – akár hormonális eredetű, akár nem – és az optimális testsúly megtartásában",
    "Nőgyógyászati műtétek előtt, illetve után, a regenerálódás támogatásában",
    "Inszemináció és lombik program előtti termékenység fokozásra",
    "Várandósság alatti és utáni kondíció megőrzésében",
    "Szülés előtti és utáni regeneráció és fittség érdekében",
    "Vetélés utáni erőnlét fokozásában és a fogamzóképesség visszaszerzésében",
    "Emésztési és felszívódási problémák megszűntetésében, kiegészítő terápiaként"
  ];

  const otherCourses: { id: Page; title: string; img: string }[] = [
    { id: 'gyakorlo', title: 'Gyakorló óra', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop' },
    { id: 'gatizom', title: 'Gátizomtorna', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop' },
    { id: 'ovulacios', title: 'Ovulációs torna', img: 'https://images.unsplash.com/photo-1518611012118-29a8d63ee0c2?q=80&w=2070&auto=format&fit=crop' }
  ];

  return (
    <div className="bg-[#FFFDFD] min-h-screen">
      {/* Hero Header */}
      <section className="pt-40 pb-20 bg-[#FDE8E4] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center lg:text-left">
          <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="inline-flex items-center space-x-2 bg-white/40 px-4 py-1.5 rounded-full text-[#E88B7D] text-xs font-bold uppercase tracking-widest mx-auto lg:mx-0">
              <Sparkles size={14} fill="#E88B7D" />
              <span>Tanuld meg a 18 alapgyakorlatot</span>
            </div>
            <h1 className="text-6xl md:text-9xl font-black text-gray-900 leading-[0.9] uppercase tracking-tighter">
              Aviva <br />
              <span className="serif italic font-normal text-[#E88B7D]">Alaptanfolyam</span>
            </h1>
            <div className="space-y-6 max-w-2xl mx-auto lg:mx-0">
              <p className="text-2xl md:text-3xl text-gray-900 font-bold leading-tight uppercase tracking-tight">
                Támogasd a hormonrendszered – Itt az idő, hogy ne csak sodródj az árral.
              </p>
              <p className="text-xl text-gray-600 font-light leading-relaxed">
                Az Aviva segít, hogy megértsd, milyen értékes a tested, hogyan szolgál téged, és támogat abban, hogy vigyázz rá.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Block 1: Kinek ajánlom? */}
      <section className="py-40 reveal">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="lg:w-1/2 space-y-10">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tight leading-none">Kinek ajánlom <br/><span className="text-[#E88B7D]">a tanfolyamot?</span></h2>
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
                alt="Aviva Practice Together"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Block 2: Miben támogathat? */}
      <section className="py-40 bg-[#FFFDFD] relative overflow-hidden reveal">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#FDE8E4]/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
          <div className="text-center space-y-8 mb-24">
            <h2 className="text-5xl md:text-7xl font-black text-gray-900 uppercase tracking-tighter leading-none">
              Miben támogathat <br />
              <span className="text-[#E88B7D]">az Aviva alaptanfolyam?</span>
            </h2>
            <p className="text-xl text-gray-500 font-light max-w-3xl mx-auto leading-relaxed italic">
              A módszer ereje a rendszerességben és a tudatosságban rejlik. Íme a legfontosabb területek, ahol pozitív változást érhetsz el:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {mibenTamogat.map((item, i) => (
              <div key={i} className="flex items-start space-x-6 p-8 md:p-10 bg-white border border-[#FDE8E4] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-tr-[4rem] rounded-bl-[4rem] rounded-tl-none rounded-br-none">
                <div className="mt-1.5 text-[#E88B7D] shrink-0 bg-[#FDE8E4] p-2.5 rounded-2xl">
                  <Heart size={20} fill="#E88B7D" />
                </div>
                <p className="text-gray-600 text-lg md:text-xl font-light leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Info & Pricing */}
      <section className="py-32 bg-[#FDE8E4]/40 reveal">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="text-center mb-20 space-y-6">
             <h2 className="text-4xl md:text-7xl font-black text-gray-900 uppercase tracking-tight">Mit tartalmaz?</h2>
             <p className="text-xl md:text-2xl text-gray-500 font-light max-w-4xl mx-auto italic leading-relaxed">
               Az alapkurzus költsége a következő előnyöket kínálja számodra, hogy a legjobb kezekben legyél:
             </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            <div className="bg-white p-10 rounded-tr-[4rem] rounded-bl-[4rem] shadow-xl border border-white space-y-6 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform">
              <div className="bg-[#FDE8E4] p-4 rounded-3xl text-[#E88B7D]">
                <Clock size={48} />
              </div>
              <h3 className="text-xl font-black text-gray-900 uppercase leading-tight">4.5 órás tréning</h3>
              <p className="text-gray-500 text-sm font-light">Személyre szabott, kiscsoportos élmény Voith Rita Aviva-oktatótól.</p>
            </div>
            <div className="bg-white p-10 rounded-tr-[4rem] rounded-bl-[4rem] shadow-xl border border-white space-y-6 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform">
              <div className="bg-[#FDE8E4] p-4 rounded-3xl text-[#E88B7D]">
                <Gift size={48} />
              </div>
              <h3 className="text-xl font-black text-gray-900 uppercase leading-tight">Otthoni csomag</h3>
              <p className="text-gray-500 text-sm font-light">Előzetes kérdőíven alapuló támogatás és önálló gyakorlást segítő csomag.</p>
            </div>
            <div className="bg-white p-10 rounded-tr-[4rem] rounded-bl-[4rem] shadow-xl border border-white space-y-6 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform">
              <div className="bg-[#FDE8E4] p-4 rounded-3xl text-[#E88B7D]">
                <Star size={48} />
              </div>
              <h3 className="text-xl font-black text-gray-900 uppercase leading-tight">+60 perc ajándék</h3>
              <p className="text-gray-500 text-sm font-light">Egy ajándék gyakorló óra a tanfolyamot követően és további kedvezmények.</p>
            </div>
            <div className="bg-white p-10 rounded-tr-[4rem] rounded-bl-[4rem] shadow-xl border border-white space-y-6 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform">
              <div className="bg-[#FDE8E4] p-4 rounded-3xl text-[#E88B7D]">
                <ShieldCheck size={48} />
              </div>
              <h3 className="text-xl font-black text-gray-900 uppercase leading-tight">Zárt közösség</h3>
              <p className="text-gray-500 text-sm font-light">Biztonságos online tér az alapkurzust elvégzőknek - ahol bármikor kérdezhetsz.</p>
            </div>
          </div>

          <div className="bg-white p-12 md:p-16 rounded-tr-[5rem] rounded-bl-[5rem] shadow-2xl border-2 border-[#E88B7D]/20 max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="space-y-6 text-center lg:text-left">
              <p className="text-[#E88B7D] font-bold uppercase tracking-[0.3em] text-sm">Mennyibe kerül?</p>
              <h3 className="text-6xl md:text-7xl font-black text-gray-900 uppercase tracking-tighter">32.000 Ft</h3>
              <p className="text-gray-600 font-light max-w-md leading-relaxed text-lg">
                Négy órás élő tanfolyam ára, ami megegyezik egy szakorvosi vizsgálat árával, de egy életen át tartó tudást ad neked.
              </p>
            </div>
            <button className="w-full lg:w-auto bg-[#E88B7D] text-white px-16 py-7 rounded-2xl font-black text-xl uppercase tracking-widest shadow-xl transform hover:scale-105 hover:bg-gray-900 transition-all active:scale-95">
              Jelentkezem a kurzusra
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

      {/* Final Heartfelt CTA */}
      <section className="py-40 bg-[#E88B7D] text-white overflow-hidden relative reveal">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-4 md:px-8 text-center max-w-4xl relative z-10">
          <Heart className="mx-auto mb-10 animate-pulse" size={72} fill="white" />
          <h2 className="text-5xl md:text-8xl font-black mb-12 leading-tight uppercase tracking-tighter">
            Te döntöd el, <br/>mikor lépsz.
          </h2>
          <p className="text-xl md:text-3xl font-light mb-16 opacity-90 leading-relaxed max-w-3xl mx-auto">
            Azt hiszem, ennyit mindenképp megéri befektetni az egészségünkbe - akár a rövid-, akár a hosszútávú előnyöket vesszük figyelembe.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <button className="w-full sm:w-auto bg-white text-[#E88B7D] px-16 py-6 rounded-2xl font-black text-xl uppercase tracking-widest shadow-2xl transition-all transform hover:scale-105 active:scale-95">
              Biztosítom a helyem
            </button>
            <button className="w-full sm:w-auto border-2 border-white text-white px-12 py-6 rounded-2xl font-black text-lg uppercase tracking-widest transition-all hover:bg-white/10">
              Kérdésem van Ritához
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AlaptanfolyamView;
