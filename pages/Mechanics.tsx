import React from 'react';
import { Zap, Badge as BadgeIcon, Cpu } from 'lucide-react';
import { PageTransition, GlassCard, Badge } from '../components/ui';

export default function Mechanics() {
  return (
    <PageTransition>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-8">
        <div className="space-y-6">
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <Zap className="text-amber-400" />
              <h3 className="text-xl font-bold text-white">Under The Hood</h3>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 opacity-75 hover:opacity-100 transition-opacity">
                <div className="flex justify-between mb-1">
                  <h4 className="font-bold text-slate-400">1. Silica Contracts</h4>
                  <Badge text="LEGACY CORE" color="gray" />
                </div>
                <p className="text-sm text-slate-500">
                  The original "Alkimiya" tech. A swap converting volatile streams (mining rewards) into fixed cash. Used now for "Hard Data" markets.
                </p>
              </div>

              <div className="p-4 bg-violet-500/10 rounded-xl border border-violet-500/30">
                <div className="flex justify-between mb-1">
                   <h4 className="font-bold text-fuchsia-300">2. Dynamic Parimutuel (DPM)</h4>
                   <Badge text="NEW CORE (42)" color="fuchsia" />
                </div>
                <p className="text-sm text-slate-300">
                  The pricing engine for 42. Price adjusts dynamically based on pooled funds. Enables continuous trading unlike old parimutuels.
                </p>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <h4 className="font-bold text-emerald-300 mb-1">3. Hash Vault</h4>
                <p className="text-sm text-slate-400">
                  Financial structuring layer. Packages raw swaps into Bonds or Perps.
                </p>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="space-y-6">
          <GlassCard className="bg-gradient-to-br from-slate-900 to-black border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Payoff Simulator</h3>
              <Badge text="Winner Takes All" color="rose" />
            </div>
            
            <div className="space-y-4">
              <p className="text-xs text-slate-400">
                In 42, you don't just win $1. You win a share of the <strong>entire losing pool</strong>.
              </p>
              
              <div className="p-4 bg-slate-800/50 rounded-lg">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">Your Bet (Correct):</span>
                  <span className="text-emerald-400">$100</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">Opposing Pool (Wrong):</span>
                  <span className="text-rose-400">$10,000</span>
                </div>
                <div className="h-px w-full bg-slate-600 my-2" />
                <div className="flex justify-between font-bold">
                  <span className="text-white">Your Payoff:</span>
                  <span className="text-amber-400 text-xl">🚀 &gt; $100</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-2">
                  *Payoff scales with the size of the counter-party pool. High conviction against the herd yields massive returns.
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </PageTransition>
  );
}
