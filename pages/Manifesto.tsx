import React from 'react';
import { Sparkles, Lock, Activity, Rocket, Code, Gift } from 'lucide-react';
import { PageTransition, GlassCard } from '../components/ui';

export default function ManifestoPage() {
  return (
    <PageTransition>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 md:gap-8 pb-8">
        <div className="xl:col-span-8 space-y-6">
          <GlassCard className="border-t-4 border-t-fuchsia-400">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8 border-b border-white/10 pb-6">
              <div className="p-4 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 rounded-2xl text-fuchsia-300 shadow-inner border border-white/5">
                <Sparkles size={28} />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">Two Games, One Market</h3>
                <p className="text-violet-300 text-sm font-mono mt-1">Solving the "Thin-Crowd" Problem</p>
              </div>
            </div>
            
            <div className="prose prose-invert max-w-none space-y-6 text-slate-300 font-light leading-relaxed">
              <p className="text-base md:text-lg text-white font-medium">
                Traditional prediction markets are boring. They suffer from low liquidity because only "nerds" trade the outcome.
              </p>
              <p className="text-sm md:text-base">
                42 changes the meta by co-locating two distinct types of traders in the same liquidity pool:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                <div className="p-4 md:p-6 rounded-xl bg-violet-500/5 border border-violet-500/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10"><Lock size={64} /></div>
                  <div className="text-violet-400 font-bold font-mono text-xs md:text-sm mb-2 uppercase">Type A: Conviction</div>
                  <div className="text-white font-bold text-base md:text-lg mb-2">The Believer</div>
                  <div className="text-xs md:text-sm text-slate-400">
                    Trades on <strong>belief</strong>. Commits early, holds through noise. Provides the "Directional Anchor".
                  </div>
                </div>
                <div className="p-4 md:p-6 rounded-xl bg-fuchsia-500/5 border border-fuchsia-500/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10"><Activity size={64} /></div>
                  <div className="text-fuchsia-400 font-bold font-mono text-xs md:text-sm mb-2 uppercase">Type B: Momentum</div>
                  <div className="text-white font-bold text-base md:text-lg mb-2">The Surfer</div>
                  <div className="text-xs md:text-sm text-slate-400">
                    Trades on <strong>attention</strong>. Enters when hype builds, exits when it fades. Provides "Turnover".
                  </div>
                </div>
              </div>

              <h4 className="text-white font-bold text-lg mt-6">Winner Takes All (Convexity)</h4>
              <p className="text-sm md:text-base">
                Unlike standard $1 binary options where profit is capped, 42 uses a "Winner Takes All" format. 
                The winning outcome absorbs the <strong>entire collateral pool</strong> of losing outcomes. 
              </p>
            </div>
          </GlassCard>
        </div>

        <div className="xl:col-span-4 space-y-6">
          <GlassCard className="bg-gradient-to-b from-fuchsia-900/20 to-slate-900/40 border-fuchsia-500/20 text-center h-full flex flex-col justify-center min-h-[300px]">
            <div className="w-16 h-16 mx-auto bg-fuchsia-500 rounded-full blur-[20px] absolute top-10 left-1/2 -translate-x-1/2 opacity-40 pointer-events-none" />
            <Rocket size={40} className="mx-auto text-fuchsia-300 mb-4 relative z-10" />
            <h4 className="text-xl font-bold text-white mb-2">Private Beta</h4>
            <p className="text-sm text-slate-300 mb-6">
              Help shape the protocol. Early users get special "Roles" and multipliers.
            </p>
            <div className="text-xs font-mono text-slate-500 mb-2">ACCESS METHODS</div>
            <ul className="text-left space-y-2 mb-6 text-sm mx-auto inline-block">
              <li className="flex items-center gap-2 text-slate-300"><Code size={14} className="text-emerald-400"/> Find Codes on X/Discord</li>
              <li className="flex items-center gap-2 text-slate-300"><Gift size={14} className="text-purple-400"/> Waitlist Airdrop</li>
            </ul>
            <a href="https://discord.gg/8RVzTy3x" target="_blank" rel="noreferrer" className="w-full py-3 bg-gradient-to-r from-fuchsia-600 to-violet-600 hover:from-fuchsia-500 hover:to-violet-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-fuchsia-500/25 block">
              Join Discord
            </a>
          </GlassCard>
        </div>
      </div>
    </PageTransition>
  );
}
