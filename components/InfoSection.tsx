
import React, { useState } from 'react';
import { ViewState } from '../types';

const InfoSection: React.FC<{ type: ViewState }> = ({ type }) => {
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (type === 'UPGRADE_WAITLIST') {
    return (
      <div className="max-w-4xl mx-auto py-20">
         <div className="bg-white border-8 border-black p-12 rounded-[3rem] shadow-[0_40px_0_#000] text-center space-y-8">
            <h2 className="text-6xl font-black text-black uppercase tracking-tighter">Wait for Beta</h2>
            <p className="text-xl font-black text-black opacity-70">The next generation of SignUpVerify launches June 2026. Join the elite SOC waitlist.</p>
            
            <div className="py-10 border-y-4 border-black">
               <span className="text-xs font-black uppercase text-black tracking-[0.5em] mb-4 block">Countdown to Release</span>
               <div className="text-5xl font-mono font-black text-indigo-600">
                  482 : 14 : 02 : 59
               </div>
            </div>

            {submitted ? (
              <div className="bg-emerald-100 border-4 border-emerald-600 p-6 rounded-2xl">
                 <p className="text-emerald-900 font-black">CONFIRMED. Weekly newsletters inbound to {waitlistEmail}.</p>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                <input 
                  type="email" 
                  placeholder="ENTER SECURE EMAIL" 
                  className="flex-1 px-6 py-4 border-4 border-black rounded-2xl font-black focus:outline-none"
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                />
                <button 
                  onClick={() => setSubmitted(true)}
                  className="bg-black text-white px-8 py-4 rounded-2xl font-black hover:bg-indigo-600 transition"
                >
                  JOIN LIST
                </button>
              </div>
            )}
            <p className="text-[10px] font-black uppercase text-black">Official contact: csm@onestepaheadofit.com</p>
         </div>
      </div>
    );
  }

  const content = {
    OSINT_ENGINE: {
      title: "Global Intelligence Mesh",
      desc: "Our engine indexes over 14.2 billion active artifacts daily. This is the ultimate zero-trust validation portal.",
      details: [
        { label: "IP/Geo Correlation", val: "High Resolution" },
        { label: "DNS Propagation", val: "Real-time" },
        { label: "Leaks & Dumps", val: "v0index.vip Indexed" },
        { label: "Social Graphing", val: "Deep Linking" }
      ],
      readme: `### OSINT Execution Flow
1. **Target Identification:** Input email/phone/address.
2. **DNS Audit:** Query A, MX, TXT, SPF, DMARC.
3. **Leak Correlation:** Cross-ref HaveIBeenPwned & v0index.
4. **Behavioral Risk:** Estimate carrier portability & VOIP status.`
    },
    ENTERPRISE: {
      title: "Enterprise Protection",
      desc: "Built for Fortune 100 security teams. Seamlessly integrate SignUpVerify into your existing KYC/AML workflows.",
      details: [
        { label: "SLA Guarantee", val: "99.999% Uptime" },
        { label: "Batch Processing", val: "1M requests/min" },
        { label: "Private Hosting", val: "On-Prem / Hybrid" },
        { label: "Dedicated Agent", val: "24/7 Cybersecurity Lead" }
      ],
      readme: `### Enterprise Features
*   **RBAC Control:** Granular permission sets for SOC teams.
*   **Whitelabel:** Deploy under your own security umbrella.
*   **Custom Models:** Fine-tuned LLMs for your specific threat surface.`
    },
    API_DOCS: {
      title: "Integrator README",
      desc: "Comprehensive REST API with high-performance SDKs. Secure, stateless, and incredibly fast.",
      details: [
        { label: "Auth", val: "Bearer JWT / RSA-256" },
        { label: "Endpoints", val: "v2/verify, v2/eml" },
        { label: "Rate Limit", val: "Tiered 10k/min" },
        { label: "Webhooks", val: "Async Callbacks" }
      ],
      readme: `### Quick Setup (Local Stack)
To use your own version of SignUpVerify:

1. **Download HTML:** Right-click > Save As 'index.html'.
2. **Git Clone:** \`git clone https://github.com/signupverify/stack.git\`
3. **Install Deps:** \`npm install && npm start\`
4. **Env Setup:** Add your \`API_KEY\` to the .env file.
5. **Build:** Use \`npm run build\` to get the production ZIP.

*Note: All components are designed to be decoupled for high-availability clusters.*`
    }
  }[type as keyof typeof content];

  if (!content) return null;

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="bg-white rounded-[2.5rem] p-12 shadow-2xl border-4 border-black">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1 space-y-8">
            <h2 className="text-6xl font-black text-black tracking-tighter uppercase leading-none">{content.title}</h2>
            <p className="text-xl text-black font-black leading-relaxed opacity-70">{content.desc}</p>
            
            <div className="bg-slate-50 border-4 border-black p-8 rounded-3xl font-mono text-black text-sm whitespace-pre-wrap shadow-inner">
               <h4 className="font-black text-indigo-600 mb-4 uppercase tracking-widest text-xs border-b border-slate-200 pb-2">Module Documentation</h4>
               {content.readme}
            </div>

            <button className="bg-black text-white px-8 py-4 rounded-2xl font-black text-lg hover:bg-indigo-600 transition shadow-[0_8px_0_#4f46e5]">
              ACTIVATE MODULE
            </button>
          </div>
          <div className="lg:w-1/3 grid grid-cols-1 gap-4">
            {content.details.map((d, i) => (
              <div key={i} className="bg-slate-50 p-6 rounded-2xl border-2 border-black flex flex-col gap-1 shadow-sm">
                <span className="text-[10px] font-black text-black uppercase tracking-widest opacity-40">{d.label}</span>
                <span className="text-lg font-black text-black uppercase">{d.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoSection;
