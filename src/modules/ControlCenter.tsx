import React, { useState } from 'react';
import { 
  Shield, CheckCircle2, Circle, BarChart3, 
  AlertCircle, FileText, Zap, Users, Lock
} from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export const ControlCenter = () => {
  const { t, language } = useLanguage();
  const [policyTier, setPolicyTier] = useState('mixed');
  const [checklist, setChecklist] = useState([true, true, true, false, false]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [statement, setStatement] = useState('');

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      const mockStatement = language === 'en' 
        ? `This work was developed with the assistance of NIU Secure AI. All AI-generated content has been reviewed for accuracy and institutional compliance. (Policy Tier: ${policyTier.toUpperCase()})`
        : `本作品是在 NIU 安全 AI 的協助下開發的。所有 AI 生成的內容均已通過準確性和機構合規性審查。（政策層級：${policyTier.toUpperCase()}）`;
      setStatement(mockStatement);
    }, 1200);
  };

  const toggleCheck = (index: number) => {
    const newChecklist = [...checklist];
    newChecklist[index] = !newChecklist[index];
    setChecklist(newChecklist);
  };

  const progress = (checklist.filter(Boolean).length / checklist.length) * 100;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">{t.control_center.title}</h2>
          <p className="text-slate-400">{t.control_center.subtitle}</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-niu-gold/10 border border-niu-gold/20 rounded-full">
          <Shield className="w-3 h-3 text-niu-gold" />
          <span className="text-[10px] font-bold text-niu-gold uppercase tracking-widest">Active Oversight</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* A. Maturity Tracker */}
        <div className="card-glass p-6 space-y-6">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-niu-gold" /> {t.control_center.maturity_tracker}
          </h3>
          
          <div className="space-y-4">
            <div className="flex justify-between text-xs text-slate-400">
              <span>{t.current_level}: Level 2</span>
              <span>{t.target_level}: Level 4</span>
            </div>
            <div className="h-4 bg-niu-border rounded-full overflow-hidden">
              <div 
                className="h-full bg-niu-gold transition-all duration-1000" 
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.control_center.maturity_checklist}</p>
            {t.control_center.checklist_items.map((item: string, i: number) => (
              <button 
                key={i}
                onClick={() => toggleCheck(i)}
                className="w-full flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:border-niu-gold/30 transition-colors text-left"
              >
                {checklist[i] ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-600" />
                )}
                <span className={`text-xs ${checklist[i] ? 'text-white' : 'text-slate-500'}`}>{item}</span>
              </button>
            ))}
          </div>
        </div>

        {/* B. Policy Tier Framework */}
        <div className="card-glass p-6 space-y-6">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Shield className="w-4 h-4 text-niu-gold" /> {t.control_center.policy_tier}
          </h3>

          <div className="grid grid-cols-1 gap-3">
            {[
              { id: 'permissive', label: t.control_center.permissive, color: 'emerald' },
              { id: 'mixed', label: t.control_center.mixed, color: 'niu-gold' },
              { id: 'restrictive', label: t.control_center.restrictive, color: 'red' },
            ].map((tier) => (
              <button
                key={tier.id}
                onClick={() => setPolicyTier(tier.id)}
                className={`p-4 rounded-xl border transition-all text-left flex items-center justify-between ${
                  policyTier === tier.id 
                    ? `border-${tier.color === 'niu-gold' ? 'niu-gold' : tier.color + '-500'} bg-${tier.color === 'niu-gold' ? 'niu-gold' : tier.color + '-500'}/10` 
                    : 'border-niu-border bg-niu-dark hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full bg-${tier.color === 'niu-gold' ? 'niu-gold' : tier.color + '-500'}`} />
                  <span className={`text-xs font-bold ${policyTier === tier.id ? 'text-white' : 'text-slate-400'}`}>
                    {tier.label}
                  </span>
                </div>
                {policyTier === tier.id && <CheckCircle2 className="w-4 h-4 text-white" />}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-niu-border">
            <div className="text-center">
              <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">{t.control_center.compliance_complexity}</p>
              <p className={`text-lg font-bold ${policyTier === 'restrictive' ? 'text-red-400' : 'text-emerald-400'}`}>
                {policyTier === 'restrictive' ? 'High' : policyTier === 'mixed' ? 'Med' : 'Low'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">{t.control_center.innovation_score}</p>
              <p className={`text-lg font-bold ${policyTier === 'permissive' ? 'text-emerald-400' : 'text-niu-gold'}`}>
                {policyTier === 'permissive' ? '92' : policyTier === 'mixed' ? '74' : '32'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">{t.control_center.integrity_risk}</p>
              <p className={`text-lg font-bold ${policyTier === 'permissive' ? 'text-red-400' : 'text-emerald-400'}`}>
                {policyTier === 'permissive' ? 'High' : policyTier === 'mixed' ? 'Med' : 'Low'}
              </p>
            </div>
          </div>
        </div>

        {/* C. Transparency & Disclosure */}
        <div className="lg:col-span-2 card-glass p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-niu-gold" /> {t.control_center.transparency}
            </h3>
            <span className="text-[10px] font-bold text-emerald-500 border border-emerald-500/20 px-2 py-1 rounded bg-emerald-500/5">
              Rule Engine: Active
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <h4 className="text-xs font-bold text-white mb-2">Student Obligations</h4>
                <ul className="space-y-2 text-[11px] text-slate-400">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Disclose AI usage</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Provide citation (APA/MLA)</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Accept hallucination risk</li>
                </ul>
              </div>
            </div>

            <div className="md:col-span-2 space-y-4">
              <div className="p-4 rounded-xl bg-niu-dark border border-niu-border">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-xs font-bold text-white">{t.control_center.disclosure_generator}</h4>
                  <button 
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="px-3 py-1 bg-niu-gold text-niu-dark text-[10px] font-bold rounded-lg hover:bg-white transition-colors disabled:opacity-50"
                  >
                    {isGenerating ? (language === 'en' ? 'Generating...' : '生成中...') : t.control_center.generate_statement}
                  </button>
                </div>
                <textarea 
                  className="w-full h-24 bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-slate-300 focus:outline-none focus:border-niu-gold/50"
                  placeholder={t.control_center.statement_placeholder}
                  value={statement}
                  onChange={(e) => setStatement(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
