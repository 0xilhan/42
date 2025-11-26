import React from 'react';
import { PageTransition, GlassCard } from '../components/ui';

const COMPETITORS = [
  {
    aspect: "Focus",
    p42: "Blockspace + Cultural Trends",
    poly: "Politics, Sports, Crypto",
    kalshi: "Regulated Events (Fed Rates)"
  },
  {
    aspect: "Architecture",
    p42: "Ethereum / Base (L2)",
    poly: "Polygon (L2)",
    kalshi: "Centralized (Web2)"
  },
  {
    aspect: "Regulation",
    p42: "Unregistered (DeFi)",
    poly: "Offshore (Blocked in US)",
    kalshi: "CFTC Licensed (Legal in US)"
  },
  {
    aspect: "Est. Valuation",
    p42: "$7.2M Raised (Seed)",
    poly: "$1B+ (Est.)",
    kalshi: "$700M - $1B (Est.)"
  }
];

export default function ComparisonPage() {
  return (
    <PageTransition>
      <div className="space-y-8 pb-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-2">Competitor Benchmarking</h2>
          <p className="text-slate-400">How 42 stacks up against the titans of prediction.</p>
        </div>

        <div className="overflow-x-auto custom-scrollbar pb-4">
          <table className="w-full border-collapse min-w-[600px]">
            <thead>
              <tr>
                <th className="p-4 text-left text-slate-500 font-mono text-xs uppercase tracking-wider">Feature</th>
                <th className="p-4 text-left bg-violet-500/10 border-t-2 border-violet-500 rounded-tl-xl text-violet-300 font-bold text-lg">42 (Alkimiya)</th>
                <th className="p-4 text-left bg-slate-800/30 border-t-2 border-slate-700 text-slate-300 font-bold">Polymarket</th>
                <th className="p-4 text-left bg-slate-800/30 border-t-2 border-slate-700 rounded-tr-xl text-slate-300 font-bold">Kalshi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {COMPETITORS.map((row, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 text-slate-400 font-medium text-sm">{row.aspect}</td>
                  <td className="p-4 text-white font-bold bg-violet-500/5 shadow-[inset_0_0_20px_rgba(139,92,246,0.1)]">{row.p42}</td>
                  <td className="p-4 text-slate-300 text-sm">{row.poly}</td>
                  <td className="p-4 text-slate-300 text-sm">{row.kalshi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassCard className="border-l-4 border-l-emerald-500">
            <h4 className="font-bold text-white mb-2">Where 42 Wins</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>• <strong>Unique Niche:</strong> Only protocol offering direct exposure to blockchain fundamentals (Gas, Hashrate).</li>
              <li>• <strong>Data-Driven:</strong> Less reliant on pure opinion; grounded in on-chain metrics.</li>
              <li>• <strong>Convex Payoffs:</strong> "Winner Takes All" model offers higher upside than capped binary options.</li>
            </ul>
          </GlassCard>
          <GlassCard className="border-l-4 border-l-rose-500">
            <h4 className="font-bold text-white mb-2">Challenges</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>• <strong>Volume:</strong> Currently tiny compared to Polymarket's billions.</li>
              <li>• <strong>Complexity:</strong> Understanding "Silica" and "Gas Hedging" is harder than "Who will win the election?".</li>
              <li>• <strong>Regulatory:</strong> Unregistered status poses long-term risk similar to Polymarket.</li>
            </ul>
          </GlassCard>
        </div>
      </div>
    </PageTransition>
  );
}
