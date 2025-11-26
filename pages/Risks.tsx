import React from 'react';
import { Users, AlertTriangle, Terminal, Database } from 'lucide-react';
import { PageTransition, GlassCard, Badge } from '../components/ui';

const TEAM_DATA = [
  {
    name: "Leo Zhang",
    role: "Founder",
    bg: "Stanford Math, Morgan Stanley, Sequoia China. Quantitative Finance Expert.",
    icon: <Terminal className="w-4 h-4" />
  },
  {
    name: "Ricardo Grobel",
    role: "Advisor (Co-Founder)",
    bg: "Ex-Itaú Unibanco Engineer. Transitioned to Advisor (2023).",
    icon: <Database className="w-4 h-4" />
  }
];

const INVESTORS = [
  { name: "Castle Island", tier: "Lead", type: "VC" },
  { name: "1kx", tier: "Lead", type: "VC" },
  { name: "Coinbase Ventures", tier: "Tier 1", type: "Strategic" },
  { name: "Dragonfly", tier: "Tier 1", type: "VC" },
  { name: "Circle", tier: "Tier 1", type: "Strategic" },
  { name: "Robot Ventures", tier: "Tier 2", type: "Angel" }
];

const RISKS = [
  {
    title: "Smart Contract Hack (Resolved)",
    severity: "CRITICAL",
    loss: "-$95.5k",
    date: "March 28, 2025",
    desc: "Unsafe integer conversion (uint128 truncation) in SilicaPools. Attacker withdrew 2x deposit.",
    color: "rose"
  },
  {
    title: "Regulatory Gap",
    severity: "HIGH",
    loss: "Unregistered",
    date: "Ongoing",
    desc: "Operates as an unregistered Prediction Market. High scrutiny sector (CFTC vs Polymarket/Kalshi).",
    color: "amber"
  },
  {
    title: "Oracle Dependency",
    severity: "MED",
    loss: "Centralization",
    date: "Architecture",
    desc: "Relies on federated nodes for off-chain data (hashrate/fees). Trust-minimized but not trustless.",
    color: "violet"
  }
];

export default function RiskTeamPage() {
  return (
    <PageTransition>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-8">
        {/* Team Section */}
        <div className="space-y-6">
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <Users className="text-violet-400" />
              <h3 className="text-xl font-bold text-white">Team & Backers</h3>
            </div>
            
            <div className="space-y-4">
              {TEAM_DATA.map((m, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/30 border border-white/5">
                  <div className="p-3 bg-slate-900 rounded-lg text-violet-400 mt-1">{m.icon}</div>
                  <div>
                    <div className="font-bold text-white">{m.name}</div>
                    <div className="text-xs font-bold text-fuchsia-400 mb-1">{m.role}</div>
                    <div className="text-xs text-slate-400 leading-relaxed">{m.bg}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-white/10">
              <h4 className="text-xs font-mono text-slate-500 mb-3 uppercase tracking-widest">Investors ($7.2M Raised)</h4>
              <div className="grid grid-cols-2 gap-2">
                {INVESTORS.map((inv, i) => (
                  <div key={i} className="text-xs px-3 py-2 bg-white/5 text-slate-300 rounded border border-white/5 flex justify-between">
                    <span>{inv.name}</span>
                    <span className={`opacity-50 ${inv.tier === 'Lead' ? 'text-amber-400 font-bold opacity-100' : ''}`}>{inv.tier}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Risk Radar */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <AlertTriangle size={18} className="text-rose-400" /> 
              Risk Radar
            </h3>
            <span className="text-xs font-mono text-rose-400 animate-pulse">LIVE ALERTS</span>
          </div>
          
          {RISKS.map((risk, i) => (
            <GlassCard key={i} className={`border-l-2 ${risk.color === 'rose' ? 'border-l-rose-400' : risk.color === 'amber' ? 'border-l-amber-400' : 'border-l-violet-400'}`}>
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-slate-200 text-sm">{risk.title}</h4>
                <Badge text={risk.severity} color={risk.color as any} />
              </div>
              <div className="text-[10px] font-mono text-slate-500 mb-2">{risk.date}</div>
              <p className="text-xs text-slate-400 mb-2 leading-relaxed">{risk.desc}</p>
              {risk.loss !== "N/A" && (
                <div className="text-xs font-mono text-rose-300 bg-rose-950/30 px-2 py-1 rounded inline-block border border-rose-500/20">
                  Impact: {risk.loss}
                </div>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
