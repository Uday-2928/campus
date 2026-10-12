import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, MicOff, Volume2, VolumeX, Sparkles, 
  Radio, Cpu, Loader2, Zap, Circle
} from 'lucide-react';

/**
 * AnimatedVoiceAssistantCore
 * A dedicated animated AI Voice Assistant character component featuring:
 * - Natural lifelike eye blinking with expressive states (Listening, Thinking, Speaking, Idle)
 * - Dynamic sound wave mouth equalizer
 * - 3D orbital gyroscope rings & pulsing audio ripples
 * - Blinking status beacon & interactive tap-to-talk
 */
export function AnimatedVoiceAssistantCore({
  isListening = false,
  isSpeaking = false,
  isGenerating = false,
  voiceMuted = false,
  onToggleListening,
  onToggleMute,
  size = "large", // "large" | "medium" | "compact"
  statusText,
  modelName = "NVIDIA NIM • Llama 3.2"
}) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [pupilPosition, setPupilPosition] = useState({ x: 0, y: 0 });
  const [equalizerHeights, setEqualizerHeights] = useState([35, 65, 90, 50, 85, 45, 95, 60, 40]);

  // Periodic natural eye blinking cycle
  useEffect(() => {
    let blinkTimeout;
    const blinkInterval = setInterval(() => {
      // Trigger blink
      setIsBlinking(true);

      // Random chance of quick double-blink
      const isDoubleBlink = Math.random() > 0.65;

      blinkTimeout = setTimeout(() => {
        setIsBlinking(false);

        if (isDoubleBlink) {
          setTimeout(() => {
            setIsBlinking(true);
            setTimeout(() => {
              setIsBlinking(false);
            }, 120);
          }, 90);
        }
      }, 140);
    }, isGenerating ? 1400 : 3400); // Blink faster when thinking

    return () => {
      clearInterval(blinkInterval);
      clearTimeout(blinkTimeout);
    };
  }, [isGenerating]);

  // Subtle natural pupil eye-tracking movement when idle
  useEffect(() => {
    if (isListening) {
      setPupilPosition({ x: 0, y: 0 }); // Lock forward focus when listening
      return;
    }

    const glanceInterval = setInterval(() => {
      const offsetX = (Math.random() - 0.5) * 6; // -3px to +3px
      const offsetY = (Math.random() - 0.5) * 4; // -2px to +2px
      setPupilPosition({ x: offsetX, y: offsetY });
    }, 2800);

    return () => clearInterval(glanceInterval);
  }, [isListening]);

  // Soundwave / Equalizer animation for speaking or listening
  useEffect(() => {
    if (!isSpeaking && !isListening && !isGenerating) {
      setEqualizerHeights([15, 20, 25, 20, 28, 20, 24, 18, 15]);
      return;
    }

    const eqInterval = setInterval(() => {
      setEqualizerHeights(prev => 
        prev.map(() => Math.floor(Math.random() * 75) + 25)
      );
    }, 120);

    return () => clearInterval(eqInterval);
  }, [isSpeaking, isListening, isGenerating]);

  // Dimension presets
  const sizeStyles = {
    compact: {
      container: "w-36 h-36",
      face: "w-28 h-28",
      eyeWidth: "w-4",
      eyeHeight: "h-7",
      pupilSize: "w-2 h-2",
      mouthWidth: "w-16 h-4",
      ring1: "w-32 h-32",
      ring2: "w-36 h-36",
    },
    medium: {
      container: "w-48 h-48",
      face: "w-36 h-36",
      eyeWidth: "w-6",
      eyeHeight: "h-10",
      pupilSize: "w-3 h-3",
      mouthWidth: "w-24 h-6",
      ring1: "w-44 h-44",
      ring2: "w-48 h-48",
    },
    large: {
      container: "w-64 h-64",
      face: "w-48 h-48",
      eyeWidth: "w-8",
      eyeHeight: "h-14",
      pupilSize: "w-4 h-4",
      mouthWidth: "w-32 h-8",
      ring1: "w-56 h-56",
      ring2: "w-64 h-64",
    }
  }[size] || sizeStyles.large;

  // Determine current active emotion/glow color palette
  const getThemeGlow = () => {
    if (isListening) {
      return {
        accent: "from-emerald-600 to-emerald-800",
        eyeGlow: "shadow-[0_0_20px_#10b981]",
        eyeBg: "bg-slate-950",
        border: "border-emerald-500/60 ring-2 ring-emerald-400",
        badge: "bg-emerald-100 text-emerald-800 border-emerald-300",
        dotColor: "bg-emerald-600",
        stateLabel: "LISTENING..."
      };
    }
    if (isGenerating) {
      return {
        accent: "from-emerald-700 to-slate-900",
        eyeGlow: "shadow-[0_0_20px_#10b981]",
        eyeBg: "bg-slate-950",
        border: "border-emerald-500/60 ring-2 ring-emerald-400",
        badge: "bg-emerald-100 text-emerald-800 border-emerald-300",
        dotColor: "bg-emerald-700",
        stateLabel: "THINKING (NVIDIA NIM)..."
      };
    }
    if (isSpeaking) {
      return {
        accent: "from-emerald-600 to-cyan-500",
        eyeGlow: "shadow-[0_0_22px_#38bdf8]",
        eyeBg: "bg-slate-950",
        border: "border-emerald-500/60 ring-2 ring-emerald-400",
        badge: "bg-emerald-100 text-emerald-800 border-emerald-300",
        dotColor: "bg-emerald-600",
        stateLabel: "SPEAKING..."
      };
    }
    return {
      accent: "from-slate-800 to-slate-900",
      eyeGlow: "shadow-[0_0_15px_#38bdf8]",
      eyeBg: "bg-slate-950",
      border: "border-slate-200 ring-2 ring-slate-100",
      badge: "bg-emerald-50 text-emerald-700 border-emerald-300",
      dotColor: "bg-emerald-500",
      stateLabel: "ONLINE • READY"
    };
  };

  const theme = getThemeGlow();

  return (
    <div className="flex flex-col items-center justify-center select-none py-2">
      {/* Blinking Live Beacon Pill */}
      <div className="mb-3 flex items-center gap-2">
        <div className={`px-3 py-1 rounded-full text-[10px] font-black border flex items-center gap-1.5 shadow-2xs transition-all ${theme.badge}`}>
          {/* Blinking LED Light */}
          <span className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${theme.dotColor}`} />
            <span className={`relative inline-flex rounded-full h-2 w-2 ${theme.dotColor}`} />
          </span>
          <span className="tracking-wider uppercase">{theme.stateLabel}</span>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold border border-slate-200 flex items-center gap-1">
          <Cpu className="w-3 h-3 text-blue-600" />
          <span>{modelName}</span>
        </span>
      </div>

      {/* Main Stage Container */}
      <div className={`relative ${sizeStyles.container} flex items-center justify-center group`}>
        {/* Pulsing Audio Waves (Radiating from core when active) */}
        {(isListening || isSpeaking || isGenerating) && (
          <>
            <div className={`absolute inset-0 rounded-full animate-ping opacity-25 ${
              isListening ? 'bg-rose-400' : isGenerating ? 'bg-purple-400' : 'bg-cyan-400'
            }`} style={{ animationDuration: '2s' }} />
            <div className={`absolute -inset-4 rounded-full animate-pulse opacity-20 ${
              isListening ? 'bg-rose-500' : isGenerating ? 'bg-purple-500' : 'bg-blue-500'
            }`} style={{ animationDuration: '3s' }} />
          </>
        )}

        {/* Outer Orbital Gyro Ring 1 (Dotted, rotating clockwise) */}
        <div 
          className={`absolute ${sizeStyles.ring2} rounded-full border border-dashed border-slate-300/80 pointer-events-none transition-transform duration-1000 animate-spin`}
          style={{ animationDuration: isListening ? '8s' : isSpeaking ? '10s' : '20s' }}
        >
          {/* Orbital Satellite Node with blinking light */}
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white border-2 border-blue-500 shadow-md flex items-center justify-center">
            <div className={`w-1 h-1 rounded-full ${theme.dotColor} animate-ping`} />
          </div>
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-slate-400" />
        </div>

        {/* Inner Gyro Ring 2 (Smooth gradient, rotating counter-clockwise) */}
        <div 
          className={`absolute ${sizeStyles.ring1} rounded-full border border-blue-400/30 pointer-events-none transition-all duration-700 animate-spin`}
          style={{ 
            animationDuration: isListening ? '12s' : '26s',
            animationDirection: 'reverse' 
          }}
        >
          <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-sm" />
        </div>

        {/* The Animated Robotic AI Face Chassis */}
        <div 
          onClick={onToggleListening}
          className={`
            relative z-20 ${sizeStyles.face} rounded-[2.5rem] 
            bg-slate-950 
            border-2 ${theme.border} shadow-2xl 
            flex flex-col items-center justify-center p-4 
            cursor-pointer transition-all duration-300 
            hover:scale-105 active:scale-95 group-hover:shadow-blue-500/20
          `}
          title={isListening ? "Tap to stop listening" : "Tap to speak with AI"}
        >
          {/* Sleek Glass Curved Reflection Highlight on Visor */}
          <div className="absolute top-1 inset-x-4 h-6 rounded-t-2xl bg-white/20" />

          {/* EYES CONTAINER WITH NATURAL REALISTIC BLINK ANIMATION */}
          <div className="flex items-center justify-center gap-5 sm:gap-7 my-auto pt-2">
            {/* LEFT EYE */}
            <div className="relative flex items-center justify-center">
              <div 
                className={`
                  ${sizeStyles.eyeWidth} ${sizeStyles.eyeHeight} 
                  rounded-full ${theme.eyeBg} ${theme.eyeGlow} 
                  transition-all duration-100 ease-in-out relative overflow-hidden
                  ${isBlinking ? 'scale-y-[0.06] opacity-40' : 'scale-y-100 opacity-100'}
                  ${isSpeaking ? 'rounded-b-none' : ''}
                `}
                style={{
                  transformOrigin: 'center center',
                  boxShadow: isSpeaking 
                    ? '0 0 24px rgba(56, 189, 248, 0.9), inset 0 0 8px rgba(255, 255, 255, 0.8)' 
                    : isListening
                    ? '0 0 24px rgba(244, 63, 94, 0.9), inset 0 0 8px rgba(255, 255, 255, 0.8)'
                    : '0 0 16px rgba(56, 189, 248, 0.7), inset 0 0 6px rgba(255, 255, 255, 0.6)'
                }}
              >
                {/* Pupil with movement offset */}
                {!isBlinking && (
                  <div 
                    className={`absolute inset-0 m-auto ${sizeStyles.pupilSize} rounded-full bg-white shadow-xs transition-transform duration-300`}
                    style={{
                      transform: `translate(${pupilPosition.x}px, ${pupilPosition.y}px)`
                    }}
                  >
                    <div className="absolute top-0.5 right-0.5 w-1 h-1 rounded-full bg-cyan-200" />
                  </div>
                )}
                {/* Scanline texture */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent opacity-50" />
              </div>
            </div>

            {/* RIGHT EYE */}
            <div className="relative flex items-center justify-center">
              <div 
                className={`
                  ${sizeStyles.eyeWidth} ${sizeStyles.eyeHeight} 
                  rounded-full ${theme.eyeBg} ${theme.eyeGlow} 
                  transition-all duration-100 ease-in-out relative overflow-hidden
                  ${isBlinking ? 'scale-y-[0.06] opacity-40' : 'scale-y-100 opacity-100'}
                  ${isSpeaking ? 'rounded-b-none' : ''}
                `}
                style={{
                  transformOrigin: 'center center',
                  boxShadow: isSpeaking 
                    ? '0 0 24px rgba(56, 189, 248, 0.9), inset 0 0 8px rgba(255, 255, 255, 0.8)' 
                    : isListening
                    ? '0 0 24px rgba(244, 63, 94, 0.9), inset 0 0 8px rgba(255, 255, 255, 0.8)'
                    : '0 0 16px rgba(56, 189, 248, 0.7), inset 0 0 6px rgba(255, 255, 255, 0.6)'
                }}
              >
                {/* Pupil with movement offset */}
                {!isBlinking && (
                  <div 
                    className={`absolute inset-0 m-auto ${sizeStyles.pupilSize} rounded-full bg-white shadow-xs transition-transform duration-300`}
                    style={{
                      transform: `translate(${pupilPosition.x}px, ${pupilPosition.y}px)`
                    }}
                  >
                    <div className="absolute top-0.5 right-0.5 w-1 h-1 rounded-full bg-cyan-200" />
                  </div>
                )}
                {/* Scanline texture */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent opacity-50" />
              </div>
            </div>
          </div>

          {/* DYNAMIC SOUNDWAVE EQUALIZER MOUTH */}
          <div className={`${sizeStyles.mouthWidth} flex items-center justify-center gap-1 mb-2 px-2`}>
            {equalizerHeights.map((h, i) => (
              <span
                key={i}
                className={`rounded-full transition-all duration-150 ${
                  isListening
                    ? 'bg-rose-400 shadow-[0_0_8px_#f43f5e]'
                    : isGenerating
                    ? 'bg-purple-400 shadow-[0_0_8px_#c084fc]'
                    : isSpeaking
                    ? 'bg-cyan-300 shadow-[0_0_10px_#38bdf8]'
                    : 'bg-blue-500/40'
                }`}
                style={{
                  width: '3px',
                  height: `${isListening || isSpeaking || isGenerating ? h : 16}%`,
                  minHeight: '3px',
                  maxHeight: '100%'
                }}
              />
            ))}
          </div>

          {/* Center Micro Badge / Interactive Indicator */}
          <div className="absolute -bottom-3 inset-x-0 flex justify-center">
            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-wider uppercase text-white shadow-md transition-all flex items-center gap-1 ${
              isListening ? 'bg-rose-600 animate-bounce' : 'bg-slate-800 border border-slate-700'
            }`}>
              {isListening ? (
                <>
                  <MicOff className="w-2.5 h-2.5" /> Tap to Stop
                </>
              ) : (
                <>
                  <Mic className="w-2.5 h-2.5 text-cyan-400" /> Tap to Speak
                </>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Audio Status Caption */}
      <p className="text-xs font-bold text-slate-600 mt-4 text-center max-w-sm">
        {statusText ? (
          statusText
        ) : isListening ? (
          <span className="text-rose-600 font-extrabold flex items-center justify-center gap-1.5 animate-pulse">
            <Radio className="w-3.5 h-3.5" /> Listening to your microphone...
          </span>
        ) : isGenerating ? (
          <span className="text-purple-600 font-extrabold flex items-center justify-center gap-1.5 animate-pulse">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> NVIDIA NIM is synthesizing response...
          </span>
        ) : isSpeaking ? (
          <span className="text-blue-600 font-extrabold flex items-center justify-center gap-1.5 animate-pulse">
            <Volume2 className="w-3.5 h-3.5" /> Spoken recommendation reading aloud...
          </span>
        ) : (
          <span className="text-slate-500">
            Interactive AI Core: Blink enabled. Tap visor or microphone to speak.
          </span>
        )}
      </p>
    </div>
  );
}
