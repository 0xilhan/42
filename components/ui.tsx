import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const GlassCard: React.FC<{ 
  children: ReactNode; 
  className?: string; 
  hover?: boolean; 
  onClick?: () => void 
}> = ({ children, className = "", hover = false, onClick }) => (
  <motion.div 
    whileHover={hover ? { y: -5, scale: 1.02, boxShadow: "0 10px 40px -10px rgba(167, 139, 250, 0.2)" } : {}}
    onClick={onClick}
    className={`backdrop-blur-2xl bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6 shadow-2xl relative overflow-hidden flex flex-col transition-colors duration-300 ${className}`}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-amber-500/5 pointer-events-none" />
    <div className="relative z-10 flex-1">
      {children}
    </div>
  </motion.div>
);

export const Card = GlassCard;

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ 
  children, 
  className = "", 
  ...props 
}) => (
  <button 
    className={`bg-white/5 hover:bg-white/10 active:bg-white/20 text-white border border-white/10 rounded-lg transition-all duration-200 flex items-center justify-center ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const Badge: React.FC<{ 
  text?: string;
  children?: ReactNode; 
  color?: 'violet' | 'fuchsia' | 'amber' | 'rose' | 'blue' | 'emerald' | 'gray'; 
  variant?: 'default' | 'outline' | 'warning';
  className?: string 
}> = ({ text, children, color, variant, className="" }) => {
  let finalColor = color || "violet";
  if (variant === 'default') finalColor = 'violet';
  if (variant === 'outline') finalColor = 'gray';
  if (variant === 'warning') finalColor = 'amber';

  const colorClasses: Record<string, string> = {
    violet: "bg-violet-500/10 text-violet-300 border-violet-500/20",
    fuchsia: "bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/20",
    amber: "bg-amber-500/10 text-amber-300 border-amber-500/20",
    rose: "bg-rose-500/10 text-rose-300 border-rose-500/20",
    blue: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    emerald: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    gray: "bg-slate-500/10 text-slate-400 border-slate-500/20",
  };
  return (
    <span className={`px-2 py-1 rounded-md text-[10px] md:text-xs font-mono border whitespace-nowrap ${colorClasses[finalColor] || colorClasses.violet} ${className}`}>
      {text || children}
    </span>
  );
};

export const PageTransition: React.FC<{ children: ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
    className="h-full w-full"
  >
    {children}
  </motion.div>
);

export const SectionTitle: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="mb-8">
    <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
    {subtitle && <p className="text-slate-400">{subtitle}</p>}
  </div>
);