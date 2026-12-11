import React from 'react';
import { UserProfile } from '../types';
import { soundManager } from '../utils/audio';
import { Shield, Volume2, VolumeX, Moon, Sun, User } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  user: UserProfile;
  onOpenLogin: () => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  muted: boolean;
  setMuted: (muted: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  user,
  onOpenLogin,
  darkMode,
  setDarkMode,
  muted,
  setMuted,
}) => {
  const navItems = [
    { id: 'home', label: 'Play' },
    { id: 'arenas', label: 'Arenas' },
    { id: 'tournaments', label: 'Tournaments' },
    { id: 'leaderboard', label: 'Leaderboard' },
    { id: 'history', label: 'Match History' },
  ];

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-8 px-6 py-4 bg-slate-900/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-purple-500/20 text-slate-100">
      {/* Zone 1: Brand wordmark */}
      <button
        onClick={() => {
          soundManager.playClick();
          setCurrentView('home');
        }}
        className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 group cursor-pointer"
      >
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:scale-105 transition-transform">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent font-extrabold tracking-wider">
          VORTEX 3D
        </span>
      </button>

      {/* Zone 2: 4-5 clean single-line nav links */}
      <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
        {navItems.map((item) => {
          const active = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                soundManager.playClick();
                setCurrentView(item.id);
              }}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 relative py-1 cursor-pointer ${
                active ? 'text-purple-400 font-semibold' : ''
              }`}
            >
              {item.label}
              {active && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Utilities & 1 Primary Action */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Audio Toggle */}
        <button
          onClick={() => {
            const next = !muted;
            setMuted(next);
            soundManager.setMuted(next);
          }}
          className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          title={muted ? 'Unmute Audio' : 'Mute Audio'}
        >
          {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-purple-400" />}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={() => {
            soundManager.playClick();
            setDarkMode(!darkMode);
          }}
          className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          title="Toggle Theme"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-400" />}
        </button>

        {/* Profile / Login CTA */}
        <button
          onClick={() => {
            soundManager.playClick();
            onOpenLogin();
          }}
          className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg hover:from-purple-500 hover:to-indigo-500 shadow-lg shadow-purple-600/30 transition-all cursor-pointer whitespace-nowrap shrink-0"
        >
          {user.avatar ? (
            <img src={user.avatar} alt={user.username} className="w-5 h-5 rounded-full object-cover border border-white/30" />
          ) : (
            <User className="w-4 h-4" />
          )}
          <span>{user.username}</span>
          <span className="px-1.5 py-0.5 text-[10px] bg-black/30 rounded text-purple-200">Lv.{user.level}</span>
        </button>
      </div>
    </header>
  );
};
