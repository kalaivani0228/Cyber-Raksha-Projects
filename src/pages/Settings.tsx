import React from 'react';
import { 
  Globe, 
  Shield, 
  Zap, 
  Eye, 
  Bell, 
  Lock, 
  Smartphone,
  ChevronRight,
  Info
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Settings: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();

  const sections = [
    {
      title: t('settings.language'),
      icon: Globe,
      items: [
        { 
          label: "Current Language", 
          value: language === 'en' ? 'English' : language === 'ta' ? 'Tamil' : 'Hindi',
          action: (
            <div className="flex gap-2">
              {['en', 'ta', 'hi'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang as any)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest border transition-all ${
                    language === lang 
                      ? 'bg-neon-blue text-black border-neon-blue' 
                      : 'bg-black/20 border-white/5 text-gray-500 hover:border-white/20'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          )
        }
      ]
    },
    {
      title: "Security & Privacy",
      icon: Shield,
      items: [
        { label: t('settings.autoScan'), toggle: true, default: true },
        { label: "Biometric Lock", toggle: true, default: false },
        { label: "Incognito Mode", toggle: true, default: false }
      ]
    },
    {
      title: t('settings.accessibility'),
      icon: Eye,
      items: [
        { label: t('settings.shakeDetection'), toggle: true, default: true },
        { label: "Voice Commands", toggle: true, default: true },
        { label: "High Contrast", toggle: true, default: false }
      ]
    },
    {
      title: "Emergency Protocols",
      icon: Zap,
      items: [
        { label: "Auto-Notify Police", toggle: true, default: false },
        { label: "Silent Panic Mode", toggle: true, default: true },
        { label: "Emergency Contacts", value: "3 Contacts", link: true }
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">{t('settings.title')}</h1>
        <p className="text-gray-400">Customize your security experience and accessibility preferences.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          {sections.slice(0, 2).map((section, i) => (
            <div key={i} className="space-y-4">
              <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                <section.icon size={14} />
                {section.title}
              </h2>
              <div className="cyber-card divide-y divide-white/5">
                {section.items.map((item, j) => (
                  <div key={j} className="p-4 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-300">{item.label}</span>
                    {item.toggle ? (
                      <button className={`w-10 h-5 rounded-full relative transition-colors ${item.default ? 'bg-neon-blue' : 'bg-white/10'}`}>
                        <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${item.default ? 'right-1' : 'left-1'}`} />
                      </button>
                    ) : item.action ? (
                      item.action
                    ) : (
                      <div className="flex items-center gap-2 text-gray-500">
                        <span className="text-xs">{item.value}</span>
                        {item.link && <ChevronRight size={14} />}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          {sections.slice(2).map((section, i) => (
            <div key={i} className="space-y-4">
              <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                <section.icon size={14} />
                {section.title}
              </h2>
              <div className="cyber-card divide-y divide-white/5">
                {section.items.map((item, j) => (
                  <div key={j} className="p-4 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-300">{item.label}</span>
                    {item.toggle ? (
                      <button className={`w-10 h-5 rounded-full relative transition-colors ${item.default ? 'bg-neon-blue' : 'bg-white/10'}`}>
                        <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${item.default ? 'right-1' : 'left-1'}`} />
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 text-gray-500">
                        <span className="text-xs">{item.value}</span>
                        {item.link && <ChevronRight size={14} />}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="cyber-card p-6 bg-neon-blue/5 border-neon-blue/20">
            <div className="flex gap-4">
              <div className="mt-1">
                <Info className="text-neon-blue" size={20} />
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-sm">System Information</h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  CyberShield v1.0.4 Prototype. All AI analysis is performed locally and on secure cloud instances. Your data is encrypted at rest.
                </p>
                <div className="flex gap-4 pt-2">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Privacy Policy</span>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Terms of Service</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
