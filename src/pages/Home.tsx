import React from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  UserCheck, 
  AlertTriangle, 
  MessageSquare, 
  ShieldAlert, 
  CheckCircle2, 
  Info,
  ArrowRight,
  Phone,
  Zap
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HomeProps {
  onNavigate: (tab: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const actions = [
    { id: 'scanner', icon: Search, label: t('home.quickActions'), title: t('nav.linkScanner'), desc: "Scan suspicious URLs", color: "bg-neon-blue" },
    { id: 'report', icon: AlertTriangle, label: t('home.quickActions'), title: t('nav.crimeReport'), desc: "Report cyber threats", color: "bg-amber-500" },
    { id: 'panic', icon: ShieldAlert, label: t('home.quickActions'), title: t('nav.panicButton'), desc: "Emergency assistance", color: "bg-neon-red" },
    { id: 'counseling', icon: MessageSquare, label: t('home.quickActions'), title: t('nav.counseling'), desc: "Talk to experts", color: "bg-purple-500" },
  ];

  const tips = t('home.tips') || [];

  return (
    <div className="space-y-12 pb-20">
      {/* Hero Section */}
      <section className="relative py-12 px-8 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-transparent z-0" />
        <div className="relative z-10 max-w-2xl">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-tight"
          >
            {t('home.title')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 mb-8 leading-relaxed"
          >
            {t('home.description')}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            <button 
              onClick={() => onNavigate('scanner')}
              className="cyber-button-primary flex items-center gap-2 group"
            >
              Start Scanning <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => onNavigate('panic')}
              className="cyber-button bg-white/10 text-white hover:bg-white/20"
            >
              Emergency Help
            </button>
          </motion.div>
        </div>
        
        {/* Abstract Security Visual */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block opacity-20 pointer-events-none">
          <ShieldAlert size={400} className="text-neon-blue" />
        </div>
      </section>

      {/* Quick Actions Grid */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Zap className="text-neon-blue" size={24} />
          {t('home.quickActions')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {actions.map((action, index) => (
            <motion.button
              key={action.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onNavigate(action.id)}
              className="cyber-card p-6 text-left group hover:border-neon-blue/50 transition-all hover:-translate-y-1"
            >
              <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <action.icon className="text-black" size={24} />
              </div>
              <h3 className="text-lg font-bold mb-1">{action.title}</h3>
              <p className="text-sm text-gray-500">{action.desc}</p>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Awareness Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 cyber-card p-8 bg-gradient-to-br from-cyber-gray to-black">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Info className="text-neon-blue" size={24} />
            {t('home.awareness')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tips.map((tip: string, i: number) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="mt-1 bg-neon-blue/20 p-1 rounded-full">
                  <CheckCircle2 className="text-neon-blue" size={16} />
                </div>
                <p className="text-gray-300 font-medium">{tip}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="cyber-card p-8 border-neon-red/20 bg-neon-red/5">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-neon-red">
            <Phone size={20} />
            Emergency Contacts
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-black/40 rounded-xl border border-white/5">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Women Helpline</p>
              <p className="text-2xl font-mono text-neon-red">1091</p>
            </div>
            <div className="p-4 bg-black/40 rounded-xl border border-white/5">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Cyber Crime</p>
              <p className="text-2xl font-mono text-neon-red">1930</p>
            </div>
            <div className="p-4 bg-black/40 rounded-xl border border-white/5">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">National Emergency</p>
              <p className="text-2xl font-mono text-neon-red">112</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
