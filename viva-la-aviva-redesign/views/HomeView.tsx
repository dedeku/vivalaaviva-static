
import React from 'react';
import { DREAM_BENEFITS, FAQ_DATA } from '../constants.tsx';
import { Heart, ArrowRight, Sparkles, HelpCircle, ArrowUpRight } from 'lucide-react';
import Accordion from '../components/Accordion.tsx';

interface HomeViewProps {
  onNavigateToCourse: () => void;
  onNavigateToBlog: () => void;
  onNavigateToPost: (id: string) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigateToCourse, onNavigateToBlog, onNavigateToPost }) => {
  const successStories = [
    {
      name: "Sarkadi Edit",
      title: "Aviva Módszer oktató és kiképző",
      text: "Ritával együtt dolgozni és Avivát tanítani minden oktató álma: érdeklődő, motivált, empatikus és nagyon gyorsan tanul. Amikor az oktatóképzés során betanító tanfolyamon hospitált nálam, már kész oktató volt, teljes biztonsággal odaadhattam neki a csoportot, mert tudtam hogy minden tudásával segíti a csoporttagokat."
    },
    {
      name: "Schubert Andrea",
      title: "Tanfolyami résztvevő",
      text: "A Rita által vezetett Aviva tanfolyam jó hangulatban zajlott, Rita lelkesedése vitte magával az egész csoportot. Nekem nagyon tetszik, ahogy az oktatáshoz áll, érthetően magyaráz, egyszerűen és jó hasonlatokkal és figyel minden egyes résztvevőre egyénileg is. Jó kezekben éreztem magam a tanulás és gyakorlás közben."
    },
    {
      name: "Fehér Zsuzsanna",
      title: "Tanfolyami résztvevő",
      text: "Nagyon pozitív volt az egész tanfolyam, egy nagyon közvetlen, barátságos, segítőkész embernek ismertelek meg. Tényleg kicsit kemény volt ez a 4 óra, másnap volt is izomlázam, mégis felszabadultan, jó kedvvel indultam haza utána. Másnap is éreztem a torna hatását, itt-ott jelezte időnként a petefészkem, hogy át lett mozgatva."
    }
  ];

  const blogPosts = [
    {
      id: "stressz-kortizol",
      title: "Stressz, kortizol és a 'lefagyott' medence – Így mentsd meg a karácsonyt (és a hormonjaidat) Aviva szemmel",
      excerpt: "Volt már olyan karácsonyod, amikor december elején még idilli hóesést és családi békét vizionáltál, de szenteste a fa alatt ülve csak egyetlen dolgot éreztél: végtelen kimerültséget?",
      image: "https://images.unsplash.com/photo-1543589077-47d816067f70?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "kutatas",
      title: "Tudományos kutatás támasztja alá az Aviva Módszert",
      excerpt: "Idén zárult le az a hét évig (2019-2025) tartó tudományos kutatás és azt követő publikációs munka, ami a világon először kutatta és bizonyította orvosilag is az Aviva torna hatásmechanizmusát.",
      image: "https://images.unsplash.com/photo-1532187875605-1834702911b3?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "gyakorlatok",
      title: "Aviva Módszer gyakorlatok részletesen – Természetes segítség a női egészségért",
      excerpt: "Ha még nem ismered az Aviva Módszer gyakorlatait, biztosan felmerült már benned a kérdés, hogyan is néznek ki ezek a gyakorlatok a valóságban. Mi a különbség az intimtorna és az Aviva között?",
      image: "https://images.unsplash.com/photo-1518611012118-29a8d63ee0c2?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <>
      {/* Enhanced Pop Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-52 lg:pb-32 overflow-hidden bg-[#FDE8E4]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-white/10 rounded-full filter blur-[100px] opacity-60"></div>
        
        <div className="container mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="space-y-10 max-w-3xl animate-in fade-in slide-in-from-left-12 duration-1000">
            <div className="inline-flex items-center space-x-3 bg-white/40 border border-white/20 text-[#E88B7D] px-5 py-2 rounded-full text-xs font-bold tracking-wide transform hover:scale-105 transition-transform cursor-default">
              <Sparkles size={14} fill="#E88B7D" />
              <span>Női Egészség & Harmónia</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black leading-tight text-gray-900 tracking-tight uppercase">
              VIVA LA <br />
              <span className="relative inline-block mt-2">
                <span className="absolute inset-x-[-0.1em] inset-y-[0.1em] bg-white/30 -z-10"></span>
                <span className="relative px-2">AVIVA</span>
              </span>
            </h1>
            
            <p className="text-xl text-gray-700 leading-relaxed font-light max-w-xl">
              Fedezd fel a módszert, amivel <span className="text-gray-900 font-bold">átveheted az irányítást</span> a saját tested felett. Gyógyszerek nélkül, természetesen.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-5 sm:space-y-0 sm:space-x-8 items-start sm:items-center">
              <button className="bg-[#E88B7D] text-white px-10 py-5 rounded-2xl text-lg font-black shadow-lg hover:-translate-y-1 transition-all flex items-center space-x-3 group">
                <span>Ingyenes konzultáció</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={onNavigateToCourse}
                className="text-gray-800 font-bold text-sm hover:text-[#E88B7D] transition-colors uppercase tracking-widest"
              >
                Tanfolyamok nézése
              </button>
            </div>
            
            <div className="flex items-center space-x-6 pt-4 border-t border-white/20 max-w-sm">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden shadow-sm">
                    <img src={`https://i.pravatar.cc/150?u=${i+20}`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="text-xs font-medium text-gray-500">
                <span className="text-[#E88B7D] font-bold">500+</span> elégedett hölgy
              </div>
            </div>
          </div>

          <div className="relative animate-in fade-in zoom-in duration-1000 delay-300">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-white/20 blob-shape opacity-60 blur-3xl"></div>
            
            <div className="relative z-10 p-4">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop" 
                alt="Aviva Practice Hero" 
                className="rounded-tr-[5rem] rounded-bl-[5rem] shadow-2xl relative z-10 w-full object-cover aspect-[4/5]"
              />
              
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-xl z-20 flex items-center space-x-4 min-w-[240px] border border-white/50 animate-float-delayed">
                <div className="bg-[#E88B7D] p-3 rounded-2xl text-white shadow-md">
                  <Heart fill="white" size={24} />
                </div>
                <div>
                  <p className="text-lg font-black text-gray-900">Harmónia</p>
                  <p className="text-[10px] text-gray-400 font-medium tracking-tight uppercase">visszatalálni önmagadhoz</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white reveal" id="method">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#E88B7D] to-[#F9CFCC] rounded-tr-[8rem] rounded-bl-[8rem] rotate-3 scale-[1.03] opacity-20 group-hover:rotate-6 transition-all duration-700"></div>
            <div className="aviva-gradient p-10 md:p-20 rounded-tr-[8rem] rounded-bl-[8rem] shadow-2xl relative overflow-hidden z-10 border border-white/40">
              <div className="relative z-10">
                <div className="mb-16 text-center space-y-4">
                  <div className="inline-flex items-center space-x-2 text-[#E88B7D] mb-2 uppercase tracking-[0.3em] font-bold text-[10px]">
                    <HelpCircle size={14} />
                    <span>Kérdések neked</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight tracking-tight uppercase">
                    Gondoltál már rá, hogy milyen lenne...
                  </h2>
                </div>
                
                <div className="grid md:grid-cols-2 gap-x-16 gap-y-10 mb-16">
                  {DREAM_BENEFITS.map((text, idx) => (
                    <div key={idx} className="flex items-start space-x-6 group/item">
                      <div className="mt-2 shrink-0 w-2.5 h-2.5 bg-[#E88B7D] rounded-full shadow-sm group-hover/item:scale-125 transition-transform"></div>
                      <p className="text-base md:text-lg text-gray-800 font-light leading-relaxed">
                        {text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-10 border-t border-gray-900/10 flex flex-col md:flex-row items-center justify-between gap-8">
                  <p className="text-3xl md:text-4xl font-black text-gray-900 italic">
                    Segítek benne.
                  </p>
                  <button 
                    onClick={onNavigateToCourse}
                    className="bg-[#1D1E2C] text-white px-10 py-4 rounded-xl font-bold hover:bg-gray-800 transition-all transform hover:scale-105 shadow-xl uppercase tracking-widest text-sm"
                  >
                    Változtatni akarok
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Text Section */}
      <section className="py-24 bg-white relative reveal">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-5xl">
          <div className="relative group mb-12">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#E88B7D] to-[#F9CFCC] rounded-tr-[5rem] rounded-bl-[5rem] -rotate-2 scale-[1.02] opacity-10 group-hover:rotate-0 transition-all duration-700"></div>
            <div className="bg-[#FFFDFD] p-12 md:p-20 rounded-tr-[5rem] rounded-bl-[5rem] border border-[#FDE8E4] relative z-10 shadow-sm">
              <h2 className="text-4xl md:text-5xl font-black mb-12 leading-[1.2] text-gray-900 tracking-tight uppercase">
                Állítsd helyre a tested hormonegyensúlyát természetes úton
              </h2>
              <div className="space-y-8 text-lg text-gray-500 leading-relaxed font-light text-left md:text-center px-4 max-w-4xl mx-auto">
                <p>
                  Az Aviva-rendszer fő pillére egy egyedi edzésprogram, amely sajátos mozdulatokkal serkenti a hormonális egyensúlyt és a kismedence egészségét. A torna fokozza a tápanyagokban, hormonokban és vitaminokban gazdag véráramot a kismedencei szervek felé, aktiválva, helyreállítva, regenerálva és támogatva azok működését.
                </p>
                <div className="p-8 bg-[#FFF0F0] rounded-tr-[3rem] rounded-bl-[3rem] border border-[#FDE8E4] relative group/quote max-w-3xl mx-auto shadow-sm">
                  <Sparkles className="absolute top-4 right-4 text-[#E88B7D] opacity-30 group-hover/quote:scale-125 transition-transform" />
                  <p className="font-semibold text-gray-800 italic text-xl md:text-2xl">
                    "Miben segít mindez neked? Abban, hogy teljesebb, harmonikusabb életet élhess, akár egészségügyi problémáid megoldásával is."
                  </p>
                </div>
              </div>
              <div className="mt-12">
                <button className="bg-white border-2 border-[#E88B7D] text-[#E88B7D] px-10 py-4 rounded-2xl font-bold uppercase tracking-widest hover:bg-[#E88B7D] hover:text-white transition-all">
                  Tudj meg többet
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instructor Section */}
      <section className="py-24 bg-[#FFF0F0]/50 reveal" id="about">
        <div className="container mx-auto px-4 md:px-8 flex flex-col items-center">
          <div className="relative mb-16 group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#E88B7D] to-[#F9CFCC] rounded-tr-[6rem] rounded-bl-[6rem] rotate-3 scale-[1.05] opacity-20 group-hover:rotate-6 transition-all duration-700"></div>
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop" 
              alt="Voith Rita" 
              className="w-[320px] h-[450px] md:w-[650px] md:h-[450px] object-cover rounded-tr-[6rem] rounded-bl-[6rem] relative z-10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </div>
          
          <div className="max-w-4xl text-center space-y-10">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight uppercase">Aviva-oktatód: <br/><span className="text-[#E88B7D]">Voith Rita</span></h2>
            <div className="space-y-6 text-gray-600 text-xl leading-relaxed italic">
              <p>Te is szenvedsz a rendszertelen vagy fájdalmas menstruációtól? A fogantatás nehézségeitől? A testi-lelki harmónia hiányától?</p>
              <p className="font-bold text-gray-900 not-italic text-2xl md:text-3xl max-w-3xl mx-auto uppercase">Megértelek. Én is jártam itt. Voith Rita vagyok, Aviva-oktató, a leendő segítőd.</p>
            </div>
            <button className="mt-10 bg-white border-2 border-gray-900 text-gray-900 px-10 py-5 rounded-2xl font-bold uppercase hover:bg-gray-900 hover:text-white transition-all shadow-lg">
              Ismerj meg
            </button>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-32 bg-white reveal">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight text-gray-900 uppercase">Sikertörténetek</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {successStories.map((story, idx) => (
              <div key={idx} className="relative group">
                <div className={`absolute inset-0 bg-gradient-to-tr from-[#FDE8E4] to-[#F9CFCC] rounded-tr-[3rem] rounded-bl-[3rem] rotate-2 scale-[1.03] opacity-20 group-hover:rotate-4 transition-all duration-500`}></div>
                <div className="bg-white p-10 rounded-tr-[3rem] rounded-bl-[3rem] shadow-xl border border-gray-50 relative z-10 h-full flex flex-col hover:-translate-y-2 transition-all duration-500">
                  <h3 className="text-2xl font-black text-gray-900 mb-1">{story.name}</h3>
                  <p className="text-[#E88B7D] text-sm font-bold uppercase tracking-wider mb-6">{story.title}</p>
                  <p className="text-gray-600 font-light leading-relaxed text-lg italic">
                    "{story.text}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-[#FFFDFD] reveal" id="faq">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#E88B7D] to-[#F9CFCC] rounded-tr-[5rem] rounded-bl-[5rem] rotate-1 scale-[1.01] opacity-10 group-hover:rotate-2 transition-all duration-700"></div>
            <div className="bg-[#FFFDFD] p-10 md:p-20 rounded-tr-[5rem] rounded-bl-[5rem] border border-[#FDE8E4] relative z-10 shadow-sm">
              <div className="text-center mb-16">
                <h2 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight uppercase">Gyakran Ismételt Kérdések</h2>
              </div>
              <div className="max-w-4xl mx-auto">
                <Accordion items={FAQ_DATA} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blogroll Section */}
      <section className="py-32 bg-[#FFFDFD] reveal">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="text-center mb-24 space-y-4">
             <h2 className="text-4xl md:text-6xl font-black tracking-tight text-gray-900 uppercase">
               Minden az Aviváról
             </h2>
             <p className="text-xl text-[#E88B7D] font-bold italic">
               Voith Rita oktató szakmai blogja
             </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 mb-20">
            {blogPosts.map((post, idx) => (
              <div key={idx} className="group cursor-pointer" onClick={() => onNavigateToPost(post.id)}>
                <div className="relative mb-8 overflow-hidden rounded-tr-[3rem] rounded-bl-[3rem] aspect-[4/3] shadow-lg">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1D1E2C]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-black leading-tight text-[#E88B7D] hover:text-gray-900 transition-colors uppercase tracking-tight">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 font-light text-sm line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <button className="inline-flex items-center space-x-2 text-[#E88B7D] font-bold text-sm uppercase tracking-widest group/link">
                    <span>Olvass tovább</span>
                    <ArrowUpRight size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
             <button 
                onClick={onNavigateToBlog}
                className="bg-[#FDE8E4] text-[#E88B7D] border-2 border-[#FDE8E4] px-12 py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-white hover:border-[#E88B7D] transition-all transform hover:scale-105"
             >
               Irány a blog
             </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-[#E88B7D] reveal text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
        <div className="container mx-auto px-4 md:px-8 max-w-4xl relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tight uppercase">
            Egészség a postafiókodban
          </h2>
          <div className="space-y-6 mb-12 max-w-2xl mx-auto">
            <p className="text-lg md:text-xl font-medium opacity-90">
              Iratkozz fel hírlevelemre a testi-lelki egyensúlyod támogatásáért- segíts önmagadnak kapcsolódni saját magadhoz.
            </p>
          </div>

          <form className="max-w-xl mx-auto text-left space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-bold uppercase tracking-widest opacity-90">E-mail-cím*</label>
              <input 
                type="email" 
                id="email"
                placeholder="pelda@email.hu"
                className="w-full bg-white/10 border-b-2 border-white/30 focus:border-white py-4 outline-none transition-all placeholder:text-white/40 font-medium text-xl"
                required
              />
            </div>

            <div className="flex items-start space-x-4 group cursor-pointer">
              <div className="relative flex items-center pt-1">
                <input 
                  type="checkbox" 
                  id="consent"
                  className="w-6 h-6 rounded border-2 border-white/50 bg-transparent checked:bg-white checked:border-white transition-all appearance-none cursor-pointer"
                  required
                />
              </div>
              <label htmlFor="consent" className="text-sm font-medium leading-relaxed opacity-90 cursor-pointer">
                Igen, jóváhagyom, hogy az emailcímemre hírlevelet küldj, Rita! Az adatvédelmi nyilatkozatot elfogadom.
              </label>
            </div>

            <button 
              type="submit"
              className="w-full sm:w-auto bg-[#FF8C69] hover:bg-white hover:text-[#FF8C69] text-white px-12 py-5 rounded-2xl font-black text-lg uppercase tracking-widest shadow-2xl transition-all transform hover:scale-105 active:scale-95"
            >
              Feliratkozom
            </button>
          </form>

          <p className="mt-12 text-[10px] uppercase tracking-[0.2em] opacity-40 font-bold">
            Biztonságos és spammentes csatlakozás
          </p>
        </div>
      </section>
    </>
  );
};

export default HomeView;
