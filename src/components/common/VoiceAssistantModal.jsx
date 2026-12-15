import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, MicOff, Volume2, VolumeX, Sparkles, X, 
  Bot, ArrowRight, Compass, Flame, Briefcase, 
  CheckCircle2, RefreshCw, Send, Radio, Loader2, Cpu, Play, Pause
} from 'lucide-react';
import { studentProfile, opportunitiesData, gamificationData } from '../../data/mockData';
import { askVoiceAssistant } from '../../services/nvidiaAIService';
import { AnimatedVoiceAssistantCore } from './AnimatedVoiceAssistantCore';

export function VoiceAssistantModal({ isOpen, onClose, onNavigate }) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [voiceMuted, setVoiceMuted] = useState(false);
  const [isPlayingStudioTour, setIsPlayingStudioTour] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [responseMessage, setResponseMessage] = useState(
    `Welcome to Campus Pilot! 👋 I'm Bunty, your AI career agent powered by NVIDIA. Ask me about your campus placement drives, internships, ATS resume score, or say where you want to navigate.`
  );
  const [suggestedActions, setSuggestedActions] = useState([
    { label: "View Best Matches", action: "opportunities" },
    { label: "Check ATS Score", action: "ats_analyzer" },
    { label: "Claim Streak XP", action: "gamification" }
  ]);
  const [selectedVoiceQuery, setSelectedVoiceQuery] = useState(null);

  const recognitionRef = useRef(null);
  const studioAudioRef = useRef(null);

  // Automatically speak the welcome instruction when the voice modal is opened
  useEffect(() => {
    if (isOpen) {
      const welcomeInstruction = "Welcome to Campus Pilot! I am Bunty, your AI career operating agent powered by NVIDIA. Ask me about your campus placement drives, internships, ATS resume score, or say where you want to navigate.";
      setResponseMessage(welcomeInstruction);
      setTranscript('');
      const timer = setTimeout(() => {
        speakText(welcomeInstruction);
      }, 350);
      return () => clearTimeout(timer);
    } else {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
      if (studioAudioRef.current) {
        studioAudioRef.current.pause();
        setIsPlayingStudioTour(false);
      }
    }
  }, [isOpen]);

  // Initialize Speech Recognition if supported
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
          setIsListening(true);
        };

        recognition.onresult = (event) => {
          const current = event.resultIndex;
          const text = event.results[current][0].transcript;
          setTranscript(text);
          if (event.results[current].isFinal) {
            handleVoiceQuery(text);
          }
        };

        recognition.onerror = () => {
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Text to speech helper with Bunty Indian English voice tuning
  const speakText = (text) => {
    if (voiceMuted || typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      if (studioAudioRef.current) {
        studioAudioRef.current.pause();
        setIsPlayingStudioTour(false);
      }
      const plainText = text.replace(/[*#_`]/g, '');
      const utterance = new SpeechSynthesisUtterance(plainText);
      
      // Auto-select Bunty Indian English voice
      const voices = window.speechSynthesis.getVoices() || [];
      const indianVoice = voices.find(v => 
        (v.lang && (v.lang === 'en-IN' || v.lang.startsWith('en-IN') || v.lang.includes('IN'))) ||
        v.name.toLowerCase().includes('india') ||
        v.name.toLowerCase().includes('prabhat') ||
        v.name.toLowerCase().includes('ravi') ||
        v.name.toLowerCase().includes('neerja')
      );
      if (indianVoice) {
        utterance.voice = indianVoice;
      }
      utterance.rate = 1.02;
      utterance.pitch = 1.05; // Bunty youthful, confident tone
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      setIsSpeaking(false);
    }
  };

  const toggleBuntyStudioTour = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    const audio = studioAudioRef.current;
    if (!audio) return;
    if (isPlayingStudioTour) {
      audio.pause();
      setIsPlayingStudioTour(false);
      setIsSpeaking(false);
    } else {
      audio.currentTime = 0;
      audio.play().then(() => {
        setIsPlayingStudioTour(true);
        setIsSpeaking(true);
      }).catch(err => {
        console.error("Studio audio playback error:", err);
      });
    }
  };

  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
    } else {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
      setTranscript('');
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          simulateVoiceInput("What opportunities match my profile best?");
        }
      } else {
        // Fallback for browsers without Web Speech API
        simulateVoiceInput("Recommend top campus placement drives for me");
      }
    }
  };

  const simulateVoiceInput = (sampleQuery) => {
    setIsListening(true);
    setTranscript("Listening...");
    setTimeout(() => {
      setTranscript(sampleQuery);
      setIsListening(false);
      handleVoiceQuery(sampleQuery);
    }, 1200);
  };

  const handleVoiceQuery = async (queryText) => {
    setIsGenerating(true);
    setResponseMessage("Consulting NVIDIA NIM Llama 3.2 career intelligence model...");
    try {
      const res = await askVoiceAssistant(queryText);
      setResponseMessage(res.speechText);
      setSuggestedActions(res.suggestedActions);
      speakText(res.speechText);
    } catch (err) {
      console.error("Voice assistant query error:", err);
      const fallbackMsg = "I've analyzed your ECE background. Your top match is the NVIDIA Labs AI Research Intern and Google DeepMind campus drive on Oct 18.";
      setResponseMessage(fallbackMsg);
      speakText(fallbackMsg);
    } finally {
      setIsGenerating(false);
    }
  };

  const presetQueries = [
    "Welcome to Campus Pilot: What are my top opportunities?",
    "What campus drives match my CGPA best?",
    "How can I improve my ATS resume score to 95%?",
    "Recommend internships at NVIDIA and Google",
    "Explain my 7-day preparation streak and XP",
    "Start an AI Voice Mock Interview session"
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-md animate-fadeIn">
      <div 
        className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-scaleUp text-slate-800"
        onClick={e => e.stopPropagation()}
      >
        <audio 
          ref={studioAudioRef} 
          src="/audio/campus_pilot_bunty_narration.mp3" 
          onEnded={() => {
            setIsPlayingStudioTour(false);
            setIsSpeaking(false);
          }} 
        />

        {/* Top Header */}
        <div className="p-5 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-md">
              <Bot className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-extrabold text-sm text-slate-900">Voice assistant</h3>
              </div>
              <p className="text-xs text-slate-600">Bunty · English (India)</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                const nextMute = !voiceMuted;
                setVoiceMuted(nextMute);
                if (nextMute && typeof window !== 'undefined' && window.speechSynthesis) {
                  window.speechSynthesis.cancel();
                  setIsSpeaking(false);
                } else if (!nextMute) {
                  speakText(responseMessage);
                }
              }}
              className={`p-2 rounded-xl border transition-colors ${
                voiceMuted
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : 'bg-blue-50 text-blue-700 border-blue-200'
              }`}
              title={voiceMuted ? "Unmute Voice Audio" : "Mute Voice Audio"}
            >
              {voiceMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              aria-label="Close voice assistant" className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Animated Voice Assistant AI Core with Realistic Eye Blinking and Soundwaves */}
        <div className="p-6 bg-slate-50 border border-slate-200 text-center flex flex-col items-center justify-center border-b border-slate-100 relative overflow-hidden">
          <AnimatedVoiceAssistantCore
            isListening={isListening}
            isSpeaking={isSpeaking}
            isGenerating={isGenerating}
            voiceMuted={voiceMuted}
            onToggleListening={toggleListening}
            onToggleMute={() => {
              const nextMute = !voiceMuted;
              setVoiceMuted(nextMute);
              if (nextMute && typeof window !== 'undefined' && window.speechSynthesis) {
                window.speechSynthesis.cancel();
                setIsSpeaking(false);
              }
            }}
            size="large"
          />

          {transcript && (
            <div className="mt-3 px-4 py-2 rounded-2xl bg-white border border-slate-200 shadow-xs max-w-lg text-xs font-semibold text-slate-700 italic animate-fadeIn">
              "{transcript}"
            </div>
          )}
        </div>

        {/* AI Spoken Response Card */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Bunty HD Studio Voice Narration Banner */}
          <div className="flex flex-wrap gap-2 items-center justify-between text-sm">
            <span>Campus audio tour</span>
            <button
              onClick={toggleBuntyStudioTour}
              className="px-3 py-1.5 rounded-xl bg-white text-blue-700 hover:bg-blue-50 font-extrabold text-xs shadow-xs transition-transform hover:scale-105 active:scale-95 flex items-center gap-1.5 shrink-0"
            >
              {isPlayingStudioTour ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlayingStudioTour ? "Pause Narration" : "Play Bunty Tour"}</span>
            </button>
          </div>

          <details className="text-sm">
            <summary>How to use voice commands</summary>
            <p className="mt-2">Tap the microphone and say “Open campus drives” or “Check ATS”. You can also ask about your skills and placement cutoffs. Use the speaker button to mute spoken answers.</p>
          </details>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Voice Agent Suggestion</span>
              </span>
              <button
                onClick={() => speakText(responseMessage)}
                className="text-xs text-slate-500 hover:text-blue-600 font-bold flex items-center gap-1"
                title="Repeat spoken answer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Listen Again</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              {responseMessage}
            </p>

            {/* Suggested Action Buttons from Voice */}
            {suggestedActions.length > 0 && (
              <div className="pt-2 flex flex-wrap items-center gap-2">
                {suggestedActions.map((act, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      onClose();
                      onNavigate(act.action);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5 hover:scale-105 active:scale-95"
                  >
                    <span>{act.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Voice Suggestion Pills */}
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2.5">
              Popular Voice Queries & Career Suggestions:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {presetQueries.map((query, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setTranscript(query);
                    handleVoiceQuery(query);
                  }}
                  className="p-3 rounded-xl bg-white hover:bg-blue-50/60 border border-slate-200 hover:border-blue-300 text-left text-xs font-bold text-slate-700 hover:text-blue-700 transition-all flex items-center justify-between gap-2 shadow-2xs group"
                >
                  <span className="truncate">{query}</span>
                  <Mic className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500 font-medium">
          <span>Voice controls</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white hover:bg-slate-200 text-slate-800 font-bold border border-slate-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
