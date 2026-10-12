import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, Pause, Volume2, VolumeX, Sparkles, Download, 
  RotateCcw, ChevronDown, ChevronUp, Bot, Radio, Zap
} from 'lucide-react';

export function BuntyVoiceTourPlayer({ 
  className = "", 
  variant = "full", // "full" | "compact" | "banner"
  autoPlay = false 
}) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [audioSource, setAudioSource] = useState('/audio/campus_pilot_bunty_narration.mp3');

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    if (autoPlay) {
      audio.play().catch(() => {
        // Autoplay policy prevented playback, user interaction required
      });
    }

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, [audioSource, autoPlay]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(err => console.error("Audio playback error:", err));
    }
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    const seekTime = parseFloat(e.target.value);
    audio.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  const cycleSpeed = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const rates = [1, 1.25, 1.5];
    const nextIdx = (rates.indexOf(playbackRate) + 1) % rates.length;
    const nextRate = rates[nextIdx];
    audio.playbackRate = nextRate;
    setPlaybackRate(nextRate);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const restartAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.play();
  };

  const formatTime = (secs) => {
    if (isNaN(secs)) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (variant === "compact") {
    return (
      <div className={`inline-flex items-center gap-2 p-1.5 pr-3 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm ${className}`}>
        <audio ref={audioRef} src={audioSource} preload="metadata" />
        <button
          onClick={togglePlay}
          className="w-8 h-8 rounded-xl bg-emerald-800 text-white flex items-center justify-center hover:scale-105 transition-transform shadow-xs"
          title={isPlaying ? "Pause Bunty Voice" : "Listen to Bunty (AI Voice Tour)"}
          aria-label={isPlaying ? "Pause Bunty Voice" : "Listen to Bunty"}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </button>
        <div className="flex flex-col text-left">
          <span className="text-[11px] font-bold text-slate-800 flex items-center gap-1">
            <Radio className={`w-2.5 h-2.5 text-blue-600 ${isPlaying ? 'animate-pulse' : ''}`} />
            Bunty AI Voice Tour
          </span>
          <span className="text-[9px] text-slate-500 font-medium">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full max-w-3xl rounded-3xl bg-white/95 backdrop-blur-xl border border-blue-200/80 shadow-xl overflow-hidden transition-all text-slate-800 ${className}`}>
      <audio ref={audioRef} src={audioSource} preload="metadata" />

      {/* Header Bar */}
      <div className="p-4 sm:p-5 bg-slate-50 border border-slate-200 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-inner">
              <Bot className="w-6 h-6 animate-pulse" />
            </div>
            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-indigo-700 animate-ping" />
            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-indigo-700" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-base sm:text-lg tracking-tight">Bunty — Voice of CampusPilot</h3>
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-black uppercase tracking-wider backdrop-blur-xs">
                AI Voice Agent
              </span>
            </div>
            <p className="text-xs text-blue-100 font-medium">
              Studio-Quality AI Narration • Natural Indian English Accent • Neutral, Inspiring Tone
            </p>
          </div>
        </div>

        {/* Audio Track Selector & Download */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={() => {
              const next = audioSource.includes('narration') 
                ? '/audio/bunty_welcome.mp3' 
                : '/audio/campus_pilot_bunty_narration.mp3';
              setAudioSource(next);
              setIsPlaying(false);
              setCurrentTime(0);
            }}
            className="px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-[11px] font-bold transition-all flex items-center gap-1.5"
            title="Switch between Full Product Tour and Quick Welcome"
          >
            <Sparkles className="w-3 h-3 text-cyan-200" />
            <span>{audioSource.includes('narration') ? "Switch to Short Intro" : "Switch to Full Tour"}</span>
          </button>

          <a
            href={audioSource}
            download={audioSource.split('/').pop()}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white transition-all"
            title="Download Studio Narration MP3"
          >
            <Download className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Main Interactive Player Controls */}
      <div className="p-5 sm:p-6 bg-gradient-to-b from-blue-50/40 via-white to-white space-y-4">
        {/* Animated Soundwave Frequency Visualizer */}
        <div className="flex items-center justify-center gap-1.5 h-12 py-1 px-4 bg-slate-50/80 rounded-2xl border border-slate-200/80">
          {[
            { h: '24px', hPlay: '38px', d: '0ms' },
            { h: '16px', hPlay: '44px', d: '150ms' },
            { h: '32px', hPlay: '28px', d: '300ms' },
            { h: '20px', hPlay: '42px', d: '75ms' },
            { h: '40px', hPlay: '32px', d: '220ms' },
            { h: '28px', hPlay: '46px', d: '120ms' },
            { h: '18px', hPlay: '36px', d: '350ms' },
            { h: '34px', hPlay: '48px', d: '180ms' },
            { h: '22px', hPlay: '26px', d: '90ms' },
            { h: '38px', hPlay: '44px', d: '270ms' },
            { h: '26px', hPlay: '34px', d: '160ms' },
            { h: '16px', hPlay: '40px', d: '310ms' },
            { h: '30px', hPlay: '48px', d: '40ms' },
            { h: '24px', hPlay: '28px', d: '210ms' },
            { h: '36px', hPlay: '42px', d: '130ms' },
            { h: '18px', hPlay: '32px', d: '290ms' },
          ].map((bar, i) => (
            <div
              key={i}
              className={`w-1 sm:w-1.5 rounded-full transition-all duration-300 ${
                isPlaying 
                  ? 'bg-gradient-to-t from-blue-600 via-indigo-600 to-cyan-500 animate-pulse' 
                  : 'bg-slate-300'
              }`}
              style={{
                height: isPlaying ? bar.hPlay : bar.h,
                animationDelay: bar.d
              }}
            />
          ))}
        </div>

        {/* Timeline Slider & Time readout */}
        <div className="space-y-1.5">
          <input
            type="range"
            min="0"
            max={duration || 100}
            step="0.1"
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            aria-label="Audio scrubber"
          />
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>{formatTime(currentTime)}</span>
            <span className="text-[11px] font-semibold text-slate-400">
              {audioSource.includes('narration') ? "Comprehensive Product Overview" : "Welcome Greeting"}
            </span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Buttons Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">
            <button
              onClick={restartAudio}
              className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-colors"
              title="Restart from beginning"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={togglePlay}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-500 text-white font-extrabold text-sm shadow-md shadow-blue-500/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              aria-label={isPlaying ? "Pause audio narration" : "Play audio narration"}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Pause Narration</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 ml-0.5" />
                  <span>Play Bunty's Voice Tour</span>
                </>
              )}
            </button>

            <button
              onClick={cycleSpeed}
              className="px-3 py-2 rounded-xl border border-slate-200 text-slate-700 font-extrabold text-xs hover:border-blue-300 hover:bg-blue-50/50 transition-colors"
              title="Change speaking speed"
            >
              {playbackRate}x
            </button>

            <button
              onClick={toggleMute}
              className={`p-2.5 rounded-xl border transition-colors ${
                isMuted 
                  ? 'bg-rose-50 border-rose-200 text-rose-600' 
                  : 'border-slate-200 text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
              title={isMuted ? "Unmute audio" : "Mute audio"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

          <button
            onClick={() => setShowTranscript(!showTranscript)}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <span>{showTranscript ? "Hide Script" : "Read Full Script"}</span>
            {showTranscript ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Collapsible Transcript with Keywords Highlighted */}
        {showTranscript && (
          <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-3 leading-relaxed animate-fadeIn max-h-72 overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <span className="font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Official Voiceover Script (Bunty AI Agent)</span>
              </span>
              <span className="text-[10px] text-slate-500 font-semibold">
                Voice Model: en-IN Natural Neural
              </span>
            </div>

            <p>
              "Hello everyone, and a warm welcome! Welcome to <strong className="text-blue-700 font-bold bg-blue-50 px-1 py-0.5 rounded">CampusPilot</strong> — your intelligent, <strong className="text-indigo-700 font-bold bg-indigo-50 px-1 py-0.5 rounded">AI-powered</strong> campus opportunity agent."
            </p>

            <p>
              "Whether you are an ambitious student aiming for your dream company, a university placement cell, a recruiter scouting top talent, or an esteemed hackathon jury member — I am Bunty, your AI assistant, and I am thrilled to show you how CampusPilot transforms career discovery."
            </p>

            <p>
              "Every academic year, students face a critical challenge. <strong className="text-blue-700 font-bold bg-blue-50 px-1 py-0.5 rounded">Opportunities</strong> are everywhere, yet high-value campus placement drives, premium <strong className="text-cyan-700 font-bold bg-cyan-50 px-1 py-0.5 rounded">internships</strong>, global <strong className="text-purple-700 font-bold bg-purple-50 px-1 py-0.5 rounded">hackathons</strong>, and research fellowships remain scattered across messy noticeboards, buried emails, and chaotic chat groups. Brilliant students miss application deadlines simply because they didn't know in time. Worse yet, they discover eligibility criteria too late to prepare effectively."
            </p>

            <p>
              "CampusPilot changes the game. Our core principle is simple: <em>Don't search for opportunities. Let AI find your opportunities for you.</em>"
            </p>

            <p>
              "Here is how CampusPilot empowers you today:
              <br />• <strong>Autonomous Opportunity Discovery:</strong> Over 30 live opportunities across 8 dedicated tracks with real-time academic filtering.
              <br />• <strong>AI-Powered Deep Matching:</strong> Instant Why-Match scores analyzing your CGPA, branch, and technical skills.
              <br />• <strong>Instant ATS Resume Intelligence:</strong> Upload your resume for keyword gap analysis and concrete line-by-line fixes.
              <br />• <strong>AI Mock Interview Preparation:</strong> Tailored technical & behavioral interview practice with instant feedback.
              <br />• <strong>Sustained Career Growth:</strong> Daily preparation streaks, skill quests, and cloud-synced application tracking."
            </p>

            <p>
              "With CampusPilot, <strong className="text-emerald-700 font-bold bg-emerald-50 px-1 py-0.5 rounded">career growth</strong> is no longer left to chance. Step into the future of campus recruiting. Explore the live opportunities, test your resume, and begin your journey today. Welcome aboard CampusPilot — where your ambition meets intelligent opportunity!"
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
