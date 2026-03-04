import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, Target, LayoutDashboard, ChevronLeft, 
  Shield, Info, ExternalLink, Globe, Lock, Eye, Scroll, AlertTriangle,
  Loader2
} from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { ModuleCard } from './components/ModuleCard';
import { StudentSuccess } from './modules/StudentSuccess';
import { PrecisionRecruitment } from './modules/PrecisionRecruitment';
import { GovernanceDashboard } from './modules/GovernanceDashboard';
import { ControlCenter } from './modules/ControlCenter';
import { GovernanceCharter } from './modules/GovernanceCharter';
import { useLanguage } from './LanguageContext';

type Module = 'home' | 'student-success' | 'recruitment' | 'governance' | 'control-center' | 'charter';

export default function App() {
  const [activeModule, setActiveModule] = useState<Module>('home');
  const { language, setLanguage, t } = useLanguage();
  const [privacyMode, setPrivacyMode] = useState<'public' | 'secure'>('secure');
  const [showPrivacyWarning, setShowPrivacyWarning] = useState(false);
  const [isGeneratingBrief, setIsGeneratingBrief] = useState(false);

  const handleGenerateBrief = () => {
    setIsGeneratingBrief(true);
    setTimeout(() => {
      setIsGeneratingBrief(false);
      alert(t.brief_ready);
    }, 2500);
  };

  // Simulation for sensitive data detection
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Simulate detection of sensitive patterns (e.g., student IDs starting with 1 or 2)
      if (privacyMode === 'public' && (e.key === '1' || e.key === '2')) {
        setShowPrivacyWarning(true);
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [privacyMode]);

  const renderModule = () => {
    switch (activeModule) {
      case 'student-success': return <StudentSuccess />;
      case 'recruitment': return <PrecisionRecruitment />;
      case 'governance': return <GovernanceDashboard />;
      case 'control-center': return <ControlCenter />;
      case 'charter': return <GovernanceCharter />;
      default: return (
        <div className="max-w-6xl mx-auto pt-12 pb-24">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-niu-gold/10 border border-niu-gold/20 mb-6"
            >
              <Shield className="w-4 h-4 text-niu-gold" />
              <span className="text-xs font-bold text-niu-gold uppercase tracking-widest">{t.executive_demo}</span>
            </motion.div>
            <h1 className="text-6xl font-black text-white mb-6 tracking-tight">
              {t.operating_system}
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              {t.os_subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <ModuleCard 
              index={0}
              title={t.student_success.title}
              subtitle={t.student_success.desc}
              icon={Brain}
              onClick={() => setActiveModule('student-success')}
            />
            <ModuleCard 
              index={1}
              title={t.recruitment.title}
              subtitle={t.recruitment.desc}
              icon={Target}
              onClick={() => setActiveModule('recruitment')}
            />
            <ModuleCard 
              index={2}
              title={t.governance.title}
              subtitle={t.governance.desc}
              icon={LayoutDashboard}
              onClick={() => setActiveModule('governance')}
            />
            <ModuleCard 
              index={3}
              title={t.control_center.title}
              subtitle={t.control_center.desc}
              icon={Shield}
              onClick={() => setActiveModule('control-center')}
            />
          </div>

          <div className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">{t.niu_advantage}</h2>
              <p className="text-slate-400 leading-relaxed">
                {t.niu_advantage_desc}
              </p>
              <div className="flex gap-4">
                <div className="flex-1 p-4 card-glass">
                  <p className="text-niu-gold font-bold text-2xl">92%</p>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">{t.data_integration}</p>
                </div>
                <div className="flex-1 p-4 card-glass">
                  <p className="text-niu-gold font-bold text-2xl">Level 4</p>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">{t.target_maturity}</p>
                </div>
              </div>
            </div>
            <div className="card-glass p-8 bg-niu-gold/5 border-niu-gold/20">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-niu-gold" /> {t.strategic_positioning}
              </h3>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-niu-gold mt-1.5 shrink-0" />
                  <span>{t.pos_1}</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-niu-gold mt-1.5 shrink-0" />
                  <span>{t.pos_2}</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-niu-gold mt-1.5 shrink-0" />
                  <span>{t.pos_3}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-niu-dark flex">
      <Sidebar />
      
      <main className="flex-1 ml-72 min-h-screen relative">
        {/* Header */}
        <header className="h-20 border-b border-niu-border flex items-center justify-between px-8 sticky top-0 bg-niu-dark/80 backdrop-blur-md z-40">
          <div className="flex items-center gap-4">
            {activeModule !== 'home' && (
              <button 
                onClick={() => setActiveModule('home')}
                className="p-2 hover:bg-white/5 rounded-lg transition-colors text-slate-400 hover:text-white flex items-center gap-2 text-sm font-bold"
              >
                <ChevronLeft className="w-4 h-4" /> {t.back_to_overview}
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-6">
            {/* Privacy Mode Toggle */}
            <div className="flex items-center gap-2 bg-niu-card border border-niu-border rounded-full px-3 py-1">
              <button 
                onClick={() => setPrivacyMode('public')}
                className={`flex items-center gap-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full transition-all ${privacyMode === 'public' ? 'bg-red-500/20 text-red-400' : 'text-slate-500'}`}
              >
                <Eye className="w-3 h-3" /> {t.privacy_layer.public_mode.split(' ')[0]}
              </button>
              <button 
                onClick={() => setPrivacyMode('secure')}
                className={`flex items-center gap-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full transition-all ${privacyMode === 'secure' ? 'bg-emerald-500/20 text-emerald-400' : 'text-slate-500'}`}
              >
                <Lock className="w-3 h-3" /> {t.privacy_layer.secure_mode.split(' ')[1]}
              </button>
            </div>

            <div className="flex items-center gap-2 bg-niu-card border border-niu-border rounded-lg p-1">
              <button 
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-[10px] font-bold rounded transition-all ${language === 'en' ? 'bg-niu-gold text-niu-dark' : 'text-slate-500 hover:text-white'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLanguage('zh')}
                className={`px-3 py-1 text-[10px] font-bold rounded transition-all ${language === 'zh' ? 'bg-niu-gold text-niu-dark' : 'text-slate-500 hover:text-white'}`}
              >
                繁中
              </button>
            </div>
            <div className="h-8 w-px bg-niu-border" />
            <button 
              onClick={() => setActiveModule('charter')}
              className="p-2 text-slate-500 hover:text-niu-gold transition-colors"
              title={t.charter}
            >
              <Scroll className="w-5 h-5" />
            </button>
            <div className="h-8 w-px bg-niu-border" />
            <div className="text-right hidden sm:block">
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{t.current_session}</p>
              <p className="text-xs font-bold text-white">{t.exec_review}</p>
            </div>
            <div className="h-8 w-px bg-niu-border" />
            <button 
              onClick={handleGenerateBrief}
              disabled={isGeneratingBrief}
              className={`px-4 py-2 gold-gradient rounded-lg text-niu-dark text-xs font-bold shadow-lg shadow-niu-gold/20 hover:scale-105 transition-transform flex items-center gap-2 ${isGeneratingBrief ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isGeneratingBrief ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin" />
                  {t.generating}
                </>
              ) : (
                t.generate_brief
              )}
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderModule()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        <footer className="p-8 border-t border-niu-border mt-20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col gap-1">
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">
                {t.copyright}
              </p>
              <div className="flex items-center gap-2 text-[10px] text-slate-600">
                <div className={`w-2 h-2 rounded-full ${privacyMode === 'secure' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                {t.privacy_layer.classification}: {privacyMode === 'secure' ? t.privacy_layer.confidential : t.privacy_layer.public}
              </div>
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-[10px] text-slate-500 hover:text-niu-gold transition-colors font-bold uppercase tracking-widest flex items-center gap-1">
                {t.privacy} <ExternalLink className="w-3 h-3" />
              </a>
              <a href="#" className="text-[10px] text-slate-500 hover:text-niu-gold transition-colors font-bold uppercase tracking-widest flex items-center gap-1">
                {t.framework} <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </footer>
      </main>

      <AnimatePresence>
        {showPrivacyWarning && (
          <PrivacyWarning 
            t={t} 
            onSwitch={() => {
              setPrivacyMode('secure');
              setShowPrivacyWarning(false);
            }} 
            onDismiss={() => setShowPrivacyWarning(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

const PrivacyWarning = ({ onSwitch, onDismiss, t }: { onSwitch: () => void, onDismiss: () => void, t: any }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-niu-dark/90 backdrop-blur-sm"
  >
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      className="max-w-md w-full card-glass p-8 text-center space-y-6 border-red-500/30"
    >
      <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
        <AlertTriangle className="w-8 h-8 text-red-500" />
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-white">⚠️ {t.privacy_layer.risk_monitor}</h3>
        <p className="text-sm text-slate-400">
          {t.privacy_layer.sensitive_detected}
        </p>
      </div>
      <div className="flex flex-col gap-3">
        <button 
          onClick={onSwitch}
          className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2"
        >
          <Lock className="w-4 h-4" /> Switch to Secure AI Mode
        </button>
        <button 
          onClick={onDismiss}
          className="w-full py-3 bg-white/5 text-slate-400 font-bold rounded-xl hover:text-white transition-colors"
        >
          Dismiss Warning
        </button>
      </div>
    </motion.div>
  </motion.div>
);
