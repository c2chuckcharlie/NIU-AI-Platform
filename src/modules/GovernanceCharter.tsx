import React from 'react';
import { 
  Scroll, ShieldCheck, Users, Scale, 
  Zap, PenTool, CheckCircle, Award
} from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export const GovernanceCharter = () => {
  const { t } = useLanguage();

  const principles = [
    { icon: Zap, title: t.charter_page.p1, desc: 'AI is integrated into the core institutional decision-making process.' },
    { icon: ShieldCheck, title: t.charter_page.p2, desc: 'All AI usage and data processing must be transparent to stakeholders.' },
    { icon: Scale, title: t.charter_page.p3, desc: 'Technological expansion must not compromise institutional equity.' },
    { icon: Scroll, title: t.charter_page.p4, desc: 'Robust data infrastructure must precede any policy enforcement.' },
    { icon: Users, title: t.charter_page.p5, desc: 'AI should augment faculty capabilities, not replace professional judgment.' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-niu-gold/10 border border-niu-gold/20 mb-4">
          <Award className="w-8 h-8 text-niu-gold" />
        </div>
        <h2 className="text-4xl font-bold text-white tracking-tight">{t.charter_page.title}</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Establishing the ethical and operational framework for AI-driven governance at National Ilan University.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center mb-4">{t.charter_page.principles}</h3>
        {principles.map((p, i) => (
          <div key={i} className="card-glass p-6 flex gap-6 items-start">
            <div className="w-12 h-12 rounded-xl bg-niu-gold/10 flex items-center justify-center shrink-0">
              <p.icon className="w-6 h-6 text-niu-gold" />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-bold text-white">{p.title}</h4>
              <p className="text-sm text-slate-400 leading-relaxed">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card-glass p-8 space-y-8">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center">{t.charter_page.signatures}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[t.charter_page.president, t.charter_page.provost, t.charter_page.deans].map((role, i) => (
            <div key={i} className="text-center space-y-4">
              <div className="h-px bg-niu-border w-full" />
              <div className="flex flex-col items-center gap-1">
                <PenTool className="w-4 h-4 text-slate-600 mb-2" />
                <p className="text-xs font-bold text-white uppercase">{role}</p>
                <div className="flex items-center gap-1 text-[10px] text-emerald-500 font-bold">
                  <CheckCircle className="w-3 h-3" /> Digitally Signed
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center text-[10px] text-slate-600 uppercase tracking-widest">
        Ratified February 2026 — NIU Predictive Governance Initiative
      </div>
    </div>
  );
};
