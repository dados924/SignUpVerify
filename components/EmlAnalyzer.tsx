
import React, { useState, useRef } from 'react';
import { analyzeEmlFile } from '../geminiService';
import { EmlAnalysisResult } from '../types';

const EmlAnalyzer: React.FC = () => {
  const [report, setReport] = useState<EmlAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [rawText, setRawText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAnalyze = async () => {
    if (!rawText.trim()) return;
    setIsAnalyzing(true);
    try {
      const res = await analyzeEmlFile(rawText);
      setReport(res);
    } catch (error) {
      console.error("EML Analysis Error:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setRawText(event.target?.result as string);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-12 max-w-6xl mx-auto">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-black text-black uppercase tracking-tighter">Sublime SOC Forensic Scan</h2>
        <p className="text-black font-black max-w-xl mx-auto opacity-70">Deconstruct email artifacts, received chains, and malicious headers for SOC analysis.</p>
      </div>

      <div className="bg-white rounded-[2rem] border-4 border-black p-8 shadow-2xl">
        <div className="flex justify-between items-center mb-4">
           <label className="text-[10px] font-black uppercase text-black tracking-widest">EML Content / Headers</label>
           <button 
             onClick={() => fileInputRef.current?.click()}
             className="text-[10px] font-black uppercase bg-slate-100 px-3 py-1 rounded border-2 border-black hover:bg-black hover:text-white transition"
           >
             UPLOAD .EML FILE
           </button>
           <input 
             type="file" 
             ref={fileInputRef} 
             className="hidden" 
             accept=".eml,.txt" 
             onChange={handleFileUpload} 
           />
        </div>
        <textarea 
          placeholder="PASTE RAW HEADERS (EML) HERE..."
          className="w-full h-80 bg-slate-50 border-2 border-black rounded-2xl p-6 text-black font-mono font-black focus:bg-white outline-none transition-all mb-6 placeholder-slate-400"
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
        />
        <button 
          onClick={handleAnalyze}
          disabled={isAnalyzing}
          className="w-full py-6 bg-black text-white rounded-2xl font-black text-xl hover:bg-indigo-700 transition active:scale-95 disabled:bg-slate-400 border-4 border-black shadow-[0_8px_0_#000]"
        >
          {isAnalyzing ? 'DECONSTRUCTING ARTIFACTS...' : 'EXECUTE FORENSIC AUDIT'}
        </button>
      </div>

      {report && (
        <div className={`rounded-[2rem] border-4 p-10 shadow-2xl bg-white ${report.isMalicious ? 'border-rose-600' : 'border-emerald-600'}`}>
          <div className="flex flex-col md:flex-row justify-between items-start mb-10 gap-6">
            <div className="space-y-2">
              <span className={`px-4 py-1 rounded-full text-xs font-black text-white ${report.isMalicious ? 'bg-rose-600' : 'bg-emerald-600'}`}>
                {report.isMalicious ? 'THREAT DETECTED' : 'ARTIFACT VERIFIED CLEAN'}
              </span>
              <h3 className="text-4xl font-black text-black">Threat Grade: {(report.threatLevel || 'UNKNOWN').toUpperCase()}</h3>
            </div>
            <div className="text-left md:text-right bg-slate-100 p-4 border-2 border-black rounded-xl">
              <span className="text-[10px] font-black text-black uppercase opacity-50">Validation ID</span>
              <p className="text-sm font-mono font-black text-black">SU-EML-2025-AX9</p>
              <p className="text-[10px] font-black text-black mt-1">SENDER REP: {report.senderReputation.toUpperCase()}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border-2 border-black">
                <h4 className="text-[10px] font-black text-black uppercase tracking-widest mb-4">Auth Header Status (RFC Compliance)</h4>
                <div className="space-y-4">
                  <HeaderPill label="SPF" value={report.securityHeaders?.spf} />
                  <HeaderPill label="DKIM" value={report.securityHeaders?.dkim} />
                  <HeaderPill label="DMARC" value={report.securityHeaders?.dmarc} />
                </div>
              </div>

              <div className="bg-black p-6 rounded-2xl text-white">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Received Chain Analysis</h4>
                <div className="space-y-2 max-h-[200px] overflow-y-auto custom-scroll pr-2">
                  {report.securityHeaders?.receivedChain?.map((hop, i) => (
                    <div key={i} className="text-[10px] font-mono border-b border-slate-800 pb-1 mb-1">
                       <span className="text-indigo-400 mr-2">HOP {i+1}:</span> {hop}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-slate-50 p-6 rounded-2xl shadow-sm border-2 border-black">
                <h4 className="text-[10px] font-black text-black uppercase tracking-widest mb-4">Phishing Indicators & Heuristics</h4>
                <div className="space-y-2">
                  {report.phishingIndicators?.map((p, i) => (
                    <div key={i} className="text-xs font-black text-black flex items-center space-x-2">
                      <span className="h-2 w-2 bg-rose-600 rounded-full border border-black"></span>
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border-2 border-black">
                 <h4 className="text-[10px] font-black text-black uppercase tracking-widest mb-4">Attachment Forensic Report</h4>
                 <div className="space-y-2">
                   {report.attachmentAnalysis?.map((a, i) => (
                     <div key={i} className="text-xs font-black text-black bg-slate-100 p-2 rounded border border-black flex items-center gap-2">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.414a4 4 0 00-5.656-5.656l-6.415 6.414a6 6 0 108.486 8.486L20.5 13" /></svg>
                        {a}
                     </div>
                   ))}
                 </div>
              </div>

              <div className="bg-indigo-600 p-6 rounded-2xl shadow-sm text-white">
                <h4 className="text-[10px] font-black text-indigo-200 uppercase tracking-widest mb-4">Sublime Analysis Reasoning</h4>
                <p className="font-bold leading-relaxed text-sm">{report.summary}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const HeaderPill: React.FC<{ label: string, value: string | undefined }> = ({ label, value }) => {
  const safeValue = value || 'NONE';
  return (
    <div className="flex justify-between items-center border-b-2 border-slate-100 pb-2">
      <span className="text-xs font-black text-black">{label}</span>
      <span className={`text-[10px] font-black px-2 py-1 rounded border-2 border-black ${safeValue.toLowerCase().includes('pass') ? 'bg-emerald-400' : 'bg-rose-400'}`}>
        {safeValue.toUpperCase()}
      </span>
    </div>
  );
};

export default EmlAnalyzer;
