import React, { useState } from 'react';
import { tournamentsData } from '../data/mockData';
import { soundManager } from '../utils/audio';
import { Award, Calendar, Users, Trophy, Check, ArrowRight } from 'lucide-react';

export const TournamentsView: React.FC = () => {
  const [tournaments, setTournaments] = useState(tournamentsData);

  const handleJoin = (id: string) => {
    soundManager.playClick();
    setTournaments((prev) =>
      prev.map((t) => (t.id === id ? { ...t, joined: !t.joined, participantsCount: t.joined ? t.participantsCount - 1 : t.participantsCount + 1 } : t))
    );
  };

  return (
    <div className="min-h-[calc(100vh-73px)] px-6 py-12 max-w-7xl mx-auto space-y-8 bg-slate-950 text-slate-100">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-2">
            <Trophy className="w-3.5 h-3.5 text-cyan-400" /> Competitive Esports
          </div>
          <h1 className="text-3xl font-black text-white">VORTEX CHAMPIONSHIP TOURNAMENTS</h1>
          <p className="text-sm text-slate-400 mt-1">Register for official weekend cups and win cash prizes and exclusive skins.</p>
        </div>
      </div>

      <div className="space-y-4">
        {tournaments.map((t) => (
          <div key={t.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-purple-500/40 transition-all">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-0.5 text-xs font-bold rounded-lg ${t.status === 'Live' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 animate-pulse' : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'}`}>
                  {t.status}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {t.startDate}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">{t.name}</h3>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
                <span className="text-amber-400 font-semibold flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5" /> Prize Pool: {t.prizePool}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1 text-slate-400">
                  <Users className="w-3.5 h-3.5" /> {t.participantsCount}/{t.maxParticipants} Registered
                </span>
                <span>·</span>
                <span>Sector: <strong className="text-purple-400">{t.arenaName}</strong></span>
              </div>
            </div>

            <button
              onClick={() => handleJoin(t.id)}
              className={`px-6 py-3 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                t.joined
                  ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-600/30'
                  : 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white hover:from-purple-500 hover:to-cyan-500 shadow-lg shadow-purple-600/30'
              }`}
            >
              {t.joined ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" /> Registered (Manage)
                </>
              ) : (
                <>
                  Register for Tournament <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
