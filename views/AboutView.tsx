
import React from 'react';
import { Sparkles, Heart, Quote, ArrowRight, Award, BookOpen, Users, CheckCircle2 } from 'lucide-react';
import { Page } from '../App';

interface AboutViewProps {
  onNavigate: (page: Page) => void;
}

const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#FFFDFD] min-h-screen">
      {/* Hero Section */}
      <section className="pt-40 pb-20 bg-[#FDE8E4] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="lg:w-1/2 space-y-10 animate-in fade-in slide-in-from-left-8 duration-700">
              <div className="inline-flex items-center space-x-2 bg-white/40 px-4 py-1.5 rounded-full text-[#E88B7D] text-xs font-bold uppercase tracking-widest">
                <Sparkles size={14} fill="#E88B7D" />
                <span>Szakértelem és empátia</span>
              </div>
              <h1 className="text-6xl md:text-9xl font-black text-gray-900 leading-[0.9] uppercase tracking-tighter">
                Voith <br />
                <span className="serif italic font-normal text-[#E88B7D]">Rita</span>
              </h1>
              <p className="text-2xl text-gray-700 font-bold uppercase tracking-tight">Aviva-módszer oktató</p>
              <p className="text-xl text-gray-500 font-light leading-relaxed max-w-xl">
                „Hiszek abban, hogy minden nő megérdemli a testi-lelki egyensúlyt és a harmonikus életet.”
              </p>
            </div>
            <div className="lg:w-1/2 relative group">
              <div className="absolute inset-0 bg-[#E88B7D] rounded-tr-[10rem] rounded-bl-[10rem] rotate-3 scale-105 opacity-10 transition-transform group-hover:rotate-6"></div>
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop" 
                alt="Voith Rita Portré" 
                className="rounded-tr-[10rem] rounded-bl-[10rem] shadow-2xl relative z-10 w-full object-cover aspect-[4/5] grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Narrative Section */}
      <section className="py-40 reveal">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl space-y-16">
          <div className="space-y-8 text-lg md:text-xl text-gray-600 font-light leading-relaxed">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tight leading-none mb-10">
              Az én utam <br/><span className="text-[#E88B7D]">az Avivához</span>
            </h2>
            
            <p className="font-medium text-gray-800">
              Te is szenvedsz a rendszertelen vagy fájdalmas menstruációtól? A fogantatás nehézségeitől? A testi-lelki harmónia hiányától?
            </p>
            
            <p>
              Megértelek. Én is jártam itt. Voith Rita vagyok, Aviva-oktató, a leendő segítőd. Sarkadi Edittel, az Aviva-módszer magyarországi kiképzőjével való közös munkám során nemcsak a technikai tudást sajátítottam el, hanem azt az empatikus szemléletet is, ami elengedhetetlen ehhez a hivatáshoz.
            </p>

            <div className="p-10 bg-[#FDE8E4]/30 rounded-tr-[4rem] rounded-bl-[4rem] border border-[#F9CFCC]/50 my-12">
               <Quote size={40} fill="#E88B7D" className="opacity-20 mb-4" />
               <p className="font-bold text-gray-900 italic text-2xl leading-snug">
                 „Ritával együtt dolgozni és Avivát tanítani minden oktató álma: érdeklődő, motivált, empatikus és nagyon gyorsan tanul. Amikor az oktatóképzés során betanító tanfolyamon hospitált nálam, már kész oktató volt, teljes biztonsággal odaadhattam neki a csoportot, mert tudtam, hogy minden tudásával segíti a csoporttagokat.”
               </p>
               <p className="mt-6 text-sm font-bold uppercase tracking-widest text-[#E88B7D]">— Sarkadi Edit, az Aviva-módszer magyarországi kiképzője</p>
            </div>

            <p>
              Amikor az oktatóképzés során hospitáltam, már tudtam: ez az én utam. Nemcsak tanítani akarom a mozdulatokat, hanem fogni akarom a kezedet a változás útján. Minden egyes csoporttag sorsa fontos számomra, mert tudom, milyen érzés várakozni, remélni és tenni a gyógyulásért.
            </p>
            
            <p>
              Az Aviva nem csupán torna. Számomra ez egy eszköz, amellyel segíthetek a nőknek (és férfiaknak is), hogy újra kapcsolódjanak a testükhöz, megértsék annak jelzéseit, és természetes módon támogassák saját hormonrendszerüket. Célom, hogy a tanfolyamaimról ne csak egy gyakorlatsorral, hanem önbizalommal és reménnyel távozz.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 pt-10">
            <div className="space-y-4">
              <h3 className="text-2xl font-black uppercase text-gray-900">Miben hiszek?</h3>
              <ul className="space-y-4">
                {[
                  "A test öngyógyító folyamataiban",
                  "A személyre szabott figyelem erejében",
                  "A közösség támogató energiájában",
                  "Hogy sosincs késő elkezdeni a változást"
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3 text-gray-600">
                    <CheckCircle2 size={18} className="text-[#E88B7D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-black uppercase text-gray-900">Mire számíthatsz nálam?</h3>
              <ul className="space-y-4">
                {[
                  "Szakmai precizitásra és biztonságra",
                  "Őszinte, ítélkezésmentes közegre",
                  "Folyamatos mentorálásra a tanfolyam után is",
                  "Gyakorlatias, jól alkalmazható tudásra"
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3 text-gray-600">
                    <CheckCircle2 size={18} className="text-[#E88B7D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-[#FDE8E4]/20 reveal">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center space-y-6 group">
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto text-[#E88B7D] group-hover:scale-110 transition-transform shadow-sm">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight">Személyes figyelem</h3>
              <p className="text-gray-500 font-light">Minden résztvevő egyedi élethelyzetét figyelembe véve segítek a gyakorlásban.</p>
            </div>
            <div className="text-center space-y-6 group">
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto text-[#E88B7D] group-hover:scale-110 transition-transform shadow-sm">
                <Award size={32} />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight">Hiteles forrás</h3>
              <p className="text-gray-500 font-light">Közvetlenül a hazai kiképzőtől tanult, naprakész módszertan.</p>
            </div>
            <div className="text-center space-y-6 group">
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto text-[#E88B7D] group-hover:scale-110 transition-transform shadow-sm">
                <BookOpen size={32} />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight">Támogatás</h3>
              <p className="text-gray-500 font-light">Zárt csoportok és online órák segítik a hosszú távú elköteleződést.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Navigator */}
      <section className="py-24 bg-white reveal border-t border-gray-50">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl text-center space-y-16">
          <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">Ismerd meg a lehetőségeket</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <button onClick={() => onNavigate('method')} className="group relative bg-gray-50 rounded-tr-[2.5rem] rounded-bl-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 text-left w-full">
              <div className="h-40 overflow-hidden bg-[#FDE8E4] flex items-center justify-center"><Heart size={48} className="text-[#E88B7D] opacity-40 group-hover:scale-110 transition-transform" /></div>
              <div className="p-6 flex items-center justify-between"><span className="font-black text-gray-900 uppercase tracking-tight text-sm">Az Aviva-módszer</span><ArrowRight size={18} className="text-[#E88B7D] group-hover:translate-x-1 transition-transform" /></div>
            </button>
            <button onClick={() => onNavigate('course-list')} className="group relative bg-gray-50 rounded-tr-[2.5rem] rounded-bl-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 text-left w-full">
              <div className="h-40 overflow-hidden bg-[#FDE8E4] flex items-center justify-center"><Sparkles size={48} className="text-[#E88B7D] opacity-40 group-hover:scale-110 transition-transform" /></div>
              <div className="p-6 flex items-center justify-between"><span className="font-black text-gray-900 uppercase tracking-tight text-sm">Tanfolyamok</span><ArrowRight size={18} className="text-[#E88B7D] group-hover:translate-x-1 transition-transform" /></div>
            </button>
            <button onClick={() => onNavigate('home')} className="group relative bg-gray-50 rounded-tr-[2.5rem] rounded-bl-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 text-left w-full">
              <div className="h-40 overflow-hidden bg-[#FDE8E4] flex items-center justify-center"><Quote size={48} className="text-[#E88B7D] opacity-40 group-hover:scale-110 transition-transform" /></div>
              <div className="p-6 flex items-center justify-between"><span className="font-black text-gray-900 uppercase tracking-tight text-sm">GYIK & Blog</span><ArrowRight size={18} className="text-[#E88B7D] group-hover:translate-x-1 transition-transform" /></div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutView;
