import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, Sparkles, Send, Mic, MicOff, RefreshCw, 
  ArrowRight, CheckCircle2, Volume2, VolumeX, 
  Cpu, Copy, Check, Briefcase, Target, Flame, 
  GraduationCap, BookOpen, ExternalLink, Lightbulb, User
} from 'lucide-react';
import { studentProfile, opportunitiesData, gamificationData } from '../../data/mockData';
import { askCareerAdvisor } from '../../services/nvidiaAIService';
import { AnimatedVoiceAssistantCore } from '../../components/common/AnimatedVoiceAssistantCore';

export function AICareerAssistantView({ onNavigate }) {
  const [messages, setMessages] = useState([
    {
      id: 'm1',
      sender: 'ai',
      time: 'Just now',
      text: `Hello Aarav! 👋 I'm your AI Campus Career Operating Co-Pilot, running live on **NVIDIA NIM** with **Meta Llama 3.2 11B**.\n\nI have loaded your complete academic record:\n• **Branch:** ECE (3rd Year, 6th Sem) at NIT Calicut\n• **CGPA:** 8.84 (Eligible for 100% of campus placement drives)\n• **Target Role:** ${studentProfile.targetRole}\n• **Active Streak:** 7 Days (Level 6 Placement Prodigy, 3,450 XP)\n\nAsk me anything: evaluate your eligibility for active drives, audit your resume against company hiring rubrics, or get technical interview question prep!`
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceMuted, setVoiceMuted] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Speech Recognition setup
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
          sendMessage(text);
        };
        recognition.onerror = () => setIsListening(false);
        recognition.onend = () => setIsListening(false);
        recognitionRef.current = recognition;
      }
    }
  }, []);

  const speakText = (text) => {
    if (voiceMuted || typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const plain = text.replace(/[*#_`]/g, '');
      const utterance = new SpeechSynthesisUtterance(plain);
      utterance.rate = 1.05;
      window.speechSynthesis.speak(utterance);
    } catch (e) {}
  };

  const toggleMic = () => {
    if (isListening) {
      recognitionRef.current?.stop();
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
      const sample = "What questions does NVIDIA ask for AI research intern?";
      setInput(sample);
      setIsListening(false);
      sendMessage(sample);
    }, 1200);
  };

  const sendMessage = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim() || isLoading) return;

    const userMsg = {
      id: `u_${Date.now()}`,
      sender: 'user',
      time: 'Now',
      text: query
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await askCareerAdvisor(query, messages);
      const aiMsg = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        time: 'Just now',
        text: responseText
      };
      setMessages((prev) => [...prev, aiMsg]);
      speakText(responseText);
    } catch (err) {
      console.error("AI Assistant error:", err);
      const fallbackMsg = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        time: 'Just now',
        text: `Based on your NIT ECE record (8.84 CGPA), your top targets are Google DeepMind (₹28-34 LPA) and NVIDIA Labs (₹85k/mo). Focus on closing the PyTorch TensorRT quantization gap this week.`
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChat = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setMessages([
      {
        id: `m_reset_${Date.now()}`,
        sender: 'ai',
        time: 'Just now',
        text: `Conversation refreshed! What career target or placement preparation would you like to explore next?`
      }
    ]);
  };

  const quickPrompts = [
    {
      title: "Evaluate Campus Drives",
      desc: "Google DeepMind vs Texas Instruments",
      query: "Analyze my eligibility and package prospects for the Google DeepMind and Texas Instruments drives."
    },
    {
      title: "Audit Resume Keywords",
      desc: "ATS fit for NVIDIA Research",
      query: "Audit my resume for the NVIDIA Labs AI Systems Research Intern role. Which missing keywords should I add?"
    },
    {
      title: "7-Day Preparation Plan",
      desc: "Boost ATS from 84% to 95%",
      query: "Provide a day-by-day 7-day preparation schedule to boost my ATS score from 84% to 95%."
    },
    {
      title: "Technical Interview Prep",
      desc: "High-yield ECE / Edge AI questions",
      query: "What are the top 5 technical interview questions asked in Tier-1 campus interviews for Embedded & Edge AI roles?"
    }
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12 max-w-5xl mx-auto">
      {/* Top Header Card */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <AnimatedVoiceAssistantCore
            isListening={isListening}
            isGenerating={isLoading}
            onToggleListening={toggleMic}
            size="compact"
          />
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5 flex-wrap">
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200 flex items-center gap-1.5 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                <Cpu className="w-3.5 h-3.5" /> NVIDIA NIM • Llama 3.2 11B
              </span>
              <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
                Blink Core Active
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-950">AI Campus Career Intelligence Center</h1>
            <p className="text-xs text-slate-600 mt-1">
              Real-time LLM co-pilot with animated blinking neural core, trained on course credits and cutoffs.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-center md:self-center">
          <button
            onClick={() => {
              const nextMute = !voiceMuted;
              setVoiceMuted(nextMute);
              if (nextMute && typeof window !== 'undefined' && window.speechSynthesis) {
                window.speechSynthesis.cancel();
              }
            }}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 ${
              voiceMuted
                ? 'bg-rose-50 text-rose-700 border-rose-200'
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
            }`}
            title={voiceMuted ? "Unmute spoken replies" : "Mute spoken replies"}
          >
            {voiceMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{voiceMuted ? "Audio Muted" : "Audio On"}</span>
          </button>

          <button
            onClick={clearChat}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Chat</span>
          </button>
        </div>
      </div>

      {/* Quick Prompts Carousel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {quickPrompts.map((p, i) => (
          <button
            key={i}
            onClick={() => sendMessage(p.query)}
            disabled={isLoading}
            className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-xs text-left transition-colors group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-900 group-hover:text-emerald-800 mb-1">
                <span>{p.title}</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-[11px] text-slate-600 font-medium leading-relaxed">{p.desc}</p>
            </div>
            <span className="text-[10px] font-semibold text-emerald-800 mt-2">Ask Co-Pilot →</span>
          </button>
        ))}
      </div>

      {/* Main Conversation Stream */}
      <div className="rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col h-[540px] overflow-hidden">
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((m) => {
            const isUser = m.sender === 'user';
            return (
              <div
                key={m.id}
                className={`flex gap-3 sm:gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs mt-1">
                    <Bot className="w-5 h-5" />
                  </div>
                )}

                <div className={`max-w-[85%] sm:max-w-[75%] space-y-1.5 ${isUser ? 'items-end' : 'items-start'}`}>
                  <div className="flex items-center gap-2 px-1">
                    <span className="text-[11px] font-bold text-slate-600">
                      {isUser ? 'Aarav Sharma' : 'NVIDIA Llama 3.2'}
                    </span>
                    <span className="text-[10px] text-slate-400">{m.time}</span>
                  </div>

                  <div
                    className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed font-medium ${
                      isUser
                        ? 'bg-blue-600 text-white rounded-tr-xs shadow-xs'
                        : 'bg-slate-50 border border-slate-200 text-slate-800 rounded-tl-xs whitespace-pre-wrap'
                    }`}
                  >
                    {m.text}
                  </div>

                  {!isUser && (
                    <div className="flex items-center gap-2 pt-0.5 px-1">
                      <button
                        onClick={() => copyToClipboard(m.text, m.id)}
                        className="text-[11px] text-slate-400 hover:text-slate-700 font-semibold flex items-center gap-1"
                      >
                        {copiedId === m.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-600">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => speakText(m.text)}
                        className="text-[11px] text-slate-400 hover:text-blue-600 font-semibold flex items-center gap-1 ml-2"
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>Listen</span>
                      </button>
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-9 h-9 rounded-2xl bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 mt-1 font-black text-xs">
                    AS
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 sm:gap-4 items-start">
              <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Bot className="w-5 h-5 animate-pulse" />
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 rounded-tl-xs flex items-center gap-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-700 animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-emerald-700 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-emerald-700 animate-bounce [animation-delay:0.4s]" />
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  NVIDIA NIM Llama 3.2 is generating response...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Bottom Input Area */}
        <div className="p-4 border-t border-slate-200 bg-slate-50/70 space-y-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={toggleMic}
              className={`p-3 rounded-xl border transition-colors ${
                isListening
                  ? 'bg-rose-50 text-rose-700 border-rose-300 animate-pulse'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
              title={isListening ? "Stop listening" : "Speak question"}
            >
              {isListening ? <MicOff className="w-4 h-4 text-rose-600" /> : <Mic className="w-4 h-4 text-emerald-800" />}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask NVIDIA Llama 3.2 about campus drives, resume tailoring, skill gaps..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 font-medium focus:outline-none focus:border-emerald-700 shadow-2xs"
              disabled={isLoading}
            />

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs shadow-xs disabled:opacity-40 flex items-center gap-1.5 transition-colors"
            >
              <span>Ask AI</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 font-medium">
            <span>LLM Endpoint: NVIDIA Cloud Functions (meta/llama-3.2-11b-vision-instruct)</span>
            <span>Student Context Active • ECE (8.84 CGPA)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
