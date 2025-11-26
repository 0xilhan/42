import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Menu, X, Search, Newspaper, FileText, Scale, History, Cpu, ShieldAlert, Gift, Rocket
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CryptoAlchemyRibbon = () => (
  <div className="w-full bg-gradient-to-r from-violet-900 via-black to-fuchsia-900 border-b border-white/10 overflow-hidden relative h-10 md:h-12 flex items-center z-50 shadow-lg shrink-0">
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
    <motion.div 
      className="flex items-center gap-12 whitespace-nowrap absolute"
      animate={{ x: [0, -1000] }}
      transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
    >
      {[...Array(10)].map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <img 
            src="https://pbs.twimg.com/profile_images/1954480691242057728/Fg8Nrt_U_400x400.jpg" 
            alt="Crypto Alchemy"
            className="w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-fuchsia-400"
          />
          <span className="text-violet-200 text-xs md:text-sm font-medium tracking-wide">
            Follow <span className="font-bold text-white">Crypto Alchemy</span>
          </span>
          <span className="text-fuchsia-400 font-mono text-xs md:text-sm font-bold bg-fuchsia-500/10 px-2 py-1 rounded border border-fuchsia-500/30">
            @cryptoalchemy29
          </span>
          <div className="w-1.5 h-1.5 bg-amber-300 rounded-full mx-2 animate-pulse" />
        </div>
      ))}
    </motion.div>
    <a 
      href="https://twitter.com/cryptoalchemy29" 
      target="_blank" 
      rel="noreferrer"
      className="absolute right-4 top-1/2 -translate-y-1/2 bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 text-white text-[10px] md:text-xs font-bold px-3 py-1.5 md:px-4 md:py-2 rounded-full z-10 transition-all shadow-[0_0_15px_rgba(167,139,250,0.5)] hover:scale-105"
    >
      Follow Now
    </a>
  </div>
);

interface NavItemProps {
  to: string;
  label: string;
  icon: React.ElementType;
  onClick?: () => void;
  isAction?: boolean;
}

const NavItem = ({ to, label, icon: Icon, onClick, isAction = false }: NavItemProps) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) => `
      w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group
      ${isAction
        ? 'mt-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold shadow-lg shadow-violet-500/20 hover:scale-105'
        : isActive 
          ? 'bg-white/10 text-white shadow-[0_0_20px_rgba(167,139,250,0.1)] border border-white/10' 
          : 'text-slate-400 hover:bg-white/5 hover:text-white'
      }
    `}
  >
    {({ isActive }) => (
      <>
        <Icon size={isAction ? 18 : 20} className={isActive ? "text-fuchsia-300" : isAction ? "text-white" : "group-hover:text-violet-300 transition-colors"} />
        <span className={`font-medium ${isActive ? "font-bold" : ""}`}>{label}</span>
        {isActive && <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 bg-fuchsia-400 rounded-full box-shadow-[0_0_10px_currentColor]" />}
      </>
    )}
  </NavLink>
);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: '/', label: 'Briefing', icon: Search },
    { to: '/news', label: 'News & Updates', icon: Newspaper },
    { to: '/manifesto', label: 'Manifesto', icon: FileText },
    { to: '/compare', label: 'vs Competitors', icon: Scale },
    { to: '/timeline', label: 'Timeline', icon: History },
    { to: '/mechanics', label: 'Mechanics', icon: Cpu },
    { to: '/risks', label: 'Risk & Team', icon: ShieldAlert },
    { to: '/tokenomics', label: 'Airdrop Ops', icon: Gift },
  ];

  return (
    <div className="min-h-screen bg-black text-slate-200 font-sans selection:bg-fuchsia-500/30 selection:text-fuchsia-200 overflow-x-hidden flex flex-col">
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-slate-950" />
        <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] bg-violet-900/30 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[80%] h-[80%] bg-fuchsia-900/20 rounded-full blur-[120px] animate-pulse delay-1000" />
        <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-amber-500/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />
      </div>

      <CryptoAlchemyRibbon />

      <div className="relative z-10 flex flex-col md:flex-row flex-1 max-w-[1600px] mx-auto w-full">
        {/* Desktop Sidebar */}
        <div className="hidden md:flex flex-col w-64 p-6 sticky top-0 h-[calc(100vh-48px)] border-r border-white/5 bg-black/20 backdrop-blur-sm">
          <NavLink to="/" className="flex items-center gap-3 mb-10">
             <img 
               src="https://pbs.twimg.com/profile_images/1980895171207163904/XYBZmJJ5_400x400.jpg" 
               className="w-10 h-10 rounded-full border border-white/20"
               alt="42 Logo"
             />
            <div>
              <div className="font-bold text-white tracking-tight">42 SPACE</div>
              <div className="text-[10px] text-fuchsia-400 font-mono tracking-widest">RESEARCH</div>
            </div>
          </NavLink>

          <nav className="space-y-2 flex-1 overflow-y-auto custom-scrollbar">
            {links.map(link => (
              <NavItem 
                key={link.to} 
                to={link.to} 
                label={link.label} 
                icon={link.icon} 
              />
            ))}
            <a 
              href="https://discord.gg/8RVzTy3x"
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold shadow-lg shadow-violet-500/20 hover:scale-105"
            >
               <Rocket size={18} />
               <span>Join Discord</span>
            </a>
          </nav>

          <div className="mt-4 pt-4 border-t border-white/5">
            <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl border border-white/5">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse box-shadow-[0_0_10px_#10b981]" />
              <div className="text-xs text-slate-400">
                Status: <span className="text-emerald-400 font-bold">BETA LIVE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-white/5 bg-black/40 backdrop-blur-md sticky top-0 z-40">
           <NavLink to="/" className="flex items-center gap-2">
             <img 
               src="https://pbs.twimg.com/profile_images/1980895171207163904/XYBZmJJ5_400x400.jpg" 
               className="w-8 h-8 rounded-full border border-white/20"
               alt="42 Logo"
             />
             <span className="font-bold text-white tracking-tight">42 SPACE</span>
           </NavLink>
           <button 
             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
             className="p-2 text-slate-200 hover:text-white bg-white/5 rounded-lg border border-white/5"
           >
             {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
           </button>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto min-h-[calc(100vh-48px)]">
          <AnimatePresence mode="wait">
            {children}
          </AnimatePresence>
        </main>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-0 z-30 bg-black/95 backdrop-blur-xl md:hidden pt-20 px-4"
            >
              <div className="flex flex-col gap-2">
                {links.map(link => (
                  <NavItem 
                    key={link.to} 
                    to={link.to} 
                    label={link.label} 
                    icon={link.icon} 
                    onClick={() => setIsMobileMenuOpen(false)} 
                  />
                ))}
                 <a 
                    href="https://discord.gg/8RVzTy3x"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold"
                  >
                    <Rocket size={18} />
                    <span>Join Discord</span>
                  </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};