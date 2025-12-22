
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { streamChatResponse } from '../geminiService';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: 'System Initialized. I am the SignUpVerify Deep Agent. I can analyze EML headers, explain OSINT dorks, or perform real-time IT infrastructure auditing. What is your query?',
      timestamp: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', content: input, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const assistantMsg: ChatMessage = { role: 'assistant', content: '', timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, assistantMsg]);

    try {
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      let fullContent = '';
      for await (const chunk of streamChatResponse(input, history)) {
        fullContent += chunk;
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1].content = fullContent;
          return updated;
        });
      }
    } catch (error) {
      console.error("Chat Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-10 right-10 p-5 bg-black text-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.4)] hover:bg-indigo-700 transition-all active:scale-90 z-50 flex items-center justify-center border-4 border-white"
        aria-label="Toggle AI Agent"
      >
        <ChatIcon className="h-8 w-8" />
      </button>

      {isOpen && (
        <div className="fixed bottom-32 right-6 lg:right-10 w-[92vw] md:w-[500px] h-[700px] bg-white rounded-[2.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.5)] border-4 border-black flex flex-col z-50 animate-in fade-in slide-in-from-bottom-10 duration-500 overflow-hidden">
          <div className="p-6 border-b-4 border-black flex justify-between items-center bg-black text-white">
            <div className="flex items-center space-x-3">
              <div className="h-3 w-3 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_#4ade80]"></div>
              <h3 className="font-black uppercase tracking-widest text-lg">AGENT PRIME v2.5</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition duration-300">
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-white scroll-smooth">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] p-6 rounded-[2rem] shadow-sm ${
                  m.role === 'user' 
                  ? 'bg-black text-white font-black' 
                  : 'bg-slate-50 border-4 border-black text-black font-black'
                }`}>
                  <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{m.content}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="p-6 border-t-4 border-black bg-white">
            <div className="relative">
              <input 
                type="text"
                placeholder="PROMPT SYSTEM..."
                className="w-full px-8 py-5 bg-slate-50 border-4 border-black rounded-[2rem] text-black font-black placeholder-slate-400 focus:bg-white focus:border-indigo-600 outline-none pr-20 transition-all uppercase tracking-widest text-sm"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
              />
              <button 
                type="submit"
                disabled={isLoading}
                className="absolute right-3 top-3 p-3 bg-black text-white rounded-full hover:bg-indigo-700 disabled:opacity-50 transition shadow-lg border-2 border-white"
              >
                <ArrowUpIcon className="h-6 w-6" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

function ChatIcon({ className }: { className?: string }) {
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" /></svg>;
}
function XMarkIcon({ className }: { className?: string }) {
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>;
}
function ArrowUpIcon({ className }: { className?: string }) {
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" /></svg>;
}

export default ChatBot;
