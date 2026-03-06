import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  UserCheck, 
  Instagram, 
  Facebook, 
  MessageCircle, 
  Send, 
  Loader2, 
  ShieldCheck, 
  ShieldAlert, 
  ShieldX,
  Users,
  Calendar,
  Activity,
  AlertCircle
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { analyzeProfile } from '../services/geminiService';
import { ProfileAnalysisResult } from '../types';

const ProfileChecker: React.FC = () => {
  const { t } = useLanguage();
  const [username, setUsername] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<ProfileAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const platforms = [
    { name: 'Instagram', icon: Instagram, color: 'text-pink-500' },
    { name: 'Facebook', icon: Facebook, color: 'text-blue-600' },
    { name: 'WhatsApp', icon: MessageCircle, color: 'text-emerald-500' },
    { name: 'Telegram', icon: Send, color: 'text-sky-500' },
  ];

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) return;

    setIsChecking(true);
    setError(null);
    setResult(null);

    try {
      const analysis = await analyzeProfile(username, platform);
      setResult(analysis);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze profile. Please try again.");
    } finally {
      setIsChecking(false);
    }
  };

  const getResultColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'genuine': return 'text-emerald-400';
      case 'suspicious': return 'text-amber-400';
      case 'fake': return 'text-neon-red';
      default: return 'text-gray-400';
    }
  };

  const getResultBg = (level: string) => {
    switch (level.toLowerCase()) {
      case 'genuine': return 'bg-emerald-400/10 border-emerald-400/20';
      case 'suspicious': return 'bg-amber-400/10 border-amber-400/20';
      case 'fake': return 'bg-neon-red/10 border-neon-red/20';
      default: return 'bg-gray-400/10 border-gray-400/20';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <header className="text-center space-y-4">
        <div className="w-16 h-16 bg-neon-blue/10 rounded-2xl flex items-center justify-center mx-auto border border-neon-blue/20">
          <UserCheck className="text-neon-blue" size={32} />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{t('profileChecker.title')}</h1>
        <p className="text-gray-400 max-w-lg mx-auto">
          Verify the authenticity of social media profiles. Detect bots, scammers, and impersonators.
        </p>
      </header>

      <div className="cyber-card p-8">
        <form onSubmit={handleCheck} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                {t('profileChecker.platformLabel')}
              </label>
              <div className="grid grid-cols-2 gap-3">
                {platforms.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setPlatform(p.name)}
                    className={`flex items-center gap-2 p-3 rounded-xl border transition-all ${
                      platform === p.name 
                        ? 'bg-white/10 border-neon-blue text-white' 
                        : 'bg-black/20 border-white/5 text-gray-500 hover:border-white/20'
                    }`}
                  >
                    <p.icon size={18} className={platform === p.name ? p.color : ''} />
                    <span className="font-medium">{p.name}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                {t('profileChecker.usernamePlaceholder')}
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="@username or profile link"
                className="w-full cyber-input py-3"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isChecking}
            className="w-full cyber-button-primary py-4 flex items-center justify-center gap-2"
          >
            {isChecking ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Analyzing Profile...
              </>
            ) : (
              <>
                <UserCheck size={20} />
                {t('profileChecker.checkBtn')}
              </>
            )}
          </button>
        </form>
      </div>

      {error && (
        <div className="p-4 bg-neon-red/10 border border-neon-red/20 rounded-xl text-neon-red flex items-center gap-3">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className={`cyber-card p-8 border-2 ${getResultBg(result.resultLevel)}`}>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative">
                <div className="w-24 h-24 bg-black/40 rounded-full flex items-center justify-center border-2 border-white/10">
                  <UserCheck size={40} className={getResultColor(result.resultLevel)} />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-cyber-gray p-2 rounded-full border border-white/10">
                  {result.resultLevel === 'genuine' ? <ShieldCheck className="text-emerald-400" /> : <ShieldX className="text-neon-red" />}
                </div>
              </div>
              <div className="flex-1 text-center md:text-left space-y-2">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <h2 className={`text-3xl font-black uppercase tracking-tighter ${getResultColor(result.resultLevel)}`}>
                    {result.resultLevel}
                  </h2>
                  <span className="px-3 py-1 bg-black/40 rounded-full text-xs font-bold tracking-widest border border-white/5">
                    {result.authenticityScore}% AUTHENTIC
                  </span>
                </div>
                <p className="text-gray-300 text-lg">
                  {result.details}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="cyber-card p-6 space-y-2">
              <Calendar className="text-neon-blue mb-2" size={20} />
              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Account Age</p>
              <p className="text-lg font-bold">{result.accountAge}</p>
            </div>
            <div className="cyber-card p-6 space-y-2">
              <Activity className="text-neon-blue mb-2" size={20} />
              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Activity</p>
              <p className="text-lg font-bold">{result.activityFrequency}</p>
            </div>
            <div className="cyber-card p-6 space-y-2">
              <Users className="text-neon-blue mb-2" size={20} />
              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Followers</p>
              <p className="text-lg font-bold">{result.fakeFollowerDetection}</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ProfileChecker;
