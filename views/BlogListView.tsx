
import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Sparkles, Filter } from 'lucide-react';
import { Page } from '../App';
import { getBlogPosts } from '../services/payloadService';
import type { BlogPost } from '../services/payloadService';

interface BlogListViewProps {
  onNavigate: (page: Page, id?: string) => void;
}

const BlogListView: React.FC<BlogListViewProps> = ({ onNavigate }) => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        const posts = await getBlogPosts();
        setBlogPosts(posts);
      } catch (error) {
        console.error('Error loading blog posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPosts();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('hu-HU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryLabel = (category?: string) => {
    const labels: Record<string, string> = {
      'stressz': 'Hormonális egészség',
      'kutatas': 'Kutatás',
      'gyakorlatok': 'Gyakorlatok',
    };
    return labels[category || ''] || category || 'Általános';
  };
  return (
    <div className="bg-[#FFFDFD] min-h-screen">
      {/* Hero Section */}
      <section className="pt-40 pb-20 bg-[#FDE8E4] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h1 className="text-6xl md:text-9xl font-black text-gray-900 leading-[0.9] uppercase tracking-tighter">
              AVIVA <br />
              <span className="serif italic font-normal text-[#E88B7D]">Blog</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 font-light max-w-2xl mx-auto leading-relaxed italic">
              Szakmai írások, személyes történetek és hasznos tippek a testi-lelki egyensúlyodhoz.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="flex justify-between items-center mb-16 border-b border-gray-100 pb-8">
            <div className="flex items-center space-x-2 text-gray-400 font-bold uppercase tracking-widest text-xs">
              <Sparkles size={14} />
              <span>Friss bejegyzések</span>
            </div>
            <button className="flex items-center space-x-2 text-gray-900 font-bold uppercase tracking-widest text-xs hover:text-[#E88B7D] transition-colors">
              <Filter size={14} />
              <span>Szűrés</span>
            </button>
          </div>

          {loading ? (
            <div className="text-center text-gray-400 py-20">Betöltés...</div>
          ) : blogPosts.length === 0 ? (
            <div className="text-center text-gray-400 py-20">Még nincsenek blog bejegyzések.</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
              {blogPosts.map((post) => (
                <div 
                  key={post.id} 
                  className="group cursor-pointer flex flex-col"
                  onClick={() => onNavigate('blog-detail', post.slug)}
                >
                  <div className="relative mb-8 overflow-hidden rounded-tr-[4rem] rounded-bl-[4rem] aspect-[4/5] shadow-lg">
                    <img 
                      src={post.image?.url || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop'} 
                      alt={post.image?.alt || post.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                      <span className="text-white font-black uppercase tracking-widest text-xs">Olvass tovább</span>
                    </div>
                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-900 shadow-sm">
                      {getCategoryLabel(post.category)}
                    </div>
                  </div>
                  
                  <div className="space-y-4 flex-1 flex flex-col">
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
                      {formatDate(post.publishedAt)}
                    </div>
                    <h2 className="text-2xl font-black leading-tight text-gray-900 group-hover:text-[#E88B7D] transition-colors uppercase tracking-tight">
                      {post.title}
                    </h2>
                    <p className="text-gray-500 font-light text-base line-clamp-4 leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <div className="pt-4">
                      <div className="inline-flex items-center space-x-2 text-[#E88B7D] font-bold text-sm uppercase tracking-widest group/link border-b-2 border-[#FDE8E4] pb-1 group-hover:border-[#E88B7D] transition-all">
                        <span>Részletek</span>
                        <ArrowUpRight size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Pagination Placeholder */}
      <section className="pb-24">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-4">
            <button className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-gray-900 font-bold hover:bg-[#E88B7D] hover:text-white transition-all shadow-sm">1</button>
            <button className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 font-bold hover:bg-gray-50 transition-all shadow-sm">2</button>
            <button className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 font-bold hover:bg-gray-50 transition-all shadow-sm">3</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogListView;
