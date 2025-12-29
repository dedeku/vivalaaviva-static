
import React from 'react';
import { Sparkles, Heart, Activity, ArrowRight, ShieldCheck, Sun, Wind, CheckCircle2 } from 'lucide-react';
import { Page } from '../App';

interface MethodViewProps {
  onNavigate: (page: Page) => void;
}

const MethodView: React.FC<MethodViewProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#FFFDFD] min-h-screen">
      {/* Hero Section */}
      <section className="pt-40 pb-20 bg-[#FDE8E4] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-white/30 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="inline-flex items-center space-x-2 bg-white/40 px-4 py-1.5 rounded-full text-[#E88B7D] text-xs font-bold uppercase tracking-widest">
              <Activity size={14} fill="#E88B7D" />
              <span>Természetes öngyógyítás</span>
            </div>
            <h1 className="text-6xl md:text-9xl font-black text-gray-900 leading-[0.9] uppercase tracking-tighter">
              Az Aviva <br />
              <span className="serif italic font-normal text-[#E88B7D] lowercase">módszer</span>
            </h1>
            <p className="text-xl md:text-3xl text-gray-600 font-light leading-relaxed max-w-3xl mx-auto italic">
              "A mozgás az élet, a helyes mozgás pedig a gyógyulás."
            </p>
          </div>
        </div>
      </section>

      {/* Long Text Content */}
      <section className="py-40 reveal">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <div className="space-y-12 text-lg text-gray-600 font-light leading-relaxed">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tight leading-tight mb-8">
                Mi az az <span className="text-[#E88B7D]">Aviva-módszer?</span>
              </h2>
              <p>
                Az Aviva-módszer (vagy Aviva-torna) egyedülálló, természetes és mellékhatásmentes öngyógyító módszer. Nevét megalkotójáról, a magyar származású Aviva Steinherről kapta, aki több mint 30 éven át kutatta és fejlesztette ezt a speciális gyakorlatsort.
              </p>
              <p>
                Az Aviva-rendszer fő pillére egy egyedi edzésprogram, amely sajátos mozdulatokkal serkenti a hormonális egyensúlyt és a kismedence egészségét. Nem csupán torna, hanem egy életmód-szemlélet, amely segít a nőknek és férfiaknak abban, hogy visszanyerjék az irányítást saját biológiai folyamataik felett.
              </p>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-12 py-10">
              <div className="lg:w-1/2">
                <h3 className="text-3xl font-black text-gray-900 uppercase mb-6">A tudományos háttér</h3>
                <p>
                  A módszer alapja a kismedencei terület vérellátásának célzott fokozása. A gyakorlatok során a test úgynevezett „dolgozó zónájában” (az alhas, a kismedence és a medence környéke) jelentős vérbőséget hozunk létre.
                </p>
              </div>
              <div className="lg:w-1/2 relative">
                <div className="absolute inset-0 bg-[#F9CFCC] rounded-3xl rotate-3 scale-105 opacity-20"></div>
                <img 
                  src="https://images.unsplash.com/photo-1518611012118-29a8d63ee0c2?q=80&w=2070&auto=format&fit=crop" 
                  className="rounded-3xl shadow-xl relative z-10 w-full h-64 object-cover"
                  alt="Science background"
                />
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-3xl font-black text-gray-900 uppercase mb-6">Hogyan hat a testedre?</h3>
              <p>
                Ez a fokozott vérkeringés több hormont, vitamint, oxigént és tápanyagot juttat a kismedencei szervekhez (méh, petefészkek, prosztata). Ez a folyamat:
              </p>
              <ul className="grid sm:grid-cols-2 gap-4 pt-4">
                {[
                  "Aktiválja a belső elválasztású mirigyeket",
                  "Támogatja a hormonális egyensúly helyreállítását",
                  "Regenerálja az érintett szöveteket",
                  "Oldja a kismedencei blokkokat",
                  "Segíti a salakanyagok elszállítását",
                  "Erősíti a medencealapi izmokat"
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3 bg-[#FDE8E4]/30 p-4 rounded-xl">
                    <CheckCircle2 size={18} className="text-[#E88B7D] shrink-0" />
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-3xl font-black text-gray-900 uppercase mb-6">A torna gyakorlata</h3>
              <p>
                A legismertebb és legtöbbet alkalmazott sorozat az **Egyszerű Módszer**, amely 18 alapgyakorlatból áll. Ezeket a mozdulatokat heti 2-3 alkalommal, mindössze **30 percig** kell végezni az eredmények fenntartásához.
              </p>
              <p>
                A mozdulatok dinamikusak, ritmikusak, néhol táncos elemeket tartalmaznak, ami nemcsak a testet, hanem a lelket is felfrissíti. A torna közben hallgatott ritmikus zene segít a helyes tempó megtartásában és a pozitív életérzés elmélyítésében.
              </p>
            </div>

            <div className="bg-[#1D1E2C] text-white p-12 rounded-tr-[5rem] rounded-bl-[5rem] shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
               <h3 className="text-2xl font-black uppercase mb-6 text-[#E88B7D]">Kinek szól?</h3>
               <p className="opacity-90 leading-relaxed mb-6">
                 Bár az Aviva neve leggyakrabban a női egészséggel forr össze, a módszer **férfiak számára is** rendkívül hatékony (pl. prosztata problémák vagy termékenységi zavarok esetén).
               </p>
               <p className="opacity-90 leading-relaxed">
                 Ajánlott minden korosztálynak: a serdülőkori ciklus-beállítástól kezdve, a babaváráson át, egészen a változókori tünetek enyhítéséig és az időskori egészségmegőrzésig.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Section with Icons */}
      <section className="py-32 bg-[#FDE8E4]/20 reveal">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tight">Összegzés: Mit ad az Aviva?</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: "Kontroll", text: "Képessé válsz irányítani a ciklusodat és a tested folyamatait." },
              { title: "Megoldás", text: "Természetes út a nőgyógyászati és hormonális panaszokra." },
              { title: "Energia", text: "A kismedencei vérbőség vitalitással tölti fel az egész szervezetedet." },
              { title: "Béke", text: "Megszűnik a havi rendszerességű szorongás és fájdalom." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-10 rounded-tr-[3rem] rounded-bl-[3rem] shadow-xl border border-white space-y-4 hover:-translate-y-2 transition-transform">
                <div className="text-[#E88B7D] bg-[#FDE8E4] w-12 h-12 rounded-xl flex items-center justify-center">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight">{item.title}</h3>
                <p className="text-gray-500 font-light text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-white reveal text-center">
        <div className="container mx-auto px-4 max-w-3xl space-y-12">
          <Heart className="mx-auto text-[#E88B7D]" size={64} fill="#E88B7D" />
          <h2 className="text-5xl md:text-7xl font-black text-gray-900 uppercase tracking-tighter leading-none">
            Tegyél az <br/><span className="text-[#E88B7D]">egészségedért!</span>
          </h2>
          <p className="text-xl text-gray-500 font-light leading-relaxed">
            Az elméleti tudás fontos, de a változást a gyakorlat hozza el. Jelentkezz alaptanfolyamunkra és sajátítsd el a mozdulatokat egy szakértő támogatásával.
          </p>
          <button 
            onClick={() => onNavigate('course-list')}
            className="bg-[#E88B7D] text-white px-12 py-5 rounded-2xl font-black text-xl uppercase tracking-widest shadow-2xl hover:scale-105 transition-all"
          >
            Tanfolyamok megtekintése
          </button>
        </div>
      </section>

      {/* Footer Nav */}
      <section className="py-24 bg-[#FFFDFD] reveal border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
           <div className="grid md:grid-cols-2 gap-12">
             <button onClick={() => onNavigate('about')} className="flex items-center justify-between p-10 bg-white border border-gray-100 rounded-tr-[4rem] rounded-bl-[4rem] hover:shadow-xl transition-all group">
               <div className="text-left">
                 <p className="text-[#E88B7D] font-bold uppercase tracking-widest text-xs mb-2">Megismernélek</p>
                 <h3 className="text-3xl font-black uppercase tracking-tight">Az oktatódról</h3>
               </div>
               <ArrowRight className="text-[#E88B7D] group-hover:translate-x-2 transition-transform" />
             </button>
             <button onClick={() => onNavigate('home')} className="flex items-center justify-between p-10 bg-white border border-gray-100 rounded-tr-[4rem] rounded-bl-[4rem] hover:shadow-xl transition-all group">
               <div className="text-left">
                 <p className="text-[#E88B7D] font-bold uppercase tracking-widest text-xs mb-2">Kezdőlap</p>
                 <h3 className="text-3xl font-black uppercase tracking-tight">Vissza a főoldalra</h3>
               </div>
               <ArrowRight className="text-[#E88B7D] group-hover:translate-x-2 transition-transform" />
             </button>
           </div>
        </div>
      </section>
    </div>
  );
};

export default MethodView;
