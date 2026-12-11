import React, { useState } from 'react';
import { UserProfile } from '../types';
import { soundManager } from '../utils/audio';
import { X, Shield, User, LogIn, Award, Zap } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, user, setUser }) => {
  const [username, setUsername] = useState(user.username);
  const [isGuest, setIsGuest] = useState(user.role === 'guest');

  if (!isOpen) return null;

  const avatars = [
    'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  ];

  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playClick();
    setUser((prev) => ({
      ...prev,
      username: username.trim() || 'VortexPilot',
      avatar: selectedAvatar,
      role: isGuest ? 'guest' : 'logged_in',
    }));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-slate-900 border border-purple-500/30 rounded-2xl shadow-2xl overflow-hidden text-slate-100 p-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-600/20 text-purple-400">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold">Pilot Account & Profile</h3>
          </div>
          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-5 pt-4">
          {/* Account Status Mode */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setIsGuest(true);
              }}
              className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                isGuest ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Guest Play
            </button>
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setIsGuest(false);
              }}
              className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                !isGuest ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Microsoft / Cloud Login
            </button>
          </div>

          {/* Username Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-400">Pilot Call Sign</label>
            <div className="relative">
              <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                maxLength={20}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-purple-500 text-white"
                placeholder="Enter pilot name..."
              />
            </div>
          </div>

          {/* Avatar Selector */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-400">Choose Avatar Emblem</label>
            <div className="flex items-center gap-3">
              {avatars.map((url, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setSelectedAvatar(url);
                  }}
                  className={`relative rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    selectedAvatar === url ? 'border-purple-500 scale-105 shadow-lg shadow-purple-500/40' : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt={`Avatar ${i}`} className="w-12 h-12 object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Player Stats preview */}
          <div className="grid grid-cols-3 gap-3 p-3 bg-slate-950 rounded-xl border border-slate-800 text-center">
            <div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">Elo Rating</div>
              <div className="text-sm font-bold text-purple-400 flex items-center justify-center gap-1">
                <Award className="w-3.5 h-3.5" /> {user.elo}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">Win Rate</div>
              <div className="text-sm font-bold text-cyan-400">
                {Math.round((user.wins / (user.wins + user.losses)) * 100)}%
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">Credits</div>
              <div className="text-sm font-bold text-amber-400 flex items-center justify-center gap-1">
                <Zap className="w-3.5 h-3.5" /> {user.credits}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl hover:from-purple-500 hover:to-cyan-500 shadow-lg shadow-purple-600/30 transition-all cursor-pointer"
            >
              <LogIn className="w-4 h-4" /> Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
