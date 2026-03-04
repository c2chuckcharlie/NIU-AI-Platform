import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface ModuleCardProps {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  onClick: () => void;
  index: number;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ title, subtitle, icon: Icon, onClick, index }) => {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      onClick={onClick}
      className="group relative p-8 card-glass cursor-pointer overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-niu-gold/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-niu-gold/10 transition-colors" />
      
      <div className="w-14 h-14 gold-gradient rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-niu-gold/20 group-hover:scale-110 transition-transform">
        <Icon className="text-niu-dark w-7 h-7" />
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-niu-gold transition-colors">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{subtitle}</p>
      
      <div className="mt-8 flex items-center gap-2 text-niu-gold text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
        {t.enter_module} <span>→</span>
      </div>
    </motion.div>
  );
};
