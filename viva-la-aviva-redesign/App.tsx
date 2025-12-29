
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Assistant from './components/Assistant';
import HomeView from './views/HomeView';
import CourseListView from './views/CourseListView';
import AlaptanfolyamView from './views/AlaptanfolyamView';
import GyakorloView from './views/GyakorloView';
import GatizomView from './views/GatizomView';
import OvulaciosView from './views/OvulaciosView';
import AboutView from './views/AboutView';
import MethodView from './views/MethodView';
import BlogListView from './views/BlogListView';
import BlogDetailView from './views/BlogDetailView';

export type Page = 'home' | 'course-list' | 'alaptanfolyam' | 'gyakorlo' | 'gatizom' | 'ovulacios' | 'about' | 'method' | 'blog-list' | 'blog-detail';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#courses') {
        setCurrentPage('course-list');
      } else if (hash === '#alaptanfolyam') {
        setCurrentPage('alaptanfolyam');
      } else if (hash === '#gyakorlo') {
        setCurrentPage('gyakorlo');
      } else if (hash === '#gatizom') {
        setCurrentPage('gatizom');
      } else if (hash === '#ovulacios') {
        setCurrentPage('ovulacios');
      } else if (hash === '#about') {
        setCurrentPage('about');
      } else if (hash === '#method') {
        setCurrentPage('method');
      } else if (hash === '#blog') {
        setCurrentPage('blog-list');
      } else if (hash.startsWith('#blog-detail')) {
        const id = hash.split('/')[1];
        if (id) setSelectedPostId(id);
        setCurrentPage('blog-detail');
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: Page, id?: string) => {
    setCurrentPage(page);
    if (id) setSelectedPostId(id);
    window.scrollTo(0, 0);
    const hashMap: Record<Page, string> = {
      'home': '',
      'course-list': 'courses',
      'alaptanfolyam': 'alaptanfolyam',
      'gyakorlo': 'gyakorlo',
      'gatizom': 'gatizom',
      'ovulacios': 'ovulacios',
      'about': 'about',
      'method': 'method',
      'blog-list': 'blog',
      'blog-detail': id ? `blog-detail/${id}` : 'blog-detail'
    };
    window.location.hash = hashMap[page];
  };

  return (
    <div className="min-h-screen selection:bg-[#F9CFCC] selection:text-[#E88B7D]">
      <Navbar 
        onNavigate={(p) => {
          if (p === 'home') navigateTo('home');
          else if (p === 'about') navigateTo('about');
          else if (p === 'method') navigateTo('method');
          else if (p === 'course') navigateTo('course-list');
          else if (p === 'blog') navigateTo('blog-list');
        }} 
        currentPage={currentPage} 
      />
      
      <main>
        {currentPage === 'home' && (
          <HomeView 
            onNavigateToCourse={() => navigateTo('course-list')} 
            onNavigateToBlog={() => navigateTo('blog-list')}
            onNavigateToPost={(id) => navigateTo('blog-detail', id)}
          />
        )}
        {currentPage === 'course-list' && (
          <CourseListView onSelectCourse={(id) => {
            if (id === 'alap') navigateTo('alaptanfolyam');
            if (id === 'gyakorlo') navigateTo('gyakorlo');
            if (id === 'gatizom') navigateTo('gatizom');
            if (id === 'ovulacios') navigateTo('ovulacios');
          }} />
        )}
        {currentPage === 'alaptanfolyam' && <AlaptanfolyamView onNavigate={navigateTo} />}
        {currentPage === 'gyakorlo' && <GyakorloView onNavigate={navigateTo} />}
        {currentPage === 'gatizom' && <GatizomView onNavigate={navigateTo} />}
        {currentPage === 'ovulacios' && <OvulaciosView onNavigate={navigateTo} />}
        {currentPage === 'about' && <AboutView onNavigate={navigateTo} />}
        {currentPage === 'method' && <MethodView onNavigate={navigateTo} />}
        {currentPage === 'blog-list' && <BlogListView onNavigate={navigateTo} />}
        {currentPage === 'blog-detail' && <BlogDetailView onNavigate={navigateTo} postId={selectedPostId} />}
      </main>

      <footer className="bg-white border-t border-gray-100 pt-32 pb-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-4 gap-16 mb-24">
            <div className="md:col-span-2 space-y-8">
              <img 
                src="https://framerusercontent.com/images/qXCMhQM7hzzDqyUzYTcCEvJdbk.png" 
                alt="Logo" 
                className="h-16 w-auto grayscale brightness-75 hover:grayscale-0 transition-all cursor-pointer"
                onClick={() => navigateTo('home')}
              />
              <p className="text-gray-400 max-w-md text-lg leading-relaxed font-light">
                Aviva-torna oktatás és női egészség-tanácsadás. 
                Segítünk visszatalálni a természetes egyensúlyhoz, közösségben, szakértő támogatással.
              </p>
            </div>
            <div>
              <h4 className="font-black text-xl mb-10 tracking-tight uppercase">Navigáció</h4>
              <ul className="space-y-6 text-gray-500 text-lg">
                <li><button onClick={() => navigateTo('about')} className="hover:text-[#E88B7D] transition-colors font-medium">Az oktatóról</button></li>
                <li><button onClick={() => navigateTo('method')} className="hover:text-[#E88B7D] transition-colors font-medium">A módszerről</button></li>
                <li><button onClick={() => navigateTo('course-list')} className="hover:text-[#E88B7D] transition-colors font-medium">Tanfolyamok</button></li>
                <li><button onClick={() => navigateTo('blog-list')} className="hover:text-[#E88B7D] transition-colors font-medium">Blog</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-xl mb-10 tracking-tight uppercase">Kapcsolat</h4>
              <ul className="space-y-6 text-gray-500 text-lg font-medium">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#E88B7D] rounded-full"></div>
                  <span>Budapest, XI. kerület</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#E88B7D] rounded-full"></div>
                  <span>hello@vivalaaviva.hu</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-10 text-center text-gray-400 text-sm font-medium tracking-widest uppercase">
            <p>&copy; {new Date().getFullYear()} Viva La Aviva. Minden jog fentartva.</p>
          </div>
        </div>
      </footer>

      <Assistant />
    </div>
  );
};

export default App;
