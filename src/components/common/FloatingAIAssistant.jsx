import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, Sparkles, X, Send, Mic, MicOff, RefreshCw, 
  ExternalLink, ArrowRight, ShieldCheck, UserCheck, Flame,
  Volume2, VolumeX, Radio, Cpu, Loader2
} from 'lucide-react';
import { studentProfile, opportunitiesData } from '../../data/mockData';
import { askCareerAdvisor } from '../../services/nvidiaAIService';

export function FloatingAIAssistant({ isOpen, onToggle, initialQuery }) {
  const [messages, setMessages] = useState([
    {
      id: 'm1',
      sender: 'ai',
      time: 'Just now',
      text: `Welcome to Campus Pilot! 👋 I'm Bunty, your AI Campus Career Operating Agent powered by NVIDIA NIM (Llama 3.2). I've analyzed your ECE background (8.84 CGPA) and target role as an AI Systems Engineer.\n\nHow can I help accelerate your career today?`
    }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [voiceMuted, setVoiceMuted] = useState(false);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  // Initialize Web Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => setIsListening(true);
        recognition.onresult = (e) => {
          const text = e.results[0][0].transcript;
          setInput(text);
          handleUserSend(text);
        };
        recognition.onerror = () => setIsListening(false);
        recognition.onend = () => setIsListening(false);
        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakText = (text) => {
    if (voiceMuted || typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const plainText = text.replace(/[*#_`]/g, '');
      const utterance = new SpeechSynthesisUtterance(plainText);
      
      // Auto-select Bunty Indian English voice
      const voices = window.speechSynthesis.getVoices() || [];
      const indianVoice = voices.find(v => 
        (v.lang && (v.lang === 'en-IN' || v.lang.startsWith('en-IN') || v.lang.includes('IN'))) ||
        v.name.toLowerCase().includes('india') ||
        v.name.toLowerCase().includes('prabhat') ||
        v.name.toLowerCase().includes('ravi')
      );
      if (indianVoice) {
        utterance.voice = indianVoice;
      }
      utterance.rate = 1.02;
      utterance.pitch = 1.05; // Bunty youthful, confident tone
      window.speechSynthesis.speak(utterance);
    } catch (e) {}
  };

  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
    } else {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          fallbackVoiceTrigger();
        }
      } else {
        fallbackVoiceTrigger();
      }
    }
  };

  const fallbackVoiceTrigger = () => {
    setIsListening(true);
    setTimeout(() => {
      const sample = "What are the best internships for my ECE profile?";
      setInput(sample);
      setIsListening(false);
      handleUserSend(sample);
    }, 1200);
  };

  useEffect(() => {
    if (initialQuery) {
      handleUserSend(initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const promptSuggestions = [
    "Find internships matching my resume",
    "What skills should I learn for AI jobs?",
    "Which campus drives am I eligible for?",
    "Why am I not matching with Deloitte BI?",
    "Which opportunities close this week?",
    "Prepare me for NVIDIA research interview"
  ];

  const handleUserSend = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const newMsg = {
      id: `u_${Date.now()}`,
      sender: 'user',
      time: 'Now',
      text: query
    };

    setMessages((prev) => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const replyText = await askCareerAdvisor(query, messages);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai_${Date.now()}`,
          sender: 'ai',
          time: 'Just now',
          text: replyText
        }
      ]);
      speakText(replyText);
    } catch (err) {
      console.error("NVIDIA career advisor error:", err);
      const fallback = `I analyzed your query in context of your academic record at NIT (ECE, 8.84 CGPA) and your career target of ${studentProfile.targetRole}. Your Career Readiness is currently 78/100. Google DeepMind (₹28-34 LPA, Oct 18) and NVIDIA Labs Intern (₹85k/mo) are your highest probability targets.`;
      setMessages((prev) => [
        ...prev,
        {
          id: `ai_${Date.now()}`,
          sender: 'ai',
          time: 'Just now',
          text: fallback
        }
      ]);
      speakText(fallback);
    } finally {
      setIsTyping(false);
    }
  };

  const clearChat = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setMessages([
      {
        id: 'm_reset',
        sender: 'ai',
        time: 'Just now',
        text: `Chat reset. I'm ready! Ask me anything regarding campus drives, resume tailoring, skill gaps, or interview prep.`
      }
    ]);
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={onToggle}
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-xl shadow-blue-500/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2.5 group border border-blue-400"
          title="Open AI Career Agent (Blink Core)"
        >
          {/* Animated Blinking Face Badge */}
          <div className="relative w-8 h-8 rounded-xl bg-slate-950 border border-cyan-400/60 flex flex-col items-center justify-center p-1 overflow-hidden shadow-inner">
            {/* Blinking eyes */}
            <div className="flex items-center gap-1.5 my-auto">
              <span className="w-1.5 h-3 rounded-full bg-cyan-400 shadow-[0_0_6px_#38bdf8] animate-pulse" />
              <span className="w-1.5 h-3 rounded-full bg-cyan-400 shadow-[0_0_6px_#38bdf8] animate-pulse" />
            </div>
            {/* Blinking ping beacon */}
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-white animate-ping" />
          </div>
          <span className="font-bold text-xs tracking-wide pr-1 hidden sm:inline-block">
            Ask Career AI
          </span>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[95vw] sm:w-[440px] h-[600px] max-h-[88vh] rounded-3xl bg-white border border-slate-200 shadow-2xl flex flex-col overflow-hidden animate-scaleUp text-slate-800">
          {/* Header */}
          <div className="p-4 border-b border-slate-200 bg-slate-50/90 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Blinking Visor Avatar */}
              <div className="w-10 h-10 rounded-2xl bg-slate-950 border border-cyan-400/50 flex flex-col items-center justify-center p-1.5 shadow-md shrink-0">
                <div className="flex items-center gap-1.5 my-auto">
                  <span className={`w-1.5 h-3 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8] transition-all ${isTyping ? 'animate-bounce' : 'animate-pulse'}`} />
                  <span className={`w-1.5 h-3 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8] transition-all ${isTyping ? 'animate-bounce' : 'animate-pulse'}`} />
                </div>
                <div className="flex items-center gap-0.5 h-1 mb-0.5">
                  <span className="w-0.5 h-1 bg-cyan-300 rounded-full" />
                  <span className="w-0.5 h-2 bg-cyan-300 rounded-full" />
                  <span className="w-0.5 h-1 bg-cyan-300 rounded-full" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h3 className="font-bold text-slate-900 text-sm">Bunty — Career Agent AI</h3>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="px-1.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[9px] font-extrabold border border-blue-200">
                    Bunty Voice • en-IN
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-extrabold border border-emerald-200">
                    NVIDIA Llama 3.2
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium">Context: Aarav Sharma (ECE 3rd Yr)</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  const nextMute = !voiceMuted;
                  setVoiceMuted(nextMute);
                  if (nextMute && typeof window !== 'undefined' && window.speechSynthesis) {
                    window.speechSynthesis.cancel();
                  }
                }}
                title={voiceMuted ? "Unmute Voice Reading" : "Mute Voice Reading"}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
              >
                {voiceMuted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-blue-600" />}
              </button>

              <button
                onClick={clearChat}
                title="Clear conversation"
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={onToggle}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs bg-slate-50/50">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    <Sparkles className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] rounded-2xl p-3.5 ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-xs shadow-xs'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-xs shadow-xs'
                  }`}
                >
                  <p className="whitespace-pre-line leading-relaxed font-medium">
                    {m.text}
                  </p>
                  <div className="flex items-center justify-between mt-1 text-[9px] text-slate-400">
                    {m.sender === 'ai' && (
                      <button
                        onClick={() => speakText(m.text)}
                        className="hover:text-blue-600 flex items-center gap-1 font-bold pt-1"
                        title="Listen to this message"
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>Listen</span>
                      </button>
                    )}
                    <span className="ml-auto">{m.time}</span>
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-slate-500 text-xs italic pl-9 font-medium">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
                <span>Agent is analyzing student data & opportunities...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick prompt suggestions */}
          <div className="px-3 py-2 border-t border-slate-200 bg-white flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[11px]">
            {promptSuggestions.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleUserSend(sug)}
                className="whitespace-nowrap px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 transition-colors font-medium"
              >
                {sug}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 border-t border-slate-200 bg-white flex items-center gap-2">
            <button
              onClick={toggleListening}
              className={`p-2.5 rounded-xl border transition-all ${
                isListening
                  ? 'bg-rose-50 text-rose-700 border-rose-300 animate-pulse'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 border-slate-200'
              }`}
              title={isListening ? "Listening... Click to stop" : "Speak to AI"}
            >
              {isListening ? <MicOff className="w-4 h-4 text-rose-600 animate-bounce" /> : <Mic className="w-4 h-4 text-blue-600" />}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleUserSend()}
              placeholder={isListening ? "Listening to microphone... speak now" : "Ask Career AI anything..."}
              className={`flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 font-medium ${
                isListening ? 'ring-2 ring-rose-400/50 bg-rose-50/30' : ''
              }`}
            >
            </input>

            <button
              onClick={() => handleUserSend()}
              disabled={!input.trim()}
              className="p-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white disabled:opacity-40 disabled:cursor-not-allowed shadow-sm transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
