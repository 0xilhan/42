import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Twitter, Linkedin, Award, User } from 'lucide-react';
import { Card, SectionTitle, Badge, Button } from '../components/ui';

export default function Team() {
  return (
    <div className="bg-brand-black min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4">
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
        >
          <SectionTitle 
            title="Core Team" 
            subtitle="Built by experts in quantitative finance and mathematics." 
          />

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Leo Zhang */}
            <Card className="p-0 overflow-visible relative group">
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                   <div className="flex items-center gap-4">
                     <div className="w-16 h-16 bg-brand-highlight/20 rounded-full flex items-center justify-center text-brand-highlight border border-brand-highlight/30">
                        <User size={32} />
                     </div>
                     <div>
                       <h3 className="text-2xl font-bold text-white">Leo Zhang</h3>
                       <Badge variant="default">Founder</Badge>
                     </div>
                   </div>
                </div>

                <p className="text-white/60 mb-6 italic border-l-2 border-brand-highlight/50 pl-4 py-1">
                  "Given that we cannot currently develop on Bitcoin, developing on Ethereum is the most decentralized approach available."
                </p>

                <div className="space-y-4 mb-8">
                   <div className="flex items-start gap-3">
                      <GraduationCap className="text-white/40 mt-1 shrink-0" size={18} />
                      <div>
                        <span className="block text-white font-medium">Stanford University</span>
                        <span className="text-sm text-white/40">Bachelor's in Mathematics</span>
                      </div>
                   </div>
                   <div className="flex items-start gap-3">
                      <Briefcase className="text-white/40 mt-1 shrink-0" size={18} />
                      <div>
                        <span className="block text-white font-medium">Previous Experience</span>
                        <ul className="text-sm text-white/40 list-disc list-inside mt-1 space-y-1">
                          <li>Equity Derivative Analyst at Morgan Stanley</li>
                          <li>Investment Analyst at Sequoia Capital China</li>
                          <li>Founder of Anicca Research</li>
                        </ul>
                      </div>
                   </div>
                </div>

                <div className="flex gap-3">
                  <Button className="text-sm px-4 py-2">
                    <Twitter size={16} />
                  </Button>
                  <Button className="text-sm px-4 py-2">
                    <Linkedin size={16} />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Ricardo Grobel */}
            <Card className="p-0 overflow-visible relative group">
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                   <div className="flex items-center gap-4">
                     <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center text-white/40 border border-white/10">
                        <User size={32} />
                     </div>
                     <div>
                       <h3 className="text-2xl font-bold text-white">Ricardo Grobel</h3>
                       <div className="flex gap-2">
                         <Badge variant="outline">Co-Founder</Badge>
                         <Badge variant="warning">Advisor</Badge>
                       </div>
                     </div>
                   </div>
                </div>

                <p className="text-white/60 mb-6 border-l-2 border-white/10 pl-4 py-1">
                   Led the initial engineering efforts for the Alkimiya protocol architecture.
                </p>

                <div className="space-y-4 mb-8">
                   <div className="flex items-start gap-3">
                      <Briefcase className="text-white/40 mt-1 shrink-0" size={18} />
                      <div>
                        <span className="block text-white font-medium">Engineer at Itaú Unibanco</span>
                        <span className="text-sm text-white/40">Major Brazilian Bank</span>
                      </div>
                   </div>
                   <div className="flex items-start gap-3">
                      <Award className="text-white/40 mt-1 shrink-0" size={18} />
                      <div>
                        <span className="block text-white font-medium">Current Status</span>
                        <span className="text-sm text-white/40">
                          Transitioned to Advisor role in March 2023. Currently working on a stealth startup.
                        </span>
                      </div>
                   </div>
                </div>

                <div className="flex gap-3 mt-auto">
                   <Button className="text-sm px-4 py-2">
                    <Twitter size={16} />
                  </Button>
                  <Button className="text-sm px-4 py-2">
                    <Linkedin size={16} />
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          <div className="bg-brand-gray/30 border border-white/5 rounded-xl p-8 text-center max-w-2xl mx-auto">
            <h3 className="text-xl font-bold mb-4">Notable Backing</h3>
            <p className="text-white/60 mb-6">
              The team is supported by industry giants, ensuring strong institutional guidance.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-white/40">
               <span>Castle Island Ventures</span>
               <span>•</span>
               <span>Dragonfly Capital</span>
               <span>•</span>
               <span>Coinbase Ventures</span>
               <span>•</span>
               <span>1kx</span>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
}