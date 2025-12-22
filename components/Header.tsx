
import React from 'react';
import { ViewState } from '../types';

interface HeaderProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b-4 border-black shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => setView('HOME')}
          >
            <div className="bg-black p-2.5 rounded-xl group-hover:bg-indigo-600 transition">
              <ShieldCheckIcon className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-black uppercase">
              SignUp<span className="text-indigo-600">Verify</span>
            </span>
          </div>
          
          <nav className="hidden lg:flex space-x-1">
            {[
              { id: 'OSINT_ENGINE', label: 'OSINT Engine' },
              { id: 'ENTERPRISE', label: 'Enterprise' },
              { id: 'API_DOCS', label: 'API Docs' },
              { id: 'EML_ANALYZER', label: 'EML Analyzer' }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => setView(link.id as ViewState)}
                className={`px-4 py-2 rounded-lg text-sm font-black transition-all uppercase ${
                  currentView === link.id 
                  ? 'bg-black text-white' 
                  : 'text-black hover:bg-slate-100'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] font-black text-black uppercase tracking-widest opacity-50">Node Status</span>
              <div className="flex items-center space-x-1.5">
                <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse border border-black"></span>
                <span className="text-xs font-black text-black uppercase">Active</span>
              </div>
            </div>
            <button 
              onClick={() => setView('UPGRADE_WAITLIST')}
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-black hover:bg-black transition shadow-[0_4px_0_#000]"
            >
              UPGRADE
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

function ShieldCheckIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  );
}

export default Header;
