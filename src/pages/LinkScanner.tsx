import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  ShieldCheck, 
  ShieldAlert, 
  ShieldX, 
  ExternalLink, 
  Lock, 
  Unlock,
  Calendar,
  AlertCircle,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { analyzeLink } from '../services/geminiService';
import { LinkAnalysisResult } from '../types';

const LinkScanner: React.FC = () => {
  const { t } = useLanguage();
  const [url, setUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<LinkAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    setIsScanning(true);
    setError(null);
    setResult(null);

    try {
      const analysis = await analyzeLink(url);
      setResult(analysis);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze link. Please try again.");
    } finally {
      setIsScanning(false);
    }
  };

  const getRiskColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'safe': return 'text-emerald-400';
      case 'suspicious': return 'text-amber-400';
      case 'dangerous': return 'text-neon-red';
      default: return 'text-gray-400';
    }
  };

  const getRiskBg = (level: string) => {
    switch (level.toLowerCase()) {
      case 'safe': return 'bg-emerald-400/10 border-emerald-400/20';
      case 'suspicious': return 'bg-amber-400/10 border-amber-400/20';
      case 'dangerous': return 'bg-neon-red/10 border-neon-red/20';
      default: return 'bg-gray-400/10 border-gray-400/20';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level.toLowerCase()) {
      case 'safe': return <ShieldCheck className="text-emerald-400" size={48} />;
      case 'suspicious': return <ShieldAlert className="text-amber-400" size={48} />;
      case 'dangerous': return <ShieldX className="text-neon-red" size={48} />;
      default: return <AlertCircle className="text-gray-400" size={48} />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <header className="text-center space-y-4">
        <div className="w-16 h-16 bg-neon-blue/10 rounded-2xl flex items-center justify-center mx-auto border border-neon-blue/20">
          <Search className="text-neon-blue" size={32} />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{t('linkScanner.title')}</h1>
        <p className="text-gray-400 max-w-lg mx-auto">
          Our AI-powered scanner analyzes URLs for phishing indicators, suspicious redirects, and malicious content.
        </p>
      </header>

      <form onSubmit={handleScan} className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={t('linkScanner.placeholder')}
          className="flex-1 cyber-input text-lg py-4"
          required
        />
        <button
          type="submit"
          disabled={isScanning}
          className="cyber-button-primary py-4 px-8 flex items-center justify-center gap-2 min-w-[160px]"
        >
          {isScanning ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Scanning...
            </>
          ) : (
            <>
              <Search size={20} />
              {t('linkScanner.scanBtn')}
            </>
          )}
        </button>
      </form>

      {error && (
        <div className="p-4 bg-neon-red/10 border border-neon-red/20 rounded-xl text-neon-red flex items-center gap-3">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
        >
          {/* Main Result Card */}
          <div className={`cyber-card p-8 border-2 ${getRiskBg(result.riskLevel)}`}>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                {getRiskIcon(result.riskLevel)}
              </div>
              <div className="flex-1 text-center md:text-left space-y-2">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <h2 className={`text-3xl font-black uppercase tracking-tighter ${getRiskColor(result.riskLevel)}`}>
                    {result.riskLevel}
                  </h2>
                  <span className="px-3 py-1 bg-black/40 rounded-full text-xs font-bold tracking-widest border border-white/5">
                    {result.riskPercentage}% RISK
                  </span>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {result.details}
                </p>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="cyber-card p-6 space-y-4">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                <Lock size={14} /> Technical Details
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
                  <span className="text-gray-400">SSL Status</span>
                  {result.sslStatus ? (
                    <span className="text-emerald-400 flex items-center gap-1 font-bold">
                      <Lock size={14} /> Secure
                    </span>
                  ) : (
                    <span className="text-neon-red flex items-center gap-1 font-bold">
                      <Unlock size={14} /> Unsecured
                    </span>
                  )}
                </div>
                <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
                  <span className="text-gray-400">Domain Age</span>
                  <span className="text-white font-mono">{result.domainAge}</span>
                </div>
              </div>
            </div>

            <div className="cyber-card p-6 space-y-4">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                <AlertCircle size={14} /> Risk Indicators
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.indicators.map((indicator, i) => (
                  <span key={i} className="px-3 py-1 bg-neon-red/10 text-neon-red text-xs font-bold rounded-full border border-neon-red/20">
                    {indicator}
                  </span>
                ))}
                {result.indicators.length === 0 && (
                  <span className="text-gray-500 italic">No major risks detected</span>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="flex-1 cyber-button bg-white/5 text-white hover:bg-white/10 flex items-center justify-center gap-2">
              <ExternalLink size={18} />
              Continue to Link (At your own risk)
            </button>
            <button className="flex-1 cyber-button-danger flex items-center justify-center gap-2">
              <ShieldX size={18} />
              Block this domain
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default LinkScanner;
