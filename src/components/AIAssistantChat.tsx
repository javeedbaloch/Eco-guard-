import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  User, 
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { ChatMessage } from '../types';

interface AIAssistantChatProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
}

export default function AIAssistantChat({ isOpen, onClose, userName }: AIAssistantChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      parts: [{ text: `Hello ${userName}! I am your Eco Guard AI Coach. Ask me anything about identifying mountain species, spotting illegal logging hazards, or coordinating wildlife rescues.` }],
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      parts: [{ text: input }],
      timestamp: 'Just now'
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Call server AI Assistant Endpoint
    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [...messages, userMsg].map(m => ({
          role: m.role,
          parts: m.parts
        }))
      })
    })
    .then(async (res) => {
      if (!res.ok) {
        throw new Error('AI Coach assistant failed.');
      }
      return res.json();
    })
    .then((data) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          parts: [{ text: data.text }],
          timestamp: 'Just now'
        }
      ]);
    })
    .catch((err) => {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `model-err-${Date.now()}`,
          role: 'model',
          parts: [{ text: "I'm having trouble connecting to my central ecosystem brain. (Be sure to check your internet connection or verify your GEMINI_API_KEY in Secrets!). Let me know how I can assist with local observations." }],
          timestamp: 'Just now'
        }
      ]);
    })
    .finally(() => {
      setIsTyping(false);
    });
  };

  const sampleQuestions = [
    "What do I do if I find an injured sea turtle?",
    "How do I recognize illegal logging?",
    "Stewardship tips for mountain leopards"
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden max-w-lg w-full h-[90vh] sm:h-[80vh] shadow-2xl flex flex-col border border-[#eceef0] animate-slide-up">
        
        {/* Chat Header */}
        <header className="bg-[#003527] p-5 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
              <Sparkles className="w-5 h-5 text-[#b0f0d6]" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm tracking-tight text-white flex items-center gap-1.5">
                <span>Eco Guard Coach</span>
                <span className="inline-block w-1.5 h-1.5 bg-[#b0f0d6] rounded-full animate-pulse" />
              </h3>
              <span className="text-[10px] text-[#80bea6] font-medium uppercase tracking-wider block">Taxonomy & Rescue AI</span>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-white/10 text-white flex items-center justify-center focus:outline-none transition-colors border border-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        {/* Chat Body messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#f7f9fb]">
          
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className={`flex items-start gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'model' && (
                <div className="w-8 h-8 rounded-full bg-[#003527] text-white flex items-center justify-center shadow-md shrink-0">
                  <Bot className="w-4.5 h-4.5 text-[#b0f0d6]" />
                </div>
              )}

              <div className={`max-w-[80%] rounded-2xl p-3.5 shadow-sm text-xs leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-[#003527] text-white rounded-tr-none font-medium' 
                  : 'bg-white text-[#191c1e] border border-[#eceef0] rounded-tl-none font-normal'
              }`}>
                {msg.parts[0].text}
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-[#b0f0d6] text-[#002117] flex items-center justify-center shadow-md shrink-0 border border-[#95d3ba]/20 font-bold text-xs uppercase">
                  <span>{userName.charAt(0)}</span>
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-start gap-2.5 justify-start">
              <div className="w-8 h-8 rounded-full bg-[#003527] text-white flex items-center justify-center shadow-md shrink-0">
                <Bot className="w-4.5 h-4.5 text-[#b0f0d6]" />
              </div>
              <div className="bg-white border border-[#eceef0] rounded-2xl rounded-tl-none p-3 shadow-sm flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-[#003527] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2.5 h-2.5 bg-[#003527] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2.5 h-2.5 bg-[#003527] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion questions bottom ribbon */}
        {messages.length === 1 && (
          <div className="bg-[#eceef0]/60 p-4 border-t border-b border-[#bfc9c3]/20 space-y-2 shrink-0">
            <span className="text-[10px] uppercase font-bold text-[#707974] tracking-widest block">Suggested Stewardship Questions</span>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {sampleQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => setInput(q)}
                  className="px-3 py-1.5 rounded-xl bg-white border border-[#bfc9c3]/30 text-[11px] text-[#404944] font-semibold hover:border-[#003527] hover:text-[#003527] whitespace-nowrap active:scale-95 transition-all shadow-sm"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat Footer Input */}
        <form onSubmit={handleSend} className="p-4 bg-white border-t border-[#eceef0] flex gap-2.5 shrink-0 items-center">
          <input 
            type="text" 
            placeholder="Ask your Eco Coach a question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 h-11 px-4 border border-[#bfc9c3]/60 rounded-xl focus:ring-2 focus:ring-[#003527] focus:outline-none text-xs placeholder-[#707974]/60 text-[#191c1e] shadow-inner"
          />
          <button 
            type="submit"
            disabled={!input.trim()}
            className="w-11 h-11 bg-[#003527] hover:bg-[#064e3b] text-white rounded-xl flex items-center justify-center transition-all shadow-md active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send className="w-4.5 h-4.5 text-[#b0f0d6]" />
          </button>
        </form>

      </div>
    </div>
  );
}
