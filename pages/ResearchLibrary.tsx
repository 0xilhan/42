import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Twitter } from 'lucide-react';
import { ResearchCard } from '../types';
import { SectionTitle, Badge } from '../components/ui';

// Mock data based on the "Deep Dive" context
const researchItems: ResearchCard[] = [
  {
    id: '1',
    title: '42 Private Beta Incoming: Everything You Need to Know',
    thumbnail: 'https://picsum.photos/seed/42beta/800/450', // 16:9 placeholder
    tweetUrl: 'https://x.com/42space/status/1988757323163267373'
  },
  {
    id: '2',
    title: 'Understanding Silica: The Float-to-Fixed Swap',
    thumbnail: 'https://picsum.photos/seed/silica/800/450',
    tweetUrl: 'https://x.com/cryptoalchemy29' // Fallback to user profile if specific tweet not provided
  },
  {
    id: '3',
    title: 'The Pivot: From Alkimiya to 42 Protocol',
    thumbnail: 'https://picsum.photos/seed/pivot/800/450',
    tweetUrl: 'https://x.com/cryptoalchemy29'
  },
  {
    id: '4',
    title: 'Deep Dive: Winner-Takes-All Market Mechanics',
    thumbnail: 'https://picsum.photos/seed/winner/800/450',
    tweetUrl: 'https://x.com/cryptoalchemy29'
  },
  {
    id: '5',
    title: 'Fourier Program: Strategies for Airdrop Farmers',
    thumbnail: 'https://picsum.photos/seed/fourier/800/450',
    tweetUrl: 'https://x.com/cryptoalchemy29'
  },
  {
    id: '6',
    title: 'The Hack Analysis: Lessons from March 2025',
    thumbnail: 'https://picsum.photos/seed/hack/800/450',
    tweetUrl: 'https://x.com/cryptoalchemy29'
  }
];

export default function ResearchLibrary() {
  return (
    <div className="bg-brand-black min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4">
        
        <SectionTitle 
          title="Research Library" 
          subtitle="Curated threads and deep dives on 42 Protocol." 
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {researchItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-brand-gray border border-white/5 rounded-xl overflow-hidden group hover:border-brand-highlight/50 transition-colors"
            >
              {/* 16:9 Thumbnail */}
              <div className="aspect-video w-full overflow-hidden relative">
                <img 
                  src={item.thumbnail} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute top-2 right-2">
                   <Badge variant="default">Thread</Badge>
                </div>
              </div>

              <div className="p-6 flex flex-col h-[180px]">
                <h3 className="text-xl font-bold leading-snug mb-auto group-hover:text-brand-highlight transition-colors">
                  {item.title}
                </h3>
                
                <a 
                  href={item.tweetUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white/60 hover:text-white transition-colors mt-4 w-fit"
                >
                  <span className="p-2 bg-black rounded-full border border-white/10">
                    <Twitter size={16} />
                  </span>
                  Read on X
                  <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-brand-highlight/10 rounded-2xl text-center">
            <h3 className="text-2xl font-bold mb-4">Want more Alpha?</h3>
            <p className="text-white/60 mb-6">Follow Crypto Alchemy for real-time updates and deep dives.</p>
            <a href="https://x.com/cryptoalchemy29" target="_blank" rel="noreferrer">
              <button className="bg-brand-highlight text-white px-8 py-3 rounded-full font-bold hover:bg-blue-600 transition-colors">
                 Follow @cryptoalchemy29
              </button>
            </a>
        </div>

      </div>
    </div>
  );
}