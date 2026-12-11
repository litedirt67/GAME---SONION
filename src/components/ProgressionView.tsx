import React from 'react';
import { UserProfile } from '../types';
import { Zap, Award, Shield, CheckCircle2, Star } from 'lucide-react';

interface ProgressionViewProps {
  user: UserProfile;
}

export const ProgressionView: React.FC<ProgressionViewProps> = ({ user }) => {
  const percent = Math.round((user.xp / user.nextLevelXp) * 100);

  const unlocks = [
    { name: 'Neon Obsidian Hover Skin', type: 'Hovercraft Skin', unlocked: true },
    { name: 'Magma Caldera Sector', type: 'Arena Map', unlocked: true },
    { name: 'Plasma Burst Cannon Mk.II', type: 'Weapon Mod', unlocked: false, levelRequired: 16 },
    { name: 'Glacial Apex Frozen Sector', type: 'Arena Map', unlocked: false, levelRequired: 20 },
  ];

  return (
    <div className="min-h-[calc(100vh-73px)] px-6 py-12 max-w-7xl mx-auto space-y-8 bg-slate-950 text-slate-100">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-2">
            <Zap className="w-3.5 h-3.5 text-purple-400" /> Progression Systems
          </div>
          <h1 className="text-3xl font-black text-white">PILOT RANK & UNLOCKS</h1>
          <p className="text-sm text-slate-400 mt-1">Level up through combat victories to unlock exclusive arena sectors and hover skins.</p>
        </div>
      </div>

      {/* Level XP Card */}
      <div className="bg-slate-900 border border-purple-500/30 rounded-2xl p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center font-black text-2xl text-white shadow-lg shadow-purple-500/40">
              {user.level}
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Commander {user.username}</h2>
              <div className="text-xs text-purple-300">Level {user.level} Combat Specialist</div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs text-slate-400">Total Credits</div>
            <div className="text-lg font-bold text-amber-400 flex items-center gap-1 justify-end">
              <Zap className="w-4 h-4" /> {user.credits}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-300">Level Progress (XP)</span>
            <span className="text-purple-400">{user.xp} / {user.nextLevelXp} XP ({percent}%)</span>
          </div>
          <div className="w-full h-3.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-0.5">
            <div className="h-full bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-400 rounded-full transition-all duration-500" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </div>

      {/* Unlockables Catalogue */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white">Unlockable Rewards & Sectors</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {unlocks.map((item, i) => (
            <div key={i} className={`p-5 rounded-2xl border flex items-center justify-between ${item.unlocked ? 'bg-slate-900/90 border-purple-500/30' : 'bg-slate-900/40 border-slate-800 opacity-60'}`}>
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-xl ${item.unlocked ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30' : 'bg-slate-800 text-slate-500'}`}>
                  {item.unlocked ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Shield className="w-5 h-5" />}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{item.name}</div>
                  <div className="text-xs text-slate-400">{item.type} {item.levelRequired ? `· Req. Level ${item.levelRequired}` : ''}</div>
                </div>
              </div>

              <span className={`px-3 py-1 text-xs font-semibold rounded-lg ${item.unlocked ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-slate-800 text-slate-400'}`}>
                {item.unlocked ? 'Unlocked' : 'Locked'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
