import React, { useState } from 'react';
import { 
  Flame, X, Sparkles, CheckCircle2, Shield, Gift, 
  ArrowRight, Award, Zap, Trophy, Calendar, Check, Star
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { gamificationData } from '../../data/mockData';

export function StreakModal({ isOpen, onClose, onNavigateToGamification }) {
  const [streakState, setStreakState] = useState(gamificationData);
  const [isClaimedToday, setIsClaimedToday] = useState(streakState.hasClaimedToday);
  const [claimedXp, setClaimedXp] = useState(0);

  if (!isOpen) return null;

  const triggerConfettiCelebration = () => {
    try {
      confetti({
        particleCount: 75,
        spread: 80,
        origin: { y: 0.55 },
        colors: ['#3b82f6', '#f59e0b', '#10b981', '#ec4899', '#6366f1']
      });
    } catch (e) {
      // Fallback
    }
  };

  const handleClaimToday = () => {
    if (isClaimedToday) return;
    setIsClaimedToday(true);
    setClaimedXp(prev => prev + 250);
    triggerConfettiCelebration();
  };

  const handleClaimQuest = (questId, questXp) => {
    setStreakState(prev => ({
      ...prev,
      dailyQuests: prev.dailyQuests.map(q => q.id === questId ? { ...q, claimed: true } : q)
    }));
    setClaimedXp(prev => prev + questXp);
    triggerConfettiCelebration();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-scaleUp"
        onClick={e => e.stopPropagation()}
      >
        {/* Header with Flame Banner */}
        <div className="relative p-6 bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 text-white overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none -mr-16 -mt-16" />
          
          <div className="flex items-start justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-lg">
                <Flame className="w-8 h-8 text-yellow-200 animate-bounce" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full border border-white/20">
                    Daily Habit Streak
                  </span>
                  <span className="text-xs font-extrabold bg-yellow-400 text-amber-950 px-2 py-0.5 rounded-full">
                    {streakState.streakMultiplier}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black mt-1">
                  {isClaimedToday ? streakState.streakDays + 1 : streakState.streakDays}-Day Career Streak! 🔥
                </h2>
                <p className="text-xs text-white/90 font-medium">
                  Practice daily to keep your placement streak alive and boost shortlist rankings.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Freeze Shield Pill */}
          <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs font-medium">
            <span className="flex items-center gap-1.5 text-white/90">
              <Shield className="w-4 h-4 text-emerald-300" />
              <span>1 Streak Freeze Active</span>
            </span>
            <span className="text-yellow-100 font-bold">
              Level {streakState.level}: {streakState.levelTitle} ({streakState.totalXp + claimedXp} XP)
            </span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-800">
          {/* 7-Day Weekly Streak Row */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-amber-500" />
                <span>This Week's Prep Cadence</span>
              </h3>
              <span className="text-xs text-emerald-700 font-bold">
                {isClaimedToday ? "7/7 Completed!" : "6/7 Completed"}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {streakState.weeklyStreak.map((d, i) => {
                const isSunToday = d.isToday;
                const isDone = d.status === 'completed' || (isSunToday && isClaimedToday);
                return (
                  <div
                    key={i}
                    className={`p-2.5 rounded-2xl text-center border transition-all flex flex-col items-center justify-between ${
                      isDone
                        ? 'bg-amber-50 border-amber-300 shadow-2xs'
                        : isSunToday
                        ? 'bg-gradient-to-b from-amber-100 to-orange-100 border-amber-400 ring-2 ring-amber-400/50'
                        : 'bg-slate-50 border-slate-200 opacity-60'
                    }`}
                  >
                    <span className="text-[10px] font-bold text-slate-500">{d.day}</span>
                    <div className="my-1.5">
                      {isDone ? (
                        <div className="w-7 h-7 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                      ) : isSunToday ? (
                        <div className="w-7 h-7 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-xs animate-pulse shadow-xs">
                          <Gift className="w-4 h-4" />
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-400 flex items-center justify-center font-bold text-xs">
                          {d.dayNum}
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] font-extrabold text-amber-900">+{d.xp}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Claim Today's Milestone Reward Box */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-md shrink-0">
                <Gift className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="text-xs font-bold text-amber-900">Day 7 Streak Completion Prize</div>
                <div className="text-sm font-black text-slate-900">+250 XP & 1 Free AI Interview Session</div>
              </div>
            </div>

            <button
              onClick={handleClaimToday}
              disabled={isClaimedToday}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 shrink-0 ${
                isClaimedToday
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 cursor-default'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg shadow-orange-500/30 hover:scale-105 active:scale-95'
              }`}
            >
              {isClaimedToday ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Reward Claimed! ✓</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Claim Daily Reward</span>
                </>
              )}
            </button>
          </div>

          {/* Daily Quests List */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-blue-600" />
                <span>Today's Career Quests</span>
              </h3>
              <span className="text-[11px] text-blue-600 font-bold">Earn bonus XP today</span>
            </div>

            <div className="space-y-2">
              {streakState.dailyQuests.map((q) => (
                <div
                  key={q.id}
                  className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${q.completed ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                    <span className="font-bold text-slate-800 truncate">{q.title}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                      +{q.xp} XP
                    </span>

                    {q.completed ? (
                      q.claimed ? (
                        <span className="text-[10px] text-slate-400 font-semibold px-2 py-1">Claimed ✓</span>
                      ) : (
                        <button
                          onClick={() => handleClaimQuest(q.id, q.xp)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] shadow-xs"
                        >
                          Claim
                        </button>
                      )
                    ) : (
                      <span className="text-[10px] text-slate-400 font-medium">{q.current}/{q.max}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-medium">
            Reset occurs at 12:00 AM midnight
          </span>
          <button
            onClick={() => {
              onClose();
              if (onNavigateToGamification) onNavigateToGamification();
            }}
            className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs border border-slate-200 transition-colors flex items-center gap-1.5 shadow-2xs"
          >
            <span>Open Full Gamification Hub</span>
            <ArrowRight className="w-3.5 h-3.5 text-blue-600" />
          </button>
        </div>
      </div>
    </div>
  );
}
