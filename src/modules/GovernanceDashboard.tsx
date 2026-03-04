import React, { useState, useMemo } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, 
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar,
  LineChart, Line
} from 'recharts';
import { 
  TrendingUp, AlertTriangle, Lightbulb, 
  Activity, Zap, Calculator, Map as MapIcon,
  Shield, Users, GraduationCap, Library, Info,
  Download
} from 'lucide-react';
import { MOCK_GOVERNANCE } from '../constants';
import { useLanguage } from '../LanguageContext';

export const GovernanceDashboard = () => {
  const [retentionSim, setRetentionSim] = useState(2);
  const [selectedDept, setSelectedDept] = useState<string | null>(null);
  const [roiInputs, setRoiInputs] = useState({ retention: 2, cpa: 5, time: 10 });
  const [isExporting, setIsExporting] = useState(false);
  const { t, language } = useLanguage();

  const enrollmentData = useMemo(() => {
    const boost = retentionSim * 20;
    return [
      { month: 'Jan', current: 5400, forecast: 5400, proj: 5400 },
      { month: 'Feb', current: 5380, forecast: 5390, proj: 5390 },
      { month: 'Mar', current: 5350, forecast: 5370, proj: 5370 },
      { month: 'Apr', current: 5320, forecast: 5340, proj: 5340 },
      { month: 'May', current: null, forecast: 5310, proj: 5310 + boost },
      { month: 'Jun', current: null, forecast: 5280, proj: 5280 + boost },
      { month: 'Jul', current: null, forecast: 5250, proj: 5250 + boost },
    ];
  }, [retentionSim]);
  
  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(language === 'en' ? 'Executive Governance Report exported!' : '執行治理報告已匯出！');
    }, 2000);
  };

  const handleMapAction = (type: string) => {
    const msg = language === 'en' 
      ? `Viewing ${type} details...` 
      : `正在查看${type === 'Data Origin' ? '數據來源' : '決策權限'}詳情...`;
    alert(msg);
  };
  
  const revenueImpact = retentionSim * 120 * 45000;

  const radarData = Object.entries(MOCK_GOVERNANCE.deptPerformance).map(([name, value]) => ({
    subject: (t.recruitment.depts as any)[name] || name,
    originalName: name,
    A: value,
    fullMark: 100,
  }));

  const anomalies = useMemo(() => {
    const list = [
      { 
        id: 1, 
        type: 'faculty', 
        dept: 'Engineering', 
        title: t.governance.faculty_spike, 
        desc: language === 'en' ? 'EECS workload exceeded threshold by 12%' : '電機資訊學院工作量超過閾值 12%',
        severity: 'high'
      },
      { 
        id: 2, 
        type: 'budget', 
        dept: 'Bioresources', 
        title: t.governance.budget_shift, 
        desc: language === 'en' ? 'Bioresources under-utilization detected (8% below forecast)' : '檢測到生物資源學院預算利用不足（低於預測 8%）',
        severity: 'medium'
      }
    ];
    if (!selectedDept) return list;
    return list.filter(a => a.dept === selectedDept);
  }, [selectedDept, t, language]);

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">{t.governance.title}</h2>
          <p className="text-slate-400">{t.governance.subtitle}</p>
        </div>
        <div className="flex items-center gap-4">
          {selectedDept && (
            <button 
              onClick={() => setSelectedDept(null)}
              className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-full text-[10px] font-bold text-red-500 hover:bg-red-500/20 transition-colors"
            >
              {language === 'en' ? 'Clear Focus' : '清除焦點'}
            </button>
          )}
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className="px-4 py-2 bg-niu-card border border-niu-border rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-white/5 transition-colors disabled:opacity-50"
          >
            <Download className={`w-4 h-4 ${isExporting ? 'animate-bounce' : ''}`} />
            {isExporting ? (language === 'en' ? 'Exporting...' : '匯出中...') : t.student_success.export}
          </button>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <Activity className="w-3 h-3 text-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">{t.governance.system_healthy}</span>
          </div>
        </div>
      </div>

      {/* Top Section: AI Insights & Simulation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card-glass p-6 border-l-4 border-l-niu-gold">
          <h3 className="text-xs font-bold text-niu-gold uppercase tracking-wider mb-4 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" /> {t.governance.insight_summary}
          </h3>
          <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
            <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-lg">
              <p className="text-[10px] font-bold text-red-400 uppercase mb-1">Strategic Risk Alert</p>
              <p className="text-xs">
                {language === 'en' 
                  ? 'Enrollment trend suggests a 2.4% decline if current patterns continue.' 
                  : '招生趨勢顯示，如果目前的模式持續下去，將會出現 2.4% 的下降。'}
              </p>
            </div>
            <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-lg">
              <p className="text-[10px] font-bold text-emerald-400 uppercase mb-1">Budget Optimization</p>
              <p className="text-xs">
                {language === 'en'
                  ? 'Reallocate NT$2M to Northern region targeting to offset 1.5% of projected decline.'
                  : '重新分配 200 萬新台幣至北部地區目標，以抵消預計下降的 1.5%。'}
              </p>
            </div>
            <p className="text-xs italic text-slate-500">
              {t.governance.recommendation}: {language === 'en' ? 'Deploy Early Warning System to College of Engineering by Week 2.' : '在第 2 週前將早期預警系統部署至工學院。'}
            </p>
          </div>
        </div>

        <div className="card-glass p-6">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6 flex items-center gap-2">
            <Zap className="w-3 h-3 text-niu-gold" /> {t.governance.what_if}
          </h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-slate-300">{t.governance.increase_retention}</span>
                <span className="text-niu-gold font-bold">{retentionSim}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="5" 
                step="0.5"
                value={retentionSim}
                onChange={(e) => setRetentionSim(Number(e.target.value))}
                className="w-full h-1.5 bg-niu-border rounded-lg appearance-none cursor-pointer accent-niu-gold"
              />
            </div>
            
            <div className="p-4 rounded-xl bg-niu-dark/50 border border-niu-border">
              <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">{t.governance.revenue_impact}</p>
              <p className="text-2xl font-bold text-emerald-400">+NT$ {(revenueImpact / 1000000).toFixed(2)}M</p>
              <p className="text-[10px] text-slate-500 mt-2">{t.governance.moe_alignment}</p>
            </div>
          </div>
        </div>

        <div className="card-glass p-6">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6 flex items-center gap-2">
            <Calculator className="w-3 h-3 text-niu-gold" /> {t.roi.calculator}
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">{t.roi.tuition_preserved}</p>
                <p className="text-lg font-bold text-white">NT$ 12.4M</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">{t.roi.staff_hours}</p>
                <p className="text-lg font-bold text-white">2,400 hrs</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">{t.roi.scholarship_efficiency}</p>
                <p className="text-lg font-bold text-emerald-400">+18%</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">{t.roi.moe_kpi}</p>
                <p className="text-lg font-bold text-emerald-400">+4.2 pts</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section: Charts & Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card-glass p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold text-white">{t.governance.trend_forecast} (3-Year Projection)</h3>
            <div className="flex gap-4 text-[10px] font-bold uppercase">
              <span className="flex items-center gap-1 text-white"><div className="w-2 h-2 bg-white rounded-full" /> Actual</span>
              <span className="flex items-center gap-1 text-niu-gold"><div className="w-2 h-2 bg-niu-gold rounded-full" /> AI Forecast</span>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={enrollmentData}>
                <defs>
                  <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                <YAxis domain={[5200, 5500]} hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#161616', border: '1px solid #262626', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="proj" stroke="#D4AF37" strokeDasharray="5 5" fillOpacity={1} fill="url(#colorForecast)" />
                <Area type="monotone" dataKey="current" stroke="#ffffff" strokeWidth={3} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-glass p-6">
          <h3 className="text-sm font-bold text-white mb-6 flex items-center gap-2">
            <MapIcon className="w-4 h-4 text-niu-gold" /> {t.governance_map.title}
          </h3>
          <div className="relative h-72 flex items-center justify-center">
            {/* Simple Node-Link Visualization */}
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-4 p-4">
              <div className="col-start-2 row-start-2 w-16 h-16 rounded-full bg-niu-gold/20 border-2 border-niu-gold flex items-center justify-center z-10">
                <Shield className="w-6 h-6 text-niu-gold" />
              </div>
              <div className="col-start-2 row-start-1 flex flex-col items-center">
                <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-1">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <span className="text-[8px] text-slate-400 uppercase font-bold">{t.governance_map.provost}</span>
              </div>
              <div className="col-start-1 row-start-2 flex flex-col items-center">
                <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-1">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-[8px] text-slate-400 uppercase font-bold">{t.governance_map.its}</span>
              </div>
              <div className="col-start-3 row-start-2 flex flex-col items-center">
                <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-1">
                  <Library className="w-5 h-5 text-white" />
                </div>
                <span className="text-[8px] text-slate-400 uppercase font-bold">{t.governance_map.libraries}</span>
              </div>
              <div className="col-start-2 row-start-3 flex flex-col items-center">
                <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-1">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <span className="text-[8px] text-slate-400 uppercase font-bold">{t.governance_map.student_affairs}</span>
              </div>
            </div>
            {/* SVG Connections */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
              <line x1="50%" y1="50%" x2="50%" y2="20%" stroke="white" strokeWidth="1" />
              <line x1="50%" y1="50%" x2="20%" y2="50%" stroke="white" strokeWidth="1" />
              <line x1="50%" y1="50%" x2="80%" y2="50%" stroke="white" strokeWidth="1" />
              <line x1="50%" y1="50%" x2="50%" y2="80%" stroke="white" strokeWidth="1" />
            </svg>
          </div>
          <div className="mt-4 space-y-2">
            <button 
              onClick={() => handleMapAction('Data Origin')}
              className="w-full py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold text-slate-400 hover:text-white transition-colors"
            >
              {t.governance_map.data_origin}
            </button>
            <button 
              onClick={() => handleMapAction('Decision Authority')}
              className="w-full py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold text-slate-400 hover:text-white transition-colors"
            >
              {t.governance_map.decision_authority}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section: Anomalies */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-glass p-6">
          <h3 className="text-sm font-bold text-white mb-6">
            {t.governance.dept_performance}
            {selectedDept && <span className="ml-2 text-niu-gold">[{selectedDept}]</span>}
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart 
                cx="50%" 
                cy="50%" 
                outerRadius="80%" 
                data={radarData}
                onClick={(data) => {
                  if (data && data.activePayload) {
                    const dept = data.activePayload[0].payload.originalName;
                    setSelectedDept(dept === selectedDept ? null : dept);
                  }
                }}
              >
                <PolarGrid stroke="#262626" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Radar 
                  name="Performance" 
                  dataKey="A" 
                  stroke="#D4AF37" 
                  fill="#D4AF37" 
                  fillOpacity={0.6} 
                  cursor="pointer"
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-glass p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold text-white">{t.governance.anomaly_detection}</h3>
            <span className="text-[10px] font-bold text-red-400 uppercase flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> {anomalies.length} {t.governance.anomalies_found}
            </span>
          </div>
          <div className="space-y-3">
            {anomalies.map(anomaly => (
              <div key={anomaly.id} className={`flex items-center justify-between p-4 rounded-xl border ${
                anomaly.severity === 'high' ? 'bg-red-500/5 border-red-500/10' : 'bg-niu-gold/5 border-niu-gold/10'
              }`}>
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    anomaly.severity === 'high' ? 'bg-red-500/20' : 'bg-niu-gold/20'
                  }`}>
                    {anomaly.type === 'faculty' ? <TrendingUp className={`w-4 h-4 ${anomaly.severity === 'high' ? 'text-red-500' : 'text-niu-gold'}`} /> : <Zap className="w-4 h-4 text-niu-gold" />}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{anomaly.title}</p>
                    <p className="text-[10px] text-slate-500">{anomaly.desc}</p>
                  </div>
                </div>
                <button className="text-[10px] font-bold text-niu-gold hover:underline">{t.governance.investigate}</button>
              </div>
            ))}
            {anomalies.length === 0 && (
              <div className="text-center py-8 text-slate-500 text-xs italic">
                {language === 'en' ? 'No anomalies detected for selected focus.' : '所選焦點未檢測到異常。'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
