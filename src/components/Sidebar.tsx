import React from 'react';
import { Shield, Layers } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export const Sidebar = () => {
  const { t } = useLanguage();

  return (
    <div className="w-72 h-screen bg-niu-dark border-r border-niu-border flex flex-col p-6 fixed left-0 top-0 z-50">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 gold-gradient rounded-lg flex items-center justify-center shadow-lg shadow-niu-gold/20">
            <Shield className="text-niu-dark w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold gold-text-gradient">{t.platform_name}</h1>
        </div>
        <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">{t.platform_subtitle}</p>
      </div>

      <div className="flex-1 space-y-8">
        <div>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Layers className="w-3 h-3" /> {t.strategic_maturity}
          </h3>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-niu-card border border-niu-border relative overflow-hidden">
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-medium text-slate-300">{t.current_level}</span>
                <span className="text-2xl font-bold text-niu-gold">2</span>
              </div>
              <div className="h-1.5 w-full bg-niu-border rounded-full overflow-hidden">
                <div className="h-full gold-gradient w-1/2 rounded-full" />
              </div>
              <p className="text-[10px] text-slate-500 mt-2">{t.level_2_desc}</p>
            </div>

            <div className="p-4 rounded-xl border border-niu-gold/30 bg-niu-gold/5 relative overflow-hidden">
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-medium text-niu-gold-light">{t.target_level}</span>
                <span className="text-2xl font-bold text-niu-gold-light">4</span>
              </div>
              <div className="h-1.5 w-full bg-niu-border rounded-full overflow-hidden">
                <div className="h-full bg-niu-gold-light w-full rounded-full opacity-50" />
              </div>
              <p className="text-[10px] text-niu-gold-light/70 mt-2">{t.level_4_desc}</p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">{t.strategic_shifts}</h3>
          {[
            { label: t.data_silos, from: t.active, to: t.eliminated, color: 'emerald' },
            { label: t.cross_unit, from: t.manual, to: t.integrated, color: 'blue' },
            { label: t.kpi_focus, from: t.past, to: t.predictive, color: 'niu-gold' },
          ].map((shift) => (
            <div key={shift.label} className="flex items-center justify-between text-[11px] p-2 rounded-lg hover:bg-white/5 transition-colors">
              <span className="text-slate-400">{shift.label}</span>
              <div className="flex items-center gap-2">
                <span className="opacity-40 line-through">{shift.from}</span>
                <span className="text-niu-gold font-bold">{shift.to}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-6 border-t border-niu-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-niu-border flex items-center justify-center text-[10px] font-bold">
            NIU
          </div>
          <div>
            <p className="text-xs font-bold text-slate-200">{t.executive_demo}</p>
            <p className="text-[10px] text-slate-500">v1.0.4-stable</p>
          </div>
        </div>
      </div>
    </div>
  );
};
