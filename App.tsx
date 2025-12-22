
import React, { useState } from 'react';
import Header from './components/Header';
import VerificationPanel from './components/VerificationPanel';
import ChatBot from './components/ChatBot';
import EmlAnalyzer from './components/EmlAnalyzer';
import InfoSection from './components/InfoSection';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');

  const renderContent = () => {
    switch (currentView) {
      case 'HOME':
        return (
          <>
            <div className="text-center mb-20 space-y-8">
              <div className="inline-block px-6 py-2 bg-black text-white rounded-full text-sm font-black border-2 border-white uppercase tracking-widest animate-pulse shadow-lg">
                SOC-LEVEL INTEL: OSINT 2025
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-black tracking-tighter leading-[0.9] max-w-5xl mx-auto uppercase">
                Zero Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-black">Footprints</span> Start Here.
              </h1>
              <p className="text-xl md:text-2xl text-black max-w-3xl mx-auto font-black leading-relaxed opacity-70">
                Validate identities at the source. Deep-crawl DNS, HLR, and Dark Web caches before you engage. The investor-grade standard for pre-emptive security.
              </p>
            </div>
            <VerificationPanel />
          </>
        );
      case 'EML_ANALYZER':
        return <EmlAnalyzer />;
      case 'OSINT_ENGINE':
      case 'ENTERPRISE':
      case 'API_DOCS':
      case 'UPGRADE_WAITLIST':
        return <InfoSection type={currentView} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfc] custom-scroll">
      <Header currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        {renderContent()}
      </main>

      <footer className="bg-black text-white py-20 px-4 border-t-8 border-indigo-600">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-white font-black text-3xl uppercase tracking-tighter">
                 <ShieldCheckIcon className="h-10 w-10 text-indigo-500" />
                 <span>SignUpVerify</span>
              </div>
              <p className="text-sm font-black text-slate-400">World-leading cyber-intelligence for SOC teams, forensics, and modern enterprise protection.</p>
            </div>
            
            <div className="space-y-4">
              <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Security Resources</h5>
              <div className="flex flex-col gap-2 text-sm font-black">
                <a href="https://github.com/search?q=osint" target="_blank" className="hover:text-indigo-400 transition">GitHub OSINT Search</a>
                <a href="https://www.google.com/search?q=site%3Agithub.com+inurl%3Aosint" target="_blank" className="hover:text-indigo-400 transition">Google Dork Library</a>
                <a href="https://www.spamhaus.org/statistics/tlds/" target="_blank" className="hover:text-indigo-400 transition">TLD Transparency</a>
                <a href="https://internet-status.com" target="_blank" className="hover:text-indigo-400 transition">Network Pulse Stats</a>
              </div>
            </div>

            <div className="space-y-4">
              <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Infrastructure</h5>
              <div className="flex flex-col gap-2 text-sm font-black">
                <button onClick={() => setCurrentView('API_DOCS')} className="text-left hover:text-indigo-400 transition">API Documentation</button>
                <button onClick={() => setCurrentView('OSINT_ENGINE')} className="text-left hover:text-indigo-400 transition">Intelligence Mesh</button>
                <button onClick={() => setCurrentView('ENTERPRISE')} className="text-left hover:text-indigo-400 transition">Enterprise SDK</button>
                <button onClick={() => setCurrentView('UPGRADE_WAITLIST')} className="text-left hover:text-indigo-400 transition">Node Upgrade (Waitlist)</button>
              </div>
            </div>

            <div className="space-y-4">
               <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Official Contact</h5>
               <p className="text-sm font-black">csm@onestepaheadofit.com</p>
               <div className="pt-4 border-t border-slate-800">
                  <p className="text-[10px] text-slate-500 font-black">Weekly Intelligence Newsletter Dispatch Active</p>
               </div>
            </div>
          </div>
          
          <div className="pt-8 border-t-2 border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-black uppercase tracking-widest opacity-60">
            <p>&copy; 2025 SignUpVerify - All Rights Reserved. Private & Confidential SOC-1 Certified.</p>
            <div className="flex space-x-6">
              <span>Encrypted via RSA-4096 / SHA-512</span>
              <span>v2.5.0-MASTER-PRIME</span>
            </div>
          </div>
        </div>
      </footer>

      <ChatBot />
    </div>
  );
};

function ShieldCheckIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  );
}

export default App;
