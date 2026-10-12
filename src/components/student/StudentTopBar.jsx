import React from 'react';
import {
  ArrowRight,
  Bell,
  LogOut,
  Menu,
  Mic,
  Moon,
  Search,
  Shield,
  Sun,
  Database
} from 'lucide-react';
import { studentProfile } from '../../data/mockData';

export function StudentTopBar({
  onOpenMobileSidebar,
  onOpenSearch,
  onOpenNotifications,
  unreadNotificationsCount,
  onSwitchToAdmin,
  userRole = 'student',
  onLogout,
  onNavigateToProfile,
  theme = 'light',
  onToggleTheme,
  onOpenStreakModal,
  onOpenVoiceAssistant,
  onOpenDatabaseManager,
  student = studentProfile,
}) {
  const initials = (student?.name || 'Aarav Sharma')
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-[#faf9f6]/95 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation"
          className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <button
          onClick={onOpenSearch}
          className="flex w-48 items-center justify-between rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-left text-sm text-slate-500 transition-colors hover:border-slate-300 hover:bg-white sm:w-80 md:w-96"
        >
          <span className="flex min-w-0 items-center gap-2">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <span className="truncate">Search internships, drives, skills...</span>
          </span>
          <span className="hidden rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 sm:block">
            Ctrl K
          </span>
        </button>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        {userRole === 'admin' && onSwitchToAdmin && (
          <button
            onClick={onSwitchToAdmin}
            className="hidden items-center gap-1.5 rounded-lg border border-purple-200 bg-purple-50 px-3 py-2 text-xs font-medium text-purple-800 transition-colors hover:bg-purple-100 sm:flex"
            title="Switch back to Admin Command Center"
          >
            <Shield className="h-3.5 w-3.5" />
            Admin Portal
            <ArrowRight className="h-3 w-3" />
          </button>
        )}

        {onOpenStreakModal && (
          <button
            onClick={onOpenStreakModal}
            className="hidden rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-white md:inline-flex"
            title="View daily streak"
          >
            7d Streak
          </button>
        )}

        {onOpenDatabaseManager && (
          <button
            onClick={onOpenDatabaseManager}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-600 hover:text-emerald-900"
            title="Database Engine Inspector (Student DB, Admin DB & Resume DBs)"
          >
            <Database className="h-3.5 w-3.5 text-emerald-700" />
            <span className="hidden sm:inline text-[11px] font-semibold">Databases</span>
          </button>
        )}

        {onOpenVoiceAssistant && (
          <button
            onClick={onOpenVoiceAssistant}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-white"
            title="Open voice assistant"
          >
            <Mic className="h-3.5 w-3.5 text-slate-500" />
            <span className="hidden sm:inline">Voice AI</span>
          </button>
        )}

        {onToggleTheme && (
          <button
            onClick={onToggleTheme}
            className="rounded-lg border border-slate-200 bg-white/80 p-2 text-slate-600 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-950"
            title={theme === 'light' ? 'Switch to Dark theme' : 'Switch to White background'}
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-amber-500" />}
          </button>
        )}

        <button
          onClick={onOpenNotifications}
          className="relative rounded-lg border border-slate-200 bg-white/80 p-2 text-slate-600 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-950"
          title="Notification Center"
        >
          <Bell className="h-4 w-4" />
          {unreadNotificationsCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-800 px-1 text-[10px] font-semibold leading-none text-white">
              {unreadNotificationsCount}
            </span>
          )}
        </button>

        <div className="ml-1 flex items-center gap-1 border-l border-slate-200 pl-2">
          <button
            onClick={onNavigateToProfile}
            className="flex items-center gap-2 rounded-lg p-1.5 text-left transition-colors hover:bg-slate-100"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-900">
              {initials}
            </span>
            <span className="hidden xl:block">
              <span className="block text-xs font-semibold leading-tight text-slate-800">{student?.name || studentProfile.name}</span>
              <span className="block text-[11px] leading-tight text-slate-500">{student?.branch || studentProfile.branch}</span>
            </span>
          </button>

          <button
            onClick={onLogout}
            title="Log out"
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
