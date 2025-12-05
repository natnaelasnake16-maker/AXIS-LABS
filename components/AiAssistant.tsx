import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles } from 'lucide-react';
import { sendMessageToGemini } from '../services/gemini';
import { ChatMessage } from '../types';

const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hello. I am Axis AI. How can I assist with your build today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const reply = await sendMessageToGemini(input);
    
    setMessages(prev => [...prev, { role: 'model', text: reply }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-[360px] h-[550px] bg-white rounded-3xl flex flex-col overflow-hidden shadow-2xl shadow-indigo-900/20 border border-slate-100 animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="p-5 bg-[#0A1B3F] flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Bot size={20} className="text-[#00E0FF]" />
                </div>
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#D5FF2F] border-2 border-[#0A1B3F] rounded-full"></div>
              </div>
              <div>
                <h3 className="font-bold text-white">Axis Assistant</h3>
                <p className="text-xs text-[#00E0FF]">System Online</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-slate-50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-[#0A1B3F] text-white rounded-tr-sm'
                      : 'bg-white text-slate-700 rounded-tl-sm border border-slate-200'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl rounded-tl-sm border border-slate-200 flex items-center gap-2 shadow-sm">
                  <Sparkles size={16} className="animate-spin text-[#8A2BE2]" />
                  <span className="text-xs text-slate-400 font-medium">Processing...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-slate-100">
            <div className="flex gap-2 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about startups or AI..."
                className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-3 text-sm text-[#0A1B3F] focus:outline-none focus:ring-2 focus:ring-[#0A1B3F]/10 placeholder-slate-400"
              />
              <button
                onClick={handleSend}
                disabled={loading}
                className="bg-[#0A1B3F] hover:bg-[#8A2BE2] text-white p-3 rounded-xl transition-colors disabled:opacity-50 disabled:hover:bg-[#0A1B3F]"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(10,27,63,0.3)] transition-all duration-300 hover:scale-105 ${
          isOpen 
            ? 'bg-[#0A1B3F] text-white rotate-90' 
            : 'bg-[#0A1B3F] text-white'
        }`}
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={32} />}
      </button>
    </div>
  );
};

export default AiAssistant;