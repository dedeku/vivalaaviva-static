
import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const COURSES = [
  {
    id: 'alap',
    title: "Aviva alaptanfolyam",
    description: "Tanuld meg tőlem az Aviva-módszer alapmozdulatsorát személyesen, és kerülj harmóniába a testeddel.",
    image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 'gyakorlo',
    title: "Aviva gyakorló óra",
    description: "Tedd rutinná az alaptanfolyamon tanultakat online gyakorlóórák segítségével, hogy a legtöbbet tehesd a hormonrendszeredért.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop",
  },
  {
    id: 'gatizom',
    title: "Aviva gátizomtorna",
    description: "...amit minden, ülőmunkát végző nőnek és férfinak ismernie kellene. Tudj meg többet a fontosságáról.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop",
  },
  {
    id: 'ovulacios',
    title: "Aviva ovulációs torna",
    description: "Speciális gyakorlatsor a ciklus támogatására és a fogantatás elősegítésére, személyre szabott figyelemmel.",
    image: "https://images.unsplash.com/photo-1518611012118-29a8d63ee0c2?q=80&w=2070&auto=format&fit=crop",
  }
];

interface CourseListViewProps {
  onSelectCourse: (id: string) => void;
}

const CourseListView: React.FC<CourseListViewProps> = ({ onSelectCourse }) => {
  return (
    <div className="bg-[#FFFDFD] min-h-screen">
      {/* Hero Section */}
      <section className="pt-40 pb-20 bg-[#FDE8E4]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
            <div className="lg:w-1/2 space-y-6">
              <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight leading-tight uppercase">
                Válassz <br />
                <span className="serif italic font-normal text-[#E88B7D]">AVIVA</span>-tanfolyamot!
              </h1>
              <p className="text-xl text-gray-500 font-light leading-relaxed max-w-xl">
                Az első alapmozdulatoktól egészen a speciális, testreszabott gyakorlatsorokig végigkísérlek az Aviva-utadon.
              </p>
            </div>
            <div className="lg:w-1/2">
               <img 
                src="https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=2070&auto=format&fit=crop" 
                alt="Courses Hero" 
                className="rounded-tr-[5rem] rounded-bl-[5rem] shadow-2xl w-full object-cover aspect-[16/9]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Grid List */}
      <section className="py-32">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-12">
            {COURSES.map((course) => (
              <div key={course.id} className="group relative flex flex-col bg-[#FDE8E4]/50 rounded-tr-[5rem] rounded-bl-[5rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-white/50">
                <div className="h-80 overflow-hidden relative">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                <div className="p-10 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">{course.title}</h2>
                    <Sparkles className="text-[#E88B7D] opacity-40" />
                  </div>
                  <p className="text-gray-600 font-light leading-relaxed mb-8 flex-1">{course.description}</p>
                  <button 
                    onClick={() => onSelectCourse(course.id)}
                    className="self-start bg-[#E88B7D] text-white px-8 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-md hover:bg-gray-900 transition-all flex items-center space-x-2"
                  >
                    <span>Megnézem a részleteket</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseListView;
