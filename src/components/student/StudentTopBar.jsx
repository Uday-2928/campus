import React from 'react';
import {
  MessageCircle, User, Flame,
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
  onOpenChat,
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
  const initials = (student?.name || 'Student')
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const menu = React.useRef(null);
  React.useEffect(() => {
    const close = event => {
      if (!menu.current?.contains(event.target)) menu.current.open = false;
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
    };
  }, []);
  const actions = [
    [User, 'My profile', onNavigateToProfile],
    [Flame, 'Daily streak', onOpenStreakModal],
    [Mic, 'Voice assistant', onOpenVoiceAssistant],
    [theme === 'light' ? Moon : Sun, theme === 'light' ? 'Dark theme' : 'Light theme', onToggleTheme],
    [Database, 'Databases', onOpenDatabaseManager],
    [Shield, 'Admin portal', userRole === 'admin' && onSwitchToAdmin],
    [LogOut, 'Log out', onLogout],
  ];

  return (
    <header className="student-bar">
      <button onClick={onOpenMobileSidebar} aria-label="Open navigation" className="lg:hidden"><Menu size={21}/></button>
      <button onClick={onOpenSearch} className="quick-search" aria-label="Search campus">
        <Search size={18}/><span>Search</span><kbd>Ctrl K</kbd>
      </button>
      <button onClick={onOpenChat} title="Ask Career AI" aria-label="Ask Career AI"><MessageCircle size={19}/></button>
      <button onClick={onOpenNotifications} title="Notification Center" aria-label={'Notifications, ' + unreadNotificationsCount + ' unread'}>
        <Bell size={20}/>{unreadNotificationsCount > 0 && <small>{unreadNotificationsCount}</small>}
      </button>
      <details ref={menu} onKeyDown={e => {
        if (e.key === 'Escape') {
          menu.current.open = false;
          menu.current.querySelector('summary').focus();
        }
      }}>
        <summary aria-label="Account menu"><span className="avatar">{initials}</span></summary>
        <div className="account-panel">
          <strong>{student?.name}</strong>
          {actions.map(([Icon,label,action]) => action && (
            <button key={label} onClick={() => {menu.current.open = false; action();}}>
              <Icon size={17}/>{label}
            </button>
          ))}
        </div>
      </details>
    </header>
  );
}
