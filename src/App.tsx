import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Search, 
  UserCheck, 
  AlertTriangle, 
  Phone, 
  MessageSquare, 
  Settings as SettingsIcon,
  Menu,
  X,
  Home as HomeIcon,
  ChevronRight,
  Globe,
  Mic,
  Zap
} from 'lucide-react';
import { useLanguage, LanguageProvider } from './context/LanguageContext';
import Home from './pages/Home';
import LinkScanner from './pages/LinkScanner';
import ProfileChecker from './pages/ProfileChecker';
import CrimeReport from './pages/CrimeReport';
import PanicButton from './pages/PanicButton';
import Counseling from './pages/Counseling';
import Settings from './pages/Settings';

const AppContent: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);

  // Shake detection
  useEffect(() => {
    let lastX: number | null = null;
    let lastY: number | null = null;
    let lastZ: number | null = null;
    let threshold = 15;
    let shakeCount = 0;
    let lastShakeTime = Date.now();

    const handleMotion = (event: DeviceMotionEvent) => {
      const { x, y, z } = event.accelerationIncludingGravity || {};
      if (x === null || y === null || z === null || x === undefined || y === undefined || z === undefined) return;

      if (lastX !== null && lastY !== null && lastZ !== null) {
        let deltaX = Math.abs(lastX - x);
        let deltaY = Math.abs(lastY - y);
        let deltaZ = Math.abs(lastZ - z);

        if ((deltaX > threshold && deltaY > threshold) || (deltaX > threshold && deltaZ > threshold) || (deltaY > threshold && deltaZ > threshold)) {
          const now = Date.now();
          if (now - lastShakeTime < 1000) {
            shakeCount++;
            if (shakeCount >= 3) {
              setActiveTab('panic');
              shakeCount = 0;
            }
          } else {
            shakeCount = 1;
          }
          lastShakeTime = now;
        }
      }

      lastX = x;
      lastY = y;
      lastZ = z;
    };

    window.addEventListener('devicemotion', handleMotion);
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, []);

  const navItems = [
    { id: 'home', icon: HomeIcon, label: t('nav.home') },
    { id: 'scanner', icon: Search, label: t('nav.linkScanner') },
    { id: 'profile', icon: UserCheck, label: t('nav.profileChecker') },
    { id: 'report', icon: AlertTriangle, label: t('nav.crimeReport') },
    { id: 'panic', icon: Zap, label: t('nav.panicButton'), color: 'text-neon-red' },
    { id: 'counseling', icon: MessageSquare, label: t('nav.counseling') },
    { id: 'settings', icon: SettingsIcon, label: t('nav.settings') },
  ];

  const renderPage = () => {
    switch (activeTab) {
      case 'home': return <Home onNavigate={setActiveTab} />;
      case 'scanner': return <LinkScanner />;
      case 'profile': return <ProfileChecker />;
      case 'report': return <CrimeReport />;
      case 'panic': return <PanicButton />;
      case 'counseling': return <Counseling />;
      case 'settings': return <Settings />;
      default: return <Home onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen bg-cyber-black overflow-hidden font-sans">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-cyber-gray border-r border-white/5">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-neon-blue rounded-lg flex items-center justify-center glow-blue">
            <Shield className="text-black" size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-glow-blue">CyberShield</h1>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-neon-blue/10 text-neon-blue border border-neon-blue/20' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              } ${item.color || ''}`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
              {activeTab === item.id && <ChevronRight size={16} className="ml-auto" />}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-2 px-4 py-3 text-xs text-gray-500 uppercase tracking-widest font-bold">
            <Globe size={14} />
            {language}
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-cyber-gray/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-2">
          <Shield className="text-neon-blue" size={24} />
          <span className="font-bold text-lg tracking-tight">CyberShield</span>
        </div>
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-gray-400">
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] md:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-cyber-gray z-[70] md:hidden flex flex-col shadow-2xl"
            >
              <div className="p-6 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Shield className="text-neon-blue" size={24} />
                  <span className="font-bold text-lg">CyberShield</span>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-gray-400">
                  <X size={24} />
                </button>
              </div>
              <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-4 rounded-xl transition-all ${
                      activeTab === item.id 
                        ? 'bg-neon-blue/10 text-neon-blue border border-neon-blue/20' 
                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    } ${item.color || ''}`}
                  >
                    <item.icon size={20} />
                    <span className="font-medium text-lg">{item.label}</span>
                  </button>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 pt-16 md:pt-0 overflow-y-auto relative">
        <div className="flex-1 p-6 md:p-10 max-w-6xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Voice Command Button */}
        <button 
          onClick={() => setIsVoiceActive(!isVoiceActive)}
          className={`fixed bottom-8 right-8 w-14 h-14 rounded-full flex items-center justify-center transition-all z-40 ${
            isVoiceActive ? 'bg-neon-red animate-pulse glow-red' : 'bg-neon-blue glow-blue'
          }`}
        >
          {isVoiceActive ? <Mic className="text-white" /> : <Mic className="text-black" />}
        </button>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
