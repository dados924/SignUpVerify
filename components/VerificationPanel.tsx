
import React, { useState } from 'react';
import { VerificationInputs, VerificationResult, VerificationStatus } from '../types';
import { verifyDataWithDeepThinking } from '../geminiService';

const VerificationPanel: React.FC = () => {
  const [inputs, setInputs] = useState<VerificationInputs>({ email: '', phone: '', address: '' });
  const [results, setResults] = useState<VerificationResult[]>([]);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputs.email && !inputs.phone && !inputs.address) return;
    setIsVerifying(true);
    setResults([]);
    try {
      const report = await verifyDataWithDeepThinking(inputs);
      setResults(report);
    } catch (error) {
      console.error("Verification Error:", error);
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="w-full space-y-12">
      <div className="bg-white rounded-[2rem] shadow-2xl border-4 border-black p-8 md:p-12">
        <div className="flex items-center space-x-3 mb-8">
          <div className="h-10 w-2 bg-indigo-600 rounded-full"></div>
          <h2 className="text-3xl font-black text-black tracking-tight">OSINT Intake Portal</h2>
        </div>
        
        <form onSubmit={handleVerify} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <label className="text-xs font-black text-black uppercase tracking-widest ml-1">Secure Email Input</label>
              <input 
                type="email"
                placeholder="target@domain.com"
                className="w-full px-6 py-4 bg-slate-50 border-2 border-black rounded-2xl text-black font-black placeholder-slate-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                value={inputs.email}
                onChange={(e) => setInputs({...inputs, email: e.target.value})}
              />
            </div>
            <div className="space-y-3">
              <label className="text-xs font-black text-black uppercase tracking-widest ml-1">Carrier Analysis Input</label>
              <input 
                type="tel"
                placeholder="+1 000 000 0000"
                className="w-full px-6 py-4 bg-slate-50 border-2 border-black rounded-2xl text-black font-black placeholder-slate-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                value={inputs.phone}
                onChange={(e) => setInputs({...inputs, phone: e.target.value})}
              />
            </div>
            <div className="space-y-3">
              <label className="text-xs font-black text-black uppercase tracking-widest ml-1">Geospatial Address</label>
              <input 
                type="text"
                placeholder="Verify residence..."
                className="w-full px-6 py-4 bg-slate-50 border-2 border-black rounded-2xl text-black font-black placeholder-slate-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                value={inputs.address}
                onChange={(e) => setInputs({...inputs, address: e.target.value})}
              />
            </div>
          </div>
          
          <button 
            type="submit"
            disabled={isVerifying}
            className={`w-full py-6 rounded-2xl text-white text-xl font-black transition-all shadow-[0_10px_40px_rgba(0,0,0,0.2)] flex items-center justify-center space-x-3 transform active:scale-[0.98] ${isVerifying ? 'bg-slate-500 cursor-not-allowed' : 'bg-black hover:bg-indigo-700'}`}
          >
            {isVerifying ? (
              <span className="flex items-center space-x-3">
                <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                <span>INITIATING DEEP SCRAPE...</span>
              </span>
            ) : (
              <span>EXECUTE MASTER VERIFICATION</span>
            )}
          </button>
        </form>
      </div>

      <div className="space-y-8">
        {results.map((res) => (
          <ResultCard key={res.id} result={res} />
        ))}
      </div>
    </div>
  );
};

const ResultCard: React.FC<{ result: VerificationResult }> = ({ result }) => {
  const statusConfig = {
    [VerificationStatus.SUCCESS]: { bg: 'bg-white', border: 'border-emerald-500', text: 'text-emerald-950', accent: 'bg-emerald-600', label: 'VERIFIED / CLEAN' },
    [VerificationStatus.WARNING]: { bg: 'bg-white', border: 'border-amber-500', text: 'text-amber-950', accent: 'bg-amber-600', label: 'RISK DETECTED' },
    [VerificationStatus.FAILED]: { bg: 'bg-white', border: 'border-rose-500', text: 'text-rose-950', accent: 'bg-rose-600', label: 'THREAT ALERT' },
    [VerificationStatus.LOADING]: { bg: 'bg-slate-50', border: 'border-slate-300', text: 'text-black', accent: 'bg-slate-600', label: 'PROCESSING' },
    [VerificationStatus.IDLE]: { bg: 'bg-slate-50', border: 'border-slate-300', text: 'text-black', accent: 'bg-slate-600', label: 'PENDING' },
  };

  const cfg = statusConfig[result.status as keyof typeof statusConfig] || statusConfig[VerificationStatus.IDLE];

  return (
    <div className={`rounded-[2rem] border-4 shadow-2xl overflow-hidden transition-all hover:translate-y-[-4px] ${cfg.bg} ${cfg.border}`}>
      <div className="p-8">
        <div className="flex flex-col xl:flex-row gap-10">
          <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className={`px-4 py-1 rounded-full text-[10px] font-black tracking-widest text-white ${cfg.accent}`}>
                  {(result.field || 'RESULT').toUpperCase()} // {cfg.label}
                </span>
                <span className="text-xs font-black text-black">OSINT CONFIDENCE: {(result.confidence * 100).toFixed(1)}%</span>
              </div>
            </div>
            
            <h3 className="text-3xl md:text-5xl font-black text-black font-mono break-all leading-tight">{result.value}</h3>
            
            <div className="p-6 bg-slate-50 rounded-2xl border-2 border-black shadow-sm">
              <h4 className="text-[10px] font-black text-black uppercase tracking-widest mb-3">Master Intelligence Summary</h4>
              <p className="text-black font-black leading-relaxed text-sm md:text-base">{result.report}</p>
            </div>

            {/* Deep Intelligence Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
               <IntelligenceBit label="IP Address" value={result.intelligenceGrid.ipAddress} />
               <IntelligenceBit label="Blacklist Status" value={result.intelligenceGrid.blacklistStatus} />
               <IntelligenceBit label="Country Origin" value={result.intelligenceGrid.countryOrigin} />
               <IntelligenceBit label="Domain Age" value={result.intelligenceGrid.domainAge} />
               <IntelligenceBit label="Proxy/VPN" value={result.intelligenceGrid.proxyDetected ? "YES" : "NO"} />
               <IntelligenceBit label="Fingerprint" value={result.intelligenceGrid.browserFingerprint} />
               <div className="col-span-full bg-black p-4 rounded-xl text-white">
                 <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">DNS Records Indexed</h5>
                 <div className="flex flex-wrap gap-2">
                   {result.intelligenceGrid.dnsRecords?.map((dns, i) => (
                     <span key={i} className="text-[10px] font-mono font-bold bg-slate-800 px-2 py-1 rounded border border-slate-700">{dns}</span>
                   ))}
                 </div>
               </div>
            </div>
          </div>

          <div className="xl:w-[450px] flex flex-col gap-4">
            <h4 className="text-[10px] font-black text-black uppercase tracking-widest border-b-2 border-black pb-2">Technical Sub-Modules</h4>
            <div className="grid grid-cols-1 gap-3 overflow-y-auto max-h-[500px] pr-2 custom-scroll">
              {result.technicalDetails?.map((tech, i) => (
                <div key={i} className="bg-white p-5 rounded-xl border-2 border-black shadow-sm flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-black uppercase tracking-widest">{tech.category}</span>
                    <span className={`h-3 w-3 rounded-full border-2 border-black ${tech.status === 'SUCCESS' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                  </div>
                  <div className="space-y-1">
                    {tech.findings.map((f, j) => (
                      <div key={j} className="text-[11px] font-black text-black flex items-start space-x-2">
                        <span className="mt-1.5 h-1 w-1 bg-black rounded-full flex-shrink-0"></span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t-2 border-dashed border-black">
              <h5 className="text-[10px] font-black text-black uppercase mb-3">Master Repositories Scanned (20+ Engine):</h5>
              <div className="flex flex-wrap gap-2">
                {result.sources?.map((s, idx) => (
                  <span key={idx} className="px-2 py-1 bg-black text-white text-[9px] font-black rounded-md uppercase tracking-tighter">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const IntelligenceBit: React.FC<{ label: string, value?: string }> = ({ label, value }) => (
  <div className="bg-white p-4 rounded-xl border-2 border-black">
    <span className="text-[9px] font-black text-black uppercase opacity-50 block mb-1">{label}</span>
    <span className="text-xs font-black text-black truncate block">{value || "N/A"}</span>
  </div>
);

export default VerificationPanel;
