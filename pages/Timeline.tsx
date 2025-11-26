import React from 'react';
import { History } from 'lucide-react';
import { PageTransition, GlassCard, Badge } from '../components/ui';

const TimelineItem = ({ year, title, desc, active = false, tag }: { year: string, title: string, desc: string, active?: boolean, tag?: string }) => (
  <div className={`relative pl-8 pb-8 border-l ${active ? 'border-fuchsia-500' : 'border-white/10'} last:border-0`}>
    <div className={`absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full ${active ? 'bg-fuchsia-500 box-shadow-[0_0_10px_#d946ef]' : 'bg-slate-700'}`} />
    <div className="flex items-center gap-2 mb-1">
      <span className={`text-xs font-mono ${active ? 'text-fuchsia-400' : 'text-slate-500'}`}>{year}</span>
      {tag && <span className="text-[10px] bg-slate-800 text-slate-400 px-1 rounded">{tag}</span>}
    </div>
    <h4 className="text-white font-bold text-base mb-1">{title}</h4>
    <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

export default function TimelinePage() {
  return (
    <PageTransition>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-8">
        <div className="space-y-6">
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <History className="text-violet-400" />
              <h3 className="text-xl font-bold text-white">Protocol Timeline</h3>
            </div>
            <div className="mt-4">
              <TimelineItem 
                year="2021-2023" 
                title="Alkimiya Era" 
                desc="Leo Zhang founds Alkimiya. Raises $7.2M from Castle Island, 1kx, Coinbase. Product: Blockspace Hedging." 
                tag="OLD"
              />
              <TimelineItem 
                year="2024" 
                title="Mainnet Launch" 
                desc="Bitcoin markets on Ethereum. Base L2 markets launched." 
                tag="OLD"
              />
              <TimelineItem 
                year="MAR 2025" 
                title="The Exploit" 
                desc="SilicaPools hack ($95.5k loss). Protocol pauses. Pivot begins." 
                tag="PIVOT POINT"
              />
              <TimelineItem 
                year="LATE 2025" 
                title="Birth of 42" 
                desc="Pivot to Prediction Markets. Combining 'Blockspace' tech with 'Cultural' markets." 
                active 
                tag="CURRENT"
              />
            </div>
          </GlassCard>
        </div>

        <div className="space-y-6">
          <GlassCard className="border-l-4 border-l-gray-500">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-bold text-slate-300 mb-2">Legacy Product: Alkimiya</h3>
              <Badge text="DISCONTINUED FOCUS" color="gray" />
            </div>
            <p className="text-slate-400 text-sm mb-4">
              "Blockspace Hedging" - Like airline fuel hedging but for Bitcoin miners. 
              <strong> Status:</strong> Tech stack remains, but consumer focus has shifted.
            </p>
          </GlassCard>

          <GlassCard className="border-l-4 border-l-fuchsia-500">
            <div className="flex justify-between items-start">
               <h3 className="text-lg font-bold text-white mb-2">Current Product: 42</h3>
               <Badge text="ACTIVE BETA" color="fuchsia" />
            </div>
            <p className="text-slate-300 text-sm mb-4">
              Generalized Prediction Markets. Trading "Everything".
            </p>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2">✅ <span className="text-white">Hard Data:</span> Bitcoin Fees, L2 Gas (Inherited from Alkimiya)</li>
              <li className="flex items-center gap-2">✅ <span className="text-white">Soft Data:</span> Memecoin Trends, Virality, Politics (New)</li>
            </ul>
          </GlassCard>
        </div>
      </div>
    </PageTransition>
  );
}
