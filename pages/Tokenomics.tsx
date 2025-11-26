import React from 'react';
import { Gift, Code } from 'lucide-react';
import { PageTransition, GlassCard, Badge } from '../components/ui';

export default function AirdropPage() {
  return (
    <PageTransition>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-full pb-8">
        <div className="xl:col-span-2">
          <GlassCard className="h-full bg-gradient-to-br from-slate-900/60 to-violet-900/20 border-violet-500/20">
            <div className="flex flex-col sm:flex-row justify-between items-start mb-8 gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Gift className="text-fuchsia-400" /> Fourier Program
                </h3>
                <p className="text-violet-300 text-sm font-mono mt-1">Private Beta Access & Points</p>
              </div>
              <div className="px-3 py-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-xs font-bold rounded shadow-[0_0_15px_rgba(167,139,250,0.4)] whitespace-nowrap">
                CODE HUNT LIVE
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10 relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Code size={40}/></div>
                <h4 className="font-bold text-white text-lg mb-1">1. The Code Hunt</h4>
                <p className="text-sm text-slate-400 mb-2">
                  Beta codes are hidden in social campaigns and Discord events. 
                  <span className="text-amber-300"> 4 more opportunities dropping soon.</span>
                </p>
                <a href="https://x.com/42space" target="_blank" rel="noreferrer" className="inline-block text-xs bg-slate-800 hover:bg-slate-700 px-3 py-1 rounded border border-white/10 transition-colors text-white">
                  Check X (@42space)
                </a>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10 relative overflow-hidden">
                <h4 className="font-bold text-white text-lg mb-1">2. Waitlist Airdrop</h4>
                <p className="text-sm text-slate-400">
                  Select users at <strong>42.space</strong> will be randomly airdropped invite codes via DM.
                </p>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10 relative overflow-hidden">
                 <h4 className="font-bold text-white text-lg mb-1">3. Content Amplifier</h4>
                 <p className="text-sm text-slate-400">
                   Active community members who create content increase chances of early access.
                 </p>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="flex flex-col gap-6">
          <GlassCard className="flex-1">
            <h4 className="text-sm font-bold text-white mb-4">Tier System</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-2 rounded bg-amber-500/10 border border-amber-500/20">
                <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center font-bold text-black text-xs">G</div>
                <div>
                  <div className="text-xs font-bold text-amber-200">GOLD</div>
                  <div className="text-[10px] text-amber-200/60">Top Contributors</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 rounded bg-slate-400/10 border border-slate-400/20">
                <div className="w-8 h-8 rounded-full bg-slate-400 flex items-center justify-center font-bold text-black text-xs">S</div>
                <div>
                  <div className="text-xs font-bold text-slate-200">SILVER</div>
                  <div className="text-[10px] text-slate-400">Active Traders</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 rounded bg-orange-700/10 border border-orange-700/20">
                <div className="w-8 h-8 rounded-full bg-orange-700 flex items-center justify-center font-bold text-white text-xs">B</div>
                <div>
                  <div className="text-xs font-bold text-orange-300">BRONZE</div>
                  <div className="text-[10px] text-orange-400/60">Verified Users</div>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="bg-blue-600/10 border-blue-500/20">
            <h4 className="text-blue-400 font-bold text-sm mb-2">Alpha Note</h4>
            <p className="text-xs text-blue-200 leading-relaxed">
              "No Token Yet". Protocol documentation (2024) states no token has been issued. Early points (Fourier) likely convert to future governance/rewards.
            </p>
          </GlassCard>
        </div>
      </div>
    </PageTransition>
  );
}
