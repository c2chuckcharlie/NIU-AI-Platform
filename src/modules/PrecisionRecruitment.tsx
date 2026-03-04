import React, { useState, useMemo } from 'react';
import { 
  ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, 
  ResponsiveContainer, Cell, BarChart, Bar
} from 'recharts';
import { Target, Map, TrendingUp, Download, Zap } from 'lucide-react';
import { generateMockRecruitment, REGIONS } from '../constants';
import { useLanguage } from '../LanguageContext';

export const PrecisionRecruitment = () => {
  const [budget, setBudget] = useState(5000000);
  const [regionFocus, setRegionFocus] = useState('All');
  const [isExporting, setIsExporting] = useState(false);
  const { t, language } = useLanguage();
  
  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(language === 'en' ? 'Recruitment report exported successfully!' : '招生報告匯出成功！');
    }, 1500);
  };

  const data = useMemo(() => generateMockRecruitment(150), []);

  const filteredData = useMemo(() => {
    if (regionFocus === 'All') return data;
    return data.filter(d => d.region === regionFocus);
  }, [data, regionFocus]);

  const regionalYield = useMemo(() => {
    return REGIONS.map(r => {
      const regionData = data.filter(d => d.region === r);
      const avgYield = regionData.reduce((acc, curr) => acc + curr.yieldRate, 0) / regionData.length;
      const translatedName = (t.recruitment.regions as any)[r] || r;
      return { name: translatedName, originalName: r, yield: Number(avgYield.toFixed(1)) };
    });
  }, [data, t]);

  // Simulation Logic
  const yieldBoost = (budget / 1000000) * 0.8;
  const baseEnrollment = regionFocus === 'All' ? 1200 : Math.floor(1200 / REGIONS.length);
  const projectedEnrollment = Math.floor(baseEnrollment * (1 + (yieldBoost / 100)));
  const cpa = Math.floor(budget / projectedEnrollment);

  const kpis = useMemo(() => {
    const baseYield = 65 + (yieldBoost / 2);
    const firstChoice = 40 + (yieldBoost / 4);
    const roi = 3.2 + (yieldBoost / 10);

    return [
      { label: t.recruitment.first_choice, value: `${firstChoice.toFixed(1)}%`, icon: Target, trend: '+3.1%' },
      { label: t.recruitment.yield_rate, value: `${baseYield.toFixed(1)}%`, icon: TrendingUp, trend: '+1.5%' },
      { label: t.recruitment.roi, value: `${roi.toFixed(1)}x`, icon: Zap, trend: '+0.2x' },
    ];
  }, [yieldBoost, t]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">{t.recruitment.title}</h2>
          <p className="text-slate-400">{t.recruitment.subtitle}</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className="px-4 py-2 bg-niu-card border border-niu-border rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-white/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className={`w-4 h-4 ${isExporting ? 'animate-bounce' : ''}`} /> 
            {isExporting ? (language === 'en' ? 'Exporting...' : '匯出中...') : t.recruitment.export}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="card-glass p-6 space-y-8">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.recruitment.scholarship_budget}</h3>
              <span className="text-niu-gold font-bold">NT$ {(budget / 1000000).toFixed(1)}M</span>
            </div>
            <input 
              type="range" 
              min="1000000" 
              max="10000000" 
              step="500000"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full h-1.5 bg-niu-border rounded-lg appearance-none cursor-pointer accent-niu-gold"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-2">
              <span>1M</span>
              <span>10M</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">{t.recruitment.regional_priority}</h3>
            <div className="grid grid-cols-2 gap-2">
              {['All', ...REGIONS].map(r => (
                <button
                  key={r}
                  onClick={() => setRegionFocus(r)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${
                    regionFocus === r 
                      ? 'border-niu-gold bg-niu-gold/10 text-niu-gold' 
                      : 'border-niu-border bg-niu-dark text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {r === 'All' ? (t.zh === t.recruitment.title ? '全部' : 'All') : r}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-niu-border space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400">{t.recruitment.projected_boost}</span>
              <span className="text-sm font-bold text-emerald-400">+{yieldBoost.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400">{t.recruitment.cpa}</span>
              <span className="text-sm font-bold text-white">NT$ {cpa.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Dashboards */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-glass p-6">
            <h3 className="text-sm font-bold text-white mb-6 flex items-center gap-2">
              <Map className="w-4 h-4 text-niu-gold" /> {t.recruitment.yield_map}
              {regionFocus !== 'All' && <span className="ml-2 text-niu-gold">[{regionFocus}]</span>}
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={regionalYield}
                  onClick={(data) => {
                    if (data && data.activePayload) {
                      const region = data.activePayload[0].payload.originalName;
                      setRegionFocus(region === regionFocus ? 'All' : region);
                    }
                  }}
                >
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: '#161616', border: '1px solid #262626', borderRadius: '8px' }}
                  />
                  <Bar dataKey="yield" fill="#D4AF37" radius={[4, 4, 0, 0]} cursor="pointer">
                    {regionalYield.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.yield > 50 ? '#10b981' : '#D4AF37'} 
                        opacity={regionFocus !== 'All' && regionFocus !== entry.originalName ? 0.3 : 1}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-glass p-6">
            <h3 className="text-sm font-bold text-white mb-6 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-niu-gold" /> {t.recruitment.enrollment_prob}
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                  <XAxis type="number" dataKey="gpa" name="GPA" unit="" domain={[2.5, 4.0]} tick={{ fontSize: 10 }} />
                  <YAxis type="number" dataKey="enrollmentProbability" name="Prob" unit="%" tick={{ fontSize: 10 }} />
                  <ZAxis type="number" dataKey="firstChoiceLikelihood" range={[50, 400]} />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                  <Scatter name="Students" data={filteredData.slice(0, 50)} fill="#D4AF37" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
            {kpis.map((kpi, i) => (
              <div key={i} className="card-glass p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-niu-gold/10 flex items-center justify-center">
                  <kpi.icon className="w-5 h-5 text-niu-gold" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">{kpi.label}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-white">{kpi.value}</span>
                    <span className="text-[10px] text-emerald-400 font-bold">{kpi.trend}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
