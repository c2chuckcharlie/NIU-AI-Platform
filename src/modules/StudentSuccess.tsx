import React, { useState, useMemo } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend
} from 'recharts';
import { ChevronRight, Download } from 'lucide-react';
import { generateMockStudents, DEPARTMENTS } from '../constants';
import { useLanguage } from '../LanguageContext';

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

export const StudentSuccess = () => {
  const [week, setWeek] = useState(3);
  const [selectedRisk, setSelectedRisk] = useState<string | null>(null);
  const [selectedDept, setSelectedDept] = useState<string | null>(null);
  const { t, language } = useLanguage();
  const students = useMemo(() => generateMockStudents(200), []);

  const filteredStudents = useMemo(() => {
    return students.filter(s => {
      const riskMatch = !selectedRisk || s.riskCategory === selectedRisk;
      const deptMatch = !selectedDept || s.department === selectedDept;
      return riskMatch && deptMatch;
    });
  }, [students, selectedRisk, selectedDept]);

  const riskStats = useMemo(() => {
    const low = students.filter(s => s.riskCategory === 'Low').length;
    const med = students.filter(s => s.riskCategory === 'Medium').length;
    const high = students.filter(s => s.riskCategory === 'High').length;
    return [
      { name: t.student_success.low, value: low, category: 'Low' },
      { name: t.student_success.medium, value: med, category: 'Medium' },
      { name: t.student_success.high, value: high, category: 'High' },
    ];
  }, [students, t]);

  const deptRisk = useMemo(() => {
    return DEPARTMENTS.map(dept => {
      const deptStudents = students.filter(s => s.department === dept);
      const highRisk = deptStudents.filter(s => s.riskCategory === 'High').length;
      const shortName = dept.replace('College of ', '');
      const translatedName = (t.recruitment.depts as any)[shortName] || shortName;
      return { name: translatedName, originalName: dept, risk: highRisk };
    });
  }, [students, t]);

  // Executive Simulation Logic
  const retentionImprovement = week === 3 ? 8.5 : week === 6 ? 4.2 : 1.5;
  const revenueSaved = Math.floor(retentionImprovement * 120 * 45000); // Mock calculation

  const [isExporting, setIsExporting] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(language === 'en' ? 'Report exported successfully!' : '報告匯出成功！');
    }, 1500);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">{t.student_success.title}</h2>
          <p className="text-slate-400">{t.student_success.subtitle}</p>
        </div>
        <div className="flex gap-2">
          {(selectedRisk || selectedDept) && (
            <button 
              onClick={() => { setSelectedRisk(null); setSelectedDept(null); }}
              className="px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-xs font-bold text-red-500 hover:bg-red-500/20 transition-colors"
            >
              {language === 'en' ? 'Clear Filters' : '清除篩選'}
            </button>
          )}
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className="px-4 py-2 bg-niu-card border border-niu-border rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-white/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className={`w-4 h-4 ${isExporting ? 'animate-bounce' : ''}`} /> 
            {isExporting ? (language === 'en' ? 'Exporting...' : '匯出中...') : t.student_success.export}
          </button>
        </div>
      </div>

      {/* Executive Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="card-glass p-6">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6">{t.student_success.intervention_timing}</h3>
            <div className="space-y-3">
              {[3, 6, 10].map(w => (
                <button
                  key={w}
                  onClick={() => setWeek(w)}
                  className={`w-full p-4 rounded-xl border text-left transition-all ${
                    week === w 
                      ? 'border-niu-gold bg-niu-gold/10 text-niu-gold' 
                      : 'border-niu-border bg-niu-dark/50 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold">{t.student_success.week} {w}</span>
                    {week === w && <ChevronRight className="w-4 h-4" />}
                  </div>
                  <p className="text-[10px] mt-1 opacity-70">
                    {w === 3 ? t.student_success.max_window : w === 6 ? t.student_success.midterm_corr : t.student_success.late_recovery}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="card-glass p-6 gold-gradient text-niu-dark">
            <h3 className="text-xs font-bold uppercase tracking-wider mb-4 opacity-70">{t.student_success.strategic_impact}</h3>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] uppercase font-bold opacity-60">{t.student_success.retention_growth}</p>
                <p className="text-3xl font-black">+{retentionImprovement}%</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold opacity-60">{t.student_success.revenue_preserved}</p>
                <p className="text-2xl font-black">NT$ {(revenueSaved / 1000000).toFixed(1)}M</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboards */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-glass p-6">
            <h3 className="text-sm font-bold text-white mb-6">
              {t.student_success.risk_dist} ({t.student_success.week} {week})
              {selectedRisk && <span className="ml-2 text-niu-gold">[{selectedRisk}]</span>}
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskStats}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    onClick={(data) => setSelectedRisk(data.category === selectedRisk ? null : data.category)}
                    cursor="pointer"
                  >
                    {riskStats.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index % COLORS.length]} 
                        stroke={selectedRisk === entry.category ? '#fff' : 'none'}
                        strokeWidth={2}
                        opacity={selectedRisk && selectedRisk !== entry.category ? 0.3 : 1}
                      />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#161616', border: '1px solid #262626', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-glass p-6">
            <h3 className="text-sm font-bold text-white mb-6">
              {t.student_success.high_risk_college}
              {selectedDept && <span className="ml-2 text-niu-gold">[{selectedDept.replace('College of ', '')}]</span>}
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={deptRisk} 
                  layout="vertical"
                  onClick={(data) => {
                    if (data && data.activePayload) {
                      const dept = data.activePayload[0].payload.originalName;
                      setSelectedDept(dept === selectedDept ? null : dept);
                    }
                  }}
                >
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 10 }} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: '#161616', border: '1px solid #262626', borderRadius: '8px' }}
                  />
                  <Bar 
                    dataKey="risk" 
                    fill="#D4AF37" 
                    radius={[0, 4, 4, 0]}
                    cursor="pointer"
                  >
                    {deptRisk.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`}
                        fill={selectedDept === entry.originalName ? '#D4AF37' : '#D4AF3780'}
                        opacity={selectedDept && selectedDept !== entry.originalName ? 0.3 : 1}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="md:col-span-2 card-glass p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-bold text-white">
                {t.student_success.priority_ranking} 
                <span className="ml-2 text-slate-500 font-normal">({filteredStudents.length} {t.student_success.students})</span>
              </h3>
              <span className="text-[10px] text-niu-gold font-bold px-2 py-1 bg-niu-gold/10 rounded border border-niu-gold/20">
                {t.student_success.ai_reranked}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] text-slate-500 uppercase tracking-wider border-b border-niu-border">
                    <th className="pb-3 font-bold">{t.student_success.student_id}</th>
                    <th className="pb-3 font-bold">{language === 'en' ? 'Department' : '系所'}</th>
                    <th className="pb-3 font-bold">{t.student_success.risk_score}</th>
                    <th className="pb-3 font-bold">{t.student_success.attendance}</th>
                    <th className="pb-3 font-bold">{t.student_success.lms}</th>
                    <th className="pb-3 font-bold">{t.student_success.status}</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {filteredStudents.sort((a, b) => b.riskScore - a.riskScore).slice(0, 10).map(s => (
                    <tr key={s.id} className="border-b border-niu-border/50 hover:bg-white/5 transition-colors">
                      <td className="py-4 font-mono text-xs">{s.id}</td>
                      <td className="py-4 text-xs text-slate-400">{s.department.replace('College of ', '')}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-niu-border rounded-full overflow-hidden">
                            <div className="h-full bg-red-500" style={{ width: `${s.riskScore}%` }} />
                          </div>
                          <span className="text-xs font-bold text-red-400">{s.riskScore.toFixed(0)}</span>
                        </div>
                      </td>
                      <td className="py-4 text-slate-400">{s.attendance}%</td>
                      <td className="py-4 text-slate-400">{s.lmsEngagement}%</td>
                      <td className="py-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold border ${
                          s.riskCategory === 'High' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                          s.riskCategory === 'Medium' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                          'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                        }`}>
                          {s.riskCategory === 'High' ? t.student_success.critical : s.riskCategory}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
