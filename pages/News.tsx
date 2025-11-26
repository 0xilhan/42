import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageTransition, GlassCard, Badge } from '../components/ui';

const NEWS_UPDATES = [
  {
    title: "The Pivot: From Alkimiya to 42",
    date: "Late 2025",
    img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop",
    link: "https://twitter.com/42space" 
  },
  {
    title: "Private Beta Access Codes",
    date: "Active Now",
    img: "https://images.unsplash.com/photo-1621504450168-38f647315648?q=80&w=2940&auto=format&fit=crop",
    link: "https://twitter.com/42space"
  },
  {
    title: "Security Post-Mortem: SilicaPools",
    date: "Mar 2025",
    img: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2940&auto=format&fit=crop",
    link: "https://twitter.com/42space"
  },
  {
    title: "Base L2 Gas Markets Live",
    date: "Jan 2025",
    img: "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?q=80&w=2997&auto=format&fit=crop",
    link: "https://twitter.com/42space"
  },
  {
    title: "The Fourier Program Points",
    date: "Ongoing",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2940&auto=format&fit=crop",
    link: "https://twitter.com/42space"
  },
  {
    title: "$7.2M Raise Led by Castle Island",
    date: "Jan 2023",
    img: "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=2788&auto=format&fit=crop",
    link: "https://twitter.com/42space"
  }
];

export default function NewsPage() {
  return (
    <PageTransition>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-8">
        {NEWS_UPDATES.map((item, i) => (
          <GlassCard key={i} hover className="p-0 overflow-hidden group hover:border-violet-500/50 bg-slate-900 transition-colors">
             {/* Image Container 16:9 */}
             <div className="relative w-full aspect-video overflow-hidden">
               <div className="absolute inset-0 bg-violet-900/20 mix-blend-overlay z-10" />
               <img 
                 src={item.img} 
                 alt={item.title}
                 className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
               />
               <div className="absolute top-2 right-2 z-20">
                  <Badge text={item.date} color="violet" className="bg-black/50 backdrop-blur-md border-white/10 text-white" />
               </div>
             </div>
             
             {/* Content */}
             <div className="p-5 flex flex-col flex-1 bg-slate-900/80 backdrop-blur-xl border-t border-white/5">
               <h3 className="text-lg font-bold text-white mb-4 line-clamp-2 group-hover:text-fuchsia-300 transition-colors">
                 {item.title}
               </h3>
               
               <a 
                 href={item.link} 
                 target="_blank" 
                 rel="noreferrer"
                 className="mt-auto flex items-center justify-between w-full px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-slate-300 hover:text-white transition-all group/btn border border-white/5"
               >
                 <span>Read on X</span>
                 <ArrowRight size={16} className="transform group-hover/btn:translate-x-1 transition-transform" />
               </a>
             </div>
          </GlassCard>
        ))}
      </div>
    </PageTransition>
  );
}