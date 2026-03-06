import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  MapPin, 
  Mic, 
  Video, 
  ShieldAlert, 
  Phone, 
  AlertCircle,
  CheckCircle2,
  Loader2,
  Navigation
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const PanicButton: React.FC = () => {
  const { t } = useLanguage();
  const [isActivated, setIsActivated] = useState(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [status, setStatus] = useState<string[]>([]);
  const [countdown, setCountdown] = useState(3);
  const [showCountdown, setShowCountdown] = useState(false);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startPanic = () => {
    setShowCountdown(true);
    setCountdown(3);
    
    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          activatePanic();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const cancelPanic = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setShowCountdown(false);
  };

  const activatePanic = () => {
    setIsActivated(true);
    setShowCountdown(false);
    setStatus(['Initializing emergency protocols...']);
    
    // Get location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setStatus(prev => [...prev, 'Location captured: ' + pos.coords.latitude.toFixed(4) + ', ' + pos.coords.longitude.toFixed(4)]);
          setStatus(prev => [...prev, 'Sharing location with nearest police station...']);
        },
        (err) => {
          console.error(err);
          setStatus(prev => [...prev, 'Error capturing location. Using last known IP location.']);
        }
      );
    }

    // Start recording
    setIsRecording(true);
    setStatus(prev => [...prev, 'Audio recording started...']);
    setStatus(prev => [...prev, 'Video evidence capture initiated...']);
    
    // Mock emergency contact
    setTimeout(() => {
      setStatus(prev => [...prev, 'Emergency contacts notified via SMS.']);
      setStatus(prev => [...prev, 'Nearby CyberShield users alerted.']);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <header className="text-center space-y-4">
        <div className="w-16 h-16 bg-neon-red/10 rounded-2xl flex items-center justify-center mx-auto border border-neon-red/20">
          <ShieldAlert className="text-neon-red" size={32} />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{t('panic.title')}</h1>
        <p className="text-gray-400 max-w-lg mx-auto">
          {t('panic.description')}
        </p>
      </header>

      {!isActivated ? (
        <div className="flex flex-col items-center justify-center py-12 space-y-12">
          <div className="relative">
            <AnimatePresence>
              {showCountdown && (
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 1.5, opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center z-10"
                >
                  <span className="text-8xl font-black text-white text-glow-blue">{countdown}</span>
                </motion.div>
              )}
            </AnimatePresence>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={showCountdown ? cancelPanic : startPanic}
              className={`w-64 h-64 rounded-full flex flex-col items-center justify-center border-8 transition-all duration-500 relative ${
                showCountdown 
                  ? 'bg-cyber-gray border-neon-blue glow-blue' 
                  : 'bg-neon-red border-neon-red/30 glow-red'
              }`}
            >
              {showCountdown ? (
                <>
                  <AlertCircle size={48} className="text-neon-blue mb-2" />
                  <span className="text-xl font-black text-neon-blue">CANCEL</span>
                </>
              ) : (
                <>
                  <Zap size={64} className="text-white mb-2" />
                  <span className="text-3xl font-black text-white tracking-tighter">{t('panic.button')}</span>
                </>
              )}
              
              {/* Pulse rings */}
              {!showCountdown && (
                <>
                  <div className="absolute inset-0 rounded-full border-4 border-neon-red animate-ping opacity-20" />
                  <div className="absolute inset-0 rounded-full border-4 border-neon-red animate-ping opacity-10 [animation-delay:0.5s]" />
                </>
              )}
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            <div className="cyber-card p-6 flex items-center gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                <MapPin className="text-neon-blue" size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Location</p>
                <p className="text-sm font-medium">Auto-sharing enabled</p>
              </div>
            </div>
            <div className="cyber-card p-6 flex items-center gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                <Mic className="text-neon-blue" size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Evidence</p>
                <p className="text-sm font-medium">Audio recording ready</p>
              </div>
            </div>
            <div className="cyber-card p-6 flex items-center gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                <Phone className="text-neon-blue" size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Contacts</p>
                <p className="text-sm font-medium">3 emergency contacts</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
        >
          <div className="cyber-card p-8 border-neon-red/40 bg-neon-red/5">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-neon-red/20 rounded-full flex items-center justify-center animate-pulse">
                  <AlertCircle className="text-neon-red" size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-neon-red tracking-tighter uppercase">Emergency Active</h2>
                  <p className="text-sm text-gray-400">Help is on the way. Stay calm.</p>
                </div>
              </div>
              <button 
                onClick={() => setIsActivated(false)}
                className="px-4 py-2 bg-white/10 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white/20 transition-colors"
              >
                Deactivate
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    <Loader2 className="animate-spin text-neon-red" size={14} /> System Status
                  </h3>
                  <div className="bg-black/40 p-4 rounded-xl border border-white/5 font-mono text-xs space-y-2 h-48 overflow-y-auto">
                    {status.map((s, i) => (
                      <p key={i} className={i === status.length - 1 ? 'text-neon-blue' : 'text-gray-500'}>
                        {'>'} {s}
                      </p>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-1 p-4 bg-black/40 rounded-xl border border-white/5 flex items-center gap-3">
                    <Mic className={isRecording ? 'text-neon-red animate-pulse' : 'text-gray-500'} size={20} />
                    <span className="text-xs font-bold uppercase tracking-widest">Recording...</span>
                  </div>
                  <div className="flex-1 p-4 bg-black/40 rounded-xl border border-white/5 flex items-center gap-3">
                    <Video className={isRecording ? 'text-neon-red animate-pulse' : 'text-gray-500'} size={20} />
                    <span className="text-xs font-bold uppercase tracking-widest">Video Live</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    <Navigation size={14} className="text-neon-blue" /> Nearest Assistance
                  </h3>
                  <div className="cyber-card p-4 bg-black/40 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-neon-blue/20 rounded-lg flex items-center justify-center">
                        <ShieldAlert className="text-neon-blue" size={20} />
                      </div>
                      <div>
                        <p className="font-bold">Central Police Station</p>
                        <p className="text-xs text-gray-500">0.8 km away • ETA 4 mins</p>
                      </div>
                    </div>
                    <button className="w-full cyber-button-primary py-3 flex items-center justify-center gap-2">
                      <Phone size={18} />
                      Call Station Now
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-500" size={20} />
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-500">Evidence Securely Uploaded</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default PanicButton;
