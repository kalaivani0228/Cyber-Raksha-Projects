import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  AlertTriangle, 
  Upload, 
  FileText, 
  Download, 
  Copy, 
  CheckCircle2, 
  ShieldAlert,
  Loader2,
  X
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CrimeReport: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    link: '',
    description: '',
    category: 'Cyber Harassment'
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    // Simulate AI analysis and report generation
    setTimeout(() => {
      setIsAnalyzing(false);
      setReportGenerated(true);
    }, 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles([...files, ...Array.from(e.target.files)]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <header className="text-center space-y-4">
        <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto border border-amber-500/20">
          <AlertTriangle className="text-amber-500" size={32} />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{t('nav.crimeReport')}</h1>
        <p className="text-gray-400 max-w-lg mx-auto">
          Generate a professional cyber crime complaint report with AI threat analysis.
        </p>
      </header>

      {!reportGenerated ? (
        <div className="cyber-card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Threat Category</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full cyber-input"
              >
                <option>Cyber Harassment</option>
                <option>Phishing / Financial Fraud</option>
                <option>Impersonation</option>
                <option>Stalking</option>
                <option>Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Suspicious Link or Message Content</label>
              <input
                type="text"
                value={formData.link}
                onChange={(e) => setFormData({...formData, link: e.target.value})}
                placeholder="Paste URL or text here"
                className="w-full cyber-input"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Detailed Description</label>
              <textarea
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Describe what happened..."
                className="w-full cyber-input resize-none"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Evidence (Screenshots)</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {files.map((file, i) => (
                  <div key={i} className="relative aspect-square bg-black/40 rounded-lg border border-white/10 flex items-center justify-center overflow-hidden">
                    <p className="text-[10px] text-gray-500 truncate px-2">{file.name}</p>
                    <button 
                      type="button"
                      onClick={() => removeFile(i)}
                      className="absolute top-1 right-1 p-1 bg-neon-red rounded-full text-white"
                    >
                      <X size={10} />
                    </button>
                  </div>
                ))}
                <label className="aspect-square bg-white/5 border-2 border-dashed border-white/10 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
                  <Upload size={20} className="text-gray-400 mb-1" />
                  <span className="text-[10px] text-gray-500 font-bold uppercase">Upload</span>
                  <input type="file" multiple className="hidden" onChange={handleFileChange} />
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isAnalyzing}
              className="w-full cyber-button-primary py-4 flex items-center justify-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Analyzing Threats & Generating Report...
                </>
              ) : (
                <>
                  <FileText size={20} />
                  Generate Complaint Report
                </>
              )}
            </button>
          </form>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
        >
          <div className="cyber-card p-8 border-emerald-500/20 bg-emerald-500/5">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center">
                <CheckCircle2 className="text-emerald-500" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Report Generated Successfully</h2>
                <p className="text-sm text-gray-400">AI has analyzed the threat and prepared a formal complaint.</p>
              </div>
            </div>

            <div className="bg-black/40 p-6 rounded-xl border border-white/5 font-mono text-sm space-y-4 max-h-96 overflow-y-auto">
              <p className="text-neon-blue">TO: CYBER CRIME CELL / LOCAL POLICE STATION</p>
              <p className="text-gray-500">SUBJECT: COMPLAINT REGARDING {formData.category.toUpperCase()}</p>
              <p className="text-gray-300">
                Respected Sir/Madam,<br /><br />
                I am filing a formal complaint regarding a cyber threat I encountered. 
                Category: {formData.category}<br />
                Reference: {formData.link || 'N/A'}<br /><br />
                Description: {formData.description}<br /><br />
                AI THREAT ANALYSIS:<br />
                - Risk Level: HIGH<br />
                - Potential Violation: IT Act Section 66E, 67<br />
                - Evidence Attached: {files.length} screenshots<br /><br />
                Requesting immediate action and investigation into this matter.
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button className="flex-1 cyber-button-primary flex items-center justify-center gap-2">
                <Download size={18} />
                Download PDF Report
              </button>
              <button className="flex-1 cyber-button bg-white/5 text-white hover:bg-white/10 flex items-center justify-center gap-2">
                <Copy size={18} />
                Copy Complaint Text
              </button>
            </div>
            
            <button 
              onClick={() => setReportGenerated(false)}
              className="w-full mt-4 text-sm text-gray-500 hover:text-white transition-colors"
            >
              Create another report
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default CrimeReport;
