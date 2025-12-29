
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Share2, Heart, Sparkles, Clock, Calendar, Quote, CheckCircle2 } from 'lucide-react';
import { Page } from '../App';
import { getBlogPostBySlug, extractPlainText } from '../services/payloadService';
import type { BlogPost } from '../services/payloadService';

interface BlogDetailViewProps {
  onNavigate: (page: Page) => void;
  postId: string | null;
}

const BlogDetailView: React.FC<BlogDetailViewProps> = ({ onNavigate, postId }) => {
  const [blogPost, setBlogPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogPost = async () => {
      if (!postId) {
        setLoading(false);
        return;
      }

      try {
        const post = await getBlogPostBySlug(postId);
        setBlogPost(post);
      } catch (error) {
        console.error('Error loading blog post:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPost();
  }, [postId]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('hu-HU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="bg-[#FFFDFD] min-h-screen flex items-center justify-center">
        <div className="text-gray-400 text-xl">Betöltés...</div>
      </div>
    );
  }

  if (!blogPost) {
    return (
      <div className="bg-[#FFFDFD] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-4">Bejegyzés nem található</h2>
          <button 
            onClick={() => onNavigate('blog-list')}
            className="text-[#E88B7D] font-bold uppercase tracking-widest text-sm"
          >
            Vissza a listához
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="bg-[#FFFDFD] min-h-screen">
      {/* Post Header */}
      <header className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#FDE8E4]/30 pointer-events-none"></div>
        <div className="container mx-auto px-4 md:px-8 max-w-5xl relative z-10">
          <button 
            onClick={() => onNavigate('blog-list')}
            className="group flex items-center space-x-2 text-[#E88B7D] font-bold uppercase tracking-widest text-xs mb-10 hover:translate-x-[-4px] transition-transform"
          >
            <ArrowLeft size={16} />
            <span>Vissza a listához</span>
          </button>

          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex items-center space-x-6 text-[10px] font-black uppercase tracking-[0.2em] text-[#E88B7D]">
              <span className="flex items-center space-x-1"><Calendar size={12} /> <span>{formatDate(blogPost.publishedAt)}</span></span>
              <span className="flex items-center space-x-1"><Clock size={12} /> <span>6 perc olvasás</span></span>
            </div>
            
            <h1 className="text-4xl md:text-7xl font-black text-gray-900 leading-[1.1] uppercase tracking-tighter">
              {blogPost.title}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-500 font-light leading-relaxed italic">
              {blogPost.excerpt}
            </p>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <section className="container mx-auto px-4 md:px-8 max-w-6xl -mt-10 mb-24 relative z-20">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#E88B7D] to-[#F9CFCC] rounded-tr-[5rem] rounded-bl-[5rem] rotate-1 scale-[1.02] opacity-20"></div>
          <img 
            src={blogPost.image?.url || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop'} 
            className="w-full h-[400px] md:h-[600px] object-cover rounded-tr-[5rem] rounded-bl-[5rem] shadow-2xl relative z-10"
            alt={blogPost.image?.alt || blogPost.title}
          />
        </div>
      </section>

      {/* Article Content */}
      <article className="container mx-auto px-4 md:px-8 max-w-4xl mb-40">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Main text */}
          <div className="lg:w-full space-y-12 text-lg md:text-xl text-gray-600 font-light leading-relaxed">
            <div className="prose prose-lg prose-gray max-w-none">
              <p className="font-bold text-gray-900 text-2xl leading-relaxed first-letter:text-7xl first-letter:font-black first-letter:text-[#E88B7D] first-letter:mr-3 first-letter:float-left">
                {blogPost.excerpt}
              </p>
              <div className="whitespace-pre-wrap">
                {extractPlainText(blogPost.content)}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Sharing & Newsletter */}
      <section className="bg-[#FDE8E4]/40 py-24 mb-40">
        <div className="container mx-auto px-4 text-center space-y-8">
          <div className="flex justify-center space-x-4">
            <button className="bg-white p-4 rounded-full shadow-md text-gray-400 hover:text-[#E88B7D] transition-all"><Share2 size={24} /></button>
            <button className="bg-white p-4 rounded-full shadow-md text-gray-400 hover:text-red-500 transition-all"><Heart size={24} /></button>
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tight">Tetszett a bejegyzés?</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Iratkozz fel hírlevelemre, hogy ne maradj le a legfrissebb írásokról és tanfolyami időpontokról!</p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input type="email" placeholder="E-mail címed" className="flex-1 px-6 py-4 rounded-xl border border-white focus:outline-none focus:ring-2 focus:ring-[#E88B7D]" />
            <button className="bg-[#E88B7D] text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs">Feliratkozom</button>
          </div>
        </div>
      </section>

      {/* Footer Nav */}
      <section className="py-24 bg-[#FFFDFD] reveal border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
           <div className="grid md:grid-cols-2 gap-12">
             <button onClick={() => onNavigate('blog-list')} className="flex items-center justify-between p-10 bg-white border border-gray-100 rounded-tr-[4rem] rounded-bl-[4rem] hover:shadow-xl transition-all group">
               <div className="text-left">
                 <p className="text-[#E88B7D] font-bold uppercase tracking-widest text-xs mb-2">Több írás</p>
                 <h3 className="text-3xl font-black uppercase tracking-tight">Blog lista</h3>
               </div>
               <Sparkles className="text-[#E88B7D] group-hover:scale-125 transition-transform" />
             </button>
             <button onClick={() => onNavigate('course-list')} className="flex items-center justify-between p-10 bg-white border border-gray-100 rounded-tr-[4rem] rounded-bl-[4rem] hover:shadow-xl transition-all group">
               <div className="text-left">
                 <p className="text-[#E88B7D] font-bold uppercase tracking-widest text-xs mb-2">Gyakorlat</p>
                 <h3 className="text-3xl font-black uppercase tracking-tight">Tanfolyamok</h3>
               </div>
               <Heart className="text-[#E88B7D] group-hover:scale-125 transition-transform" />
             </button>
           </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetailView;
