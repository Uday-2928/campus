import React, { useState } from 'react';
import {
  Flame, Trophy, Award, Zap, Shield, Gift,
  Sparkles, Star, Users, CheckCircle2, ChevronRight,
  Clock, ArrowRight, Check, Target, Compass, Lock, Share2,
  FileCheck, Code2, GraduationCap, Bot
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { gamificationData, studentProfile } from '../../data/mockData';

export function GamificationHubView({ onNavigateToTraining, onNavigateToInterview, initialTab = 'streak' }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [data, setData] = useState(gamificationData);
  const [leaderboardFilter, setLeaderboardFilter] = useState('ECE Department');
  const [claimedNotice, setClaimedNotice] = useState(null);

  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.6 }
      });
    } catch (e) {}
  };

  const handleClaimReward = (id, xp, title) => {
    setData(prev => ({
      ...prev,
      totalXp: prev.totalXp + xp,
      dailyQuests: prev.dailyQuests.map(q => q.id === id ? { ...q, claimed: true } : q)
    }));
    triggerConfetti();
    setClaimedNotice(`+${xp} XP Claimed for ${title}!`);
    setTimeout(() => setClaimedNotice(null), 3000);
  };

  const xpPercent = Math.round(((data.totalXp - data.currentLevelBaseXp) / (data.nextLevelXp - data.currentLevelBaseXp)) * 100);

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      {/* Toast Notification */}
      {claimedNotice && (
        <div className="fixed top-20 right-8 z-50 px-4 py-2.5 rounded-2xl bg-amber-500 text-slate-950 font-black text-xs shadow-xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4" />
          <span>{claimedNotice}</span>
        </div>
      )}

      {/* Header & Tabs */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 uppercase tracking-wider mb-1">
            <Flame className="w-4 h-4 text-emerald-700" />
            <span>Career Gamification & Habit Engine</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">
            Streak Center & Rewards Hub
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Level up your career profile, earn streak XP bonuses, and climb the campus placement leaderboard.
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex p-1 rounded-xl bg-slate-100 border border-slate-200 overflow-x-auto no-scrollbar">
          {[
            { id: 'streak', label: 'Streak & Quests', icon: Flame },
            { id: 'achievements', label: 'Badges & Trophies', icon: Award },
            { id: 'leaderboard', label: 'Campus Leaderboard', icon: Trophy }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TOP STATS BANNER: Streak, Level & XP Dial */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Streak Hero Card (5 cols) */}
        <div className="md:col-span-5 rounded-2xl p-6 bg-white border border-slate-200 shadow-xs flex flex-col justify-between relative">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-semibold uppercase tracking-wider bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full border border-slate-200">
                Daily Active Streak
              </span>
              <span className="text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 rounded-full">
                {data.streakMultiplier}
              </span>
            </div>

            <div className="flex items-baseline gap-3 my-2">
              <h2 className="text-4xl font-bold tracking-tight text-slate-950">{data.streakDays}</h2>
              <span className="text-xl font-bold text-amber-600">Days Active 🔥</span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              You are on a 7-day preparation streak! Practice today to keep your streak multiplier active and reach the 14-day milestone reward.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-slate-700">
              <Shield className="w-4 h-4 text-emerald-700" />
              <span>1 Freeze Shield Active</span>
            </div>
            <span className="bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg font-semibold text-slate-700">
              Next Goal: 14 Days (+1,000 XP)
            </span>
          </div>
        </div>

        {/* Level & Career XP Card (7 cols) */}
        <div className="md:col-span-7 rounded-2xl p-6 bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Student Progression</span>
                <h3 className="text-xl font-bold text-slate-950 mt-0.5 flex items-center gap-2">
                  <span>Level {data.level}: {data.levelTitle}</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
                    Tier 2 Scholar
                  </span>
                </h3>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-emerald-800">{data.totalXp}</span>
                <span className="text-xs text-slate-400 font-semibold block">TOTAL XP</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-1.5 my-4">
              <div className="flex justify-between text-xs font-semibold text-slate-600">
                <span>Progress to Level {data.level + 1} ("Elite Candidate")</span>
                <span className="text-emerald-800 font-bold">{xpPercent}% ({data.totalXp} / {data.nextLevelXp} XP)</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
                <div
                  className="h-full bg-emerald-700 rounded-full transition-all duration-700"
                  style={{ width: `${xpPercent}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                Earn <strong>{data.nextLevelXp - data.totalXp} more XP</strong> to unlock automated ATS resume prioritization for Tier-1 campus drives.
              </p>
            </div>
          </div>

          {/* Quick Ways to Earn XP */}
          <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-slate-100">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[10px] text-slate-500 font-medium block">Solve Aptitude</span>
              <span className="text-xs font-bold text-slate-900">+25 XP / test</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[10px] text-slate-500 font-medium block">ATS Resume Scan</span>
              <span className="text-xs font-bold text-slate-900">+50 XP / role</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[10px] text-slate-500 font-medium block">AI Mock Interview</span>
              <span className="text-xs font-bold text-emerald-800">+150 XP / test</span>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================= */}
      {/* TAB 1: WEEKLY STREAK & DAILY QUESTS                    */}
      {/* ======================================================= */}
      {activeTab === 'streak' && (
        <div className="space-y-6">
          {/* 7-Day Weekly Streak Calendar Card */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-950 flex items-center gap-2">
                  <Flame className="w-5 h-5 text-amber-500" />
                  <span>7-Day Active Habit Schedule</span>
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Complete at least one learning, resume, or application task each day to maintain the streak.
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                100% On Schedule This Week
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 pt-2">
              {data.weeklyStreak.map((d, i) => {
                const isCompleted = d.status === 'completed';
                const isToday = d.isToday;
                return (
                  <div
                    key={i}
                    className={`p-4 rounded-2xl border text-center flex flex-col items-center justify-between gap-3 transition-colors ${
                      isCompleted
                        ? 'bg-amber-50/70 border-amber-300'
                        : isToday
                        ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-400/30'
                        : 'bg-slate-50 border-slate-200 opacity-60'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-semibold text-slate-700 block">{d.day}</span>
                      <span className="text-[10px] text-slate-400 font-medium">{d.date}</span>
                    </div>

                    <div className="my-1">
                      {isCompleted ? (
                        <div className="w-9 h-9 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold shadow-xs mx-auto">
                          <Check className="w-5 h-5 stroke-[3]" />
                        </div>
                      ) : isToday ? (
                        <div className="w-9 h-9 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold shadow-xs mx-auto">
                          <Gift className="w-5 h-5" />
                        </div>
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-slate-200 text-slate-400 flex items-center justify-center font-bold text-xs mx-auto">
                          {d.dayNum}
                        </div>
                      )}
                    </div>

                    <span className="text-xs font-bold text-amber-900">+{d.xp} XP</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Daily Career Quests */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  <span>Daily Career Quests & Challenges</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Refreshes every 24 hours. Complete quests to claim instant XP bonuses.
                </p>
              </div>
              <span className="text-xs font-bold text-slate-500">
                Resets in <strong className="text-slate-800">13h 48m</strong>
              </span>
            </div>

            <div className="space-y-3">
              {data.dailyQuests.map((q) => (
                <div
                  key={q.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold shrink-0 ${
                      q.completed ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'
                    }`}>
                      {q.completed ? <Check className="w-5 h-5" /> : <Clock className="w-4 h-4" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{q.title}</h4>
                      <p className="text-[11px] text-slate-500 font-medium">Progress: {q.current} / {q.max} completed</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
                    <span className="text-xs font-black text-amber-900 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                      +{q.xp} XP
                    </span>

                    {q.completed ? (
                      q.claimed ? (
                        <span className="px-3 py-1.5 text-xs text-slate-400 font-semibold">Claimed ✓</span>
                      ) : (
                        <button
                          onClick={() => handleClaimReward(q.id, q.xp, q.title)}
                          className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs shadow-xs transition-colors"
                        >
                          Claim Reward
                        </button>
                      )
                    ) : (
                      <span className="px-3 py-1.5 text-xs text-slate-500 bg-slate-200 rounded-xl font-semibold">
                        In Progress
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================= */}
      {/* TAB 2: BADGES & ACHIEVEMENTS                           */}
      {/* ======================================================= */}
      {activeTab === 'achievements' && (
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold tracking-tight text-slate-950 flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-800" />
                <span>Unlocked Career Badges & Achievements</span>
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Display verified milestones on your student portfolio and recruiter summary card.
              </p>
            </div>
            <div className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              5 of 7 Badges Unlocked (71%)
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.achievements.map((ach) => {
              const isUnlocked = ach.unlocked;
              const renderIcon = () => {
                if (!isUnlocked) return <Lock className="w-5 h-5 text-slate-400" />;
                switch (ach.icon) {
                  case 'Flame': return <Flame className="w-5 h-5 text-amber-600" />;
                  case 'FileCheck': return <FileCheck className="w-5 h-5 text-emerald-700" />;
                  case 'Code2': return <Code2 className="w-5 h-5 text-indigo-700" />;
                  case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-blue-700" />;
                  case 'Bot': return <Bot className="w-5 h-5 text-purple-700" />;
                  case 'Trophy': return <Trophy className="w-5 h-5 text-amber-600" />;
                  case 'Award': return <Award className="w-5 h-5 text-emerald-700" />;
                  default: return <Sparkles className="w-5 h-5 text-emerald-700" />;
                }
              };

              const getRarityBadge = () => {
                switch (ach.rarity) {
                  case 'Legendary': return 'bg-amber-50 text-amber-800 border-amber-200';
                  case 'Mythic': return 'bg-rose-50 text-rose-800 border-rose-200';
                  case 'Epic': return 'bg-purple-50 text-purple-800 border-purple-200';
                  case 'Rare': return 'bg-emerald-50 text-emerald-800 border-emerald-200';
                  default: return 'bg-slate-100 text-slate-700 border-slate-200';
                }
              };

              return (
                <article
                  key={ach.id}
                  className={`p-5 rounded-2xl border transition-colors flex flex-col justify-between ${
                    isUnlocked
                      ? 'bg-white border-slate-200 shadow-xs hover:border-slate-300'
                      : 'bg-slate-50/70 border-slate-200 opacity-60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold border ${
                        isUnlocked
                          ? 'bg-slate-50 border-slate-200 text-slate-900 shadow-xs'
                          : 'bg-slate-100 border-slate-200 text-slate-400'
                      }`}>
                        {renderIcon()}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border ${getRarityBadge()}`}>
                          {ach.rarity}
                        </span>
                        <span className="font-bold text-slate-700 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200 text-xs">
                          +{ach.xp} XP
                        </span>
                      </div>
                    </div>

                    <h4 className="font-bold text-xs text-slate-950 mb-1 leading-snug">{ach.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-medium mb-3">{ach.desc}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    {isUnlocked ? (
                      <>
                        <span className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Unlocked {ach.date}</span>
                        </span>
                        <button
                          onClick={() => {
                            try {
                              if (navigator?.clipboard?.writeText) {
                                navigator.clipboard.writeText(`🏆 ${ach.title} — ${ach.desc} (+${ach.xp} XP)`).catch(() => {});
                              }
                            } catch (e) {}
                            setClaimedNotice(`Milestone "${ach.title}" copied to clipboard!`);
                            setTimeout(() => setClaimedNotice(null), 2500);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-semibold text-[11px] flex items-center gap-1 transition-colors"
                          title="Share Achievement"
                        >
                          <Share2 className="w-3 h-3 text-emerald-700" />
                          <span>Share</span>
                        </button>
                      </>
                    ) : (
                      <div className="w-full flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                        <span>Progress: {ach.progress || "Locked"}</span>
                        <span className="flex items-center gap-1 text-slate-400">
                          <Lock className="w-3 h-3" />
                          <span>Locked</span>
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================= */}
      {/* TAB 3: CAMPUS LEADERBOARD                              */}
      {/* ======================================================= */}
      {activeTab === 'leaderboard' && (
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold tracking-tight text-slate-950 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-emerald-800" />
                <span>Campus Career Prep Leaderboard</span>
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Benchmark your preparation habit against classmates and college department peers.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex p-1 rounded-xl bg-slate-100 border border-slate-200">
              {['ECE Department', 'NIT All Branches', 'Batch 2027'].map((f) => (
                <button
                  key={f}
                  onClick={() => setLeaderboardFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    leaderboardFilter === f
                      ? 'bg-emerald-800 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Top 3 Podium */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-2">
            {/* Rank 2 (Silver) */}
            <div className="order-2 md:order-1 p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center flex flex-col items-center justify-between shadow-xs">
              <div>
                <span className="w-7 h-7 rounded-full bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center mx-auto mb-2">
                  2
                </span>
                <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white font-bold text-base flex items-center justify-center mx-auto mb-2 shadow-xs">
                  AS
                </div>
                <h4 className="font-bold text-sm text-slate-950">Aarav Sharma (You)</h4>
                <p className="text-[11px] text-slate-500">ECE • Placement Prodigy</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 w-full flex items-center justify-around text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block">Streak</span>
                  <strong className="text-amber-600 font-bold">7 Days 🔥</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Score</span>
                  <strong className="text-emerald-800 font-bold">3,450 XP</strong>
                </div>
              </div>
            </div>

            {/* Rank 1 (Gold) */}
            <div className="order-1 md:order-2 p-6 rounded-2xl bg-amber-50/40 border border-amber-300 text-center flex flex-col items-center justify-between shadow-xs relative">
              <div className="absolute -top-3 px-3 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider shadow-xs">
                👑 Department #1
              </div>
              <div>
                <span className="w-8 h-8 rounded-full bg-amber-500 text-white font-bold text-sm flex items-center justify-center mx-auto mb-2 shadow-xs">
                  1
                </span>
                <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white font-bold text-lg flex items-center justify-center mx-auto mb-2 shadow-xs">
                  PP
                </div>
                <h4 className="font-bold text-base text-slate-950">Priya Patel</h4>
                <p className="text-xs text-slate-500">ECE • Grandmaster</p>
              </div>
              <div className="mt-4 pt-3 border-t border-amber-200 w-full flex items-center justify-around text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block">Streak</span>
                  <strong className="text-amber-700 font-bold">18 Days 🔥</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Score</span>
                  <strong className="text-emerald-800 font-bold">4,820 XP</strong>
                </div>
              </div>
            </div>

            {/* Rank 3 (Bronze) */}
            <div className="order-3 p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center flex flex-col items-center justify-between shadow-xs">
              <div>
                <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-900 font-bold text-xs flex items-center justify-center mx-auto mb-2">
                  3
                </span>
                <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white font-bold text-base flex items-center justify-center mx-auto mb-2 shadow-xs">
                  RV
                </div>
                <h4 className="font-bold text-sm text-slate-950">Rohan Verma</h4>
                <p className="text-[11px] text-slate-500">CSE • Diamond III</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 w-full flex items-center justify-around text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block">Streak</span>
                  <strong className="text-amber-600 font-bold">14 Days 🔥</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Score</span>
                  <strong className="text-blue-600 font-black">3,210 XP</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Full Leaderboard Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                  <th className="pb-3 pl-3">Rank</th>
                  <th className="pb-3">Candidate</th>
                  <th className="pb-3">Department</th>
                  <th className="pb-3">Daily Streak</th>
                  <th className="pb-3">Title Badge</th>
                  <th className="pb-3 pr-3 text-right">Career XP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.leaderboard.map((user) => (
                  <tr
                    key={user.rank}
                    className={`hover:bg-slate-50 transition-colors ${
                      user.isUser ? 'bg-blue-50/70 font-bold text-blue-900' : 'text-slate-800'
                    }`}
                  >
                    <td className="py-3 pl-3 font-black">
                      #{user.rank}
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                          user.isUser ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {user.avatar}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900">{user.name}</div>
                          <div className="text-[10px] text-slate-500">{user.college}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 font-semibold text-slate-600">{user.branch}</td>
                    <td className="py-3">
                      <span className="inline-flex items-center gap-1 font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 text-[11px]">
                        🔥 {user.streak}d
                      </span>
                    </td>
                    <td className="py-3">
                      <span className="text-[11px] font-medium text-slate-600">
                        {user.badge}
                      </span>
                    </td>
                    <td className="py-3 pr-3 text-right font-black text-slate-900">
                      {user.xp.toLocaleString()} XP
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
