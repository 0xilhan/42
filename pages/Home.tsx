import React from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu } from 'lucide-react';
import { PageTransition } from '../components/ui';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <PageTransition>
      <div className="flex flex-col items-center justify-center min-h-[50vh] md:min-h-[60vh] text-center space-y-6 md:space-y-10 relative overflow-hidden py-10 px-4">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-amber-500/20 rounded-full blur-[80px] md:blur-[100px] pointer-events-none mix-blend-screen" />
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 1 }}
          className="relative z-10 flex flex-col items-center"
        >
          <div className="relative">
            <img 
              src="https://pbs.twimg.com/profile_images/1980895171207163904/XYBZmJJ5_400x400.jpg" 
              alt="42 Logo" 
              className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white/10 shadow-[0_0_40px_rgba(167,139,250,0.4)] mb-6"
            />
            <div className="absolute -bottom-2 -right-2 rotate-12 bg-gradient-to-r from-amber-200 to-amber-400 text-black font-black px-3 py-1 md:px-4 md:py-1 rounded-full text-[10px] md:text-xs shadow-lg shadow-amber-500/30 whitespace-nowrap">
              PRIVATE BETA
            </div>
          </div>

          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-violet-100 to-violet-400 drop-shadow-2xl mt-4">
            42 PROTOCOL
          </h1>
          <div className="text-xs md:text-sm font-mono text-slate-400 tracking-widest mt-2 bg-white/5 px-3 py-1 rounded-full">
            FORMERLY <span className="line-through decoration-rose-500 decoration-2 opacity-50">ALKIMIYA</span>
          </div>
        </motion.div>

        <div className="space-y-4 max-w-2xl relative z-10">
          <h2 className="text-base md:text-xl font-medium text-fuchsia-300 tracking-widest uppercase font-mono">
            Conviction Meets Momentum
          </h2>
          <p className="text-slate-300 text-sm md:text-lg leading-relaxed font-light px-2">
            A new kind of prediction market where <span className="text-white font-semibold">Truth Seekers</span> and <span className="text-white font-semibold">Trend Surfers</span> collide. Liquid markets for Culture and Blockspace.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 w-full max-w-lg relative z-10">
          <Link to="/tokenomics" className="w-full sm:flex-1">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full h-full px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-violet-50 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2"
            >
              <Code size={20} /> Code Hunt
            </motion.button>
          </Link>
          
          <Link to="/mechanics" className="w-full sm:flex-1">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full h-full px-8 py-4 bg-white/5 text-white font-bold rounded-xl border border-white/10 hover:bg-white/10 hover:border-violet-400/50 transition-all flex items-center justify-center gap-2 backdrop-blur-md"
            >
              <Cpu size={20} /> How It Works
            </motion.button>
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
