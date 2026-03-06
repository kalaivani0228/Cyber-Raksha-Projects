import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MessageSquare, 
  User, 
  Calendar as CalendarIcon, 
  Clock, 
  Star, 
  ShieldCheck, 
  Video, 
  Phone,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Counseling: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCounselor, setSelectedCounselor] = useState<number | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  const counselors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cyber Trauma Specialist",
      experience: "12 years",
      rating: 4.9,
      image: "https://picsum.photos/seed/sarah/200/200"
    },
    {
      id: 2,
      name: "Ananya Sharma",
      specialty: "Legal Advisor (Cyber Law)",
      experience: "8 years",
      rating: 4.8,
      image: "https://picsum.photos/seed/ananya/200/200"
    },
    {
      id: 3,
      name: "Dr. Michael Chen",
      specialty: "Online Harassment Counselor",
      experience: "15 years",
      rating: 5.0,
      image: "https://picsum.photos/seed/michael/200/200"
    }
  ];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooking(true);
    setTimeout(() => {
      setIsBooking(false);
      setIsBooked(true);
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
      <header className="text-center space-y-4">
        <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mx-auto border border-purple-500/20">
          <MessageSquare className="text-purple-500" size={32} />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{t('nav.counseling')}</h1>
        <p className="text-gray-400 max-w-lg mx-auto">
          Connect with certified cyber safety experts, legal advisors, and trauma counselors in a secure environment.
        </p>
      </header>

      {!isBooked ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <User className="text-neon-blue" size={20} />
              Available Specialists
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {counselors.map((c) => (
                <motion.button
                  key={c.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedCounselor(c.id)}
                  className={`cyber-card p-6 text-left transition-all ${
                    selectedCounselor === c.id ? 'border-neon-blue ring-1 ring-neon-blue/50' : 'hover:border-white/20'
                  }`}
                >
                  <div className="flex gap-4 mb-4">
                    <img 
                      src={c.image} 
                      alt={c.name} 
                      className="w-16 h-16 rounded-xl object-cover border border-white/10"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h3 className="font-bold text-lg">{c.name}</h3>
                      <p className="text-xs text-neon-blue font-bold uppercase tracking-widest">{c.specialty}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-xs text-gray-500">
                      <p className="font-bold text-gray-300">{c.experience}</p>
                      <p>Experience</p>
                    </div>
                    <div className="text-xs text-gray-500">
                      <div className="flex items-center gap-1 font-bold text-amber-400">
                        <Star size={12} fill="currentColor" />
                        {c.rating}
                      </div>
                      <p>Rating</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="p-2 bg-white/5 rounded-lg text-gray-400">
                      <Video size={16} />
                    </div>
                    <div className="p-2 bg-white/5 rounded-lg text-gray-400">
                      <Phone size={16} />
                    </div>
                    <div className="p-2 bg-white/5 rounded-lg text-gray-400">
                      <MessageSquare size={16} />
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <CalendarIcon className="text-neon-blue" size={20} />
              Book Appointment
            </h2>
            <div className="cyber-card p-6">
              {!selectedCounselor ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                    <User className="text-gray-500" size={24} />
                  </div>
                  <p className="text-sm text-gray-500">Select a counselor to view availability</p>
                </div>
              ) : (
                <form onSubmit={handleBook} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Full Name</label>
                    <input type="text" className="w-full cyber-input" required placeholder="Your Name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Date</label>
                    <input type="date" className="w-full cyber-input" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Time Slot</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['10:00 AM', '02:00 PM', '04:00 PM', '06:00 PM'].map(time => (
                        <button 
                          key={time}
                          type="button"
                          className="p-2 bg-black/20 border border-white/5 rounded-lg text-xs hover:border-neon-blue transition-colors"
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Reason for Visit</label>
                    <textarea className="w-full cyber-input resize-none" rows={3} placeholder="Briefly describe your concern..." />
                  </div>
                  <button 
                    type="submit"
                    disabled={isBooking}
                    className="w-full cyber-button-primary py-3 flex items-center justify-center gap-2"
                  >
                    {isBooking ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        Booking...
                      </>
                    ) : (
                      <>
                        <Clock size={18} />
                        Confirm Booking
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-gray-500 text-center flex items-center justify-center gap-1">
                    <ShieldCheck size={10} /> End-to-end encrypted session
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg mx-auto cyber-card p-10 text-center space-y-6 border-emerald-500/20 bg-emerald-500/5"
        >
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="text-emerald-500" size={40} />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Appointment Confirmed</h2>
            <p className="text-gray-400">Your session with {counselors.find(c => c.id === selectedCounselor)?.name} has been scheduled. A secure link has been sent to your email.</p>
          </div>
          <div className="p-4 bg-black/40 rounded-xl border border-white/5 text-left space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Date</span>
              <span className="font-bold">March 10, 2026</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Time</span>
              <span className="font-bold">04:00 PM</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Platform</span>
              <span className="font-bold">CyberShield Secure Video</span>
            </div>
          </div>
          <button 
            onClick={() => setIsBooked(false)}
            className="w-full cyber-button bg-white/10 text-white hover:bg-white/20"
          >
            Back to Counseling
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default Counseling;
