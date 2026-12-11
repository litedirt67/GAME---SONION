import React, { useState } from 'react';
import { UserProfile } from '../types';
import { soundManager } from '../utils/audio';
import { Play, Users, Cpu, Sparkles, Award, Globe, Shield, Zap, ArrowRight } from 'lucide-react';

interface TitleScreenProps {
  user: UserProfile;
  onStartMatch: (mode: 'local' | 'online', arenaId: string) => void;
  onOpenArenas: () => void;
  onOpenTournaments: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ user, onStartMatch, onOpenArenas, onOpenTournaments }) => {
  const [matchMode, setMatchMode] = useState<'online' | 'local'>('online');
  const [selectedArena, setSelectedArena] = useState('arena_neon_grid');

  return (
    <div className="relative min-h-[calc(100vh-73px)] flex flex-col items-center justify-center px-4 py-12 overflow-hidden bg-slate-950">
      {/* Background radial glow & grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e1b4b10_1px,transparent_1px),linear-gradient(to_bottom,#1e1b4b10_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        {/* Kicker badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span>Next-Gen 3D PvP Arena Platform v2.4</span>
        </div>

        {/* Main Hero Headline */}
        <h1 className="text-4xl md:text-7xl font-black tracking-tight text-white leading-tight text-balance">
          BATTLE IN THE <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">VORTEX SPATIAL GRID</span>
        </h1>

        <p className="max-w-2xl mx-auto text-slate-300 text-base md:text-lg leading-relaxed">
          Real-time 3D multiplayer PvP combat, custom arenas, integrated voice chat, matchmaking, and tournament modes. Play instantly with friends online or offline in local split-screen mode.
        </p>

        {/* Play Settings Box */}
        <div className="max-w-xl mx-auto p-6 bg-slate-900/80 border border-purple-500/30 rounded-2xl shadow-2xl backdrop-blur-xl space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Match Configuration</span>
            <span className="text-xs text-purple-400 font-medium">Pilot: {user.username} (Elo {user.elo})</span>
          </div>

          {/* Mode Selector: Online vs Local */}
          <div className="grid grid-cols-2 gap-3 p-1.5 bg-slate-950 rounded-xl border border-slate-800">
            <button
              onClick={() => {
                soundManager.playClick();
                setMatchMode('online');
              }}
              className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-lg font-semibold text-xs transition-all cursor-pointer ${
                matchMode === 'online'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>Online Matchmaking</span>
            </button>
            <button
              onClick={() => {
                soundManager.playClick();
                setMatchMode('local');
              }}
              className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-lg font-semibold text-xs transition-all cursor-pointer ${
                matchMode === 'local'
                  ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-lg shadow-cyan-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>Local vs Bot / Split</span>
            </button>
          </div>

          {/* Arena Quick Selector */}
          <div className="space-y-2 text-left">
            <label className="text-xs font-medium text-slate-400">Select Arena Environment</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'arena_neon_grid', name: 'Neon Cyber Grid', theme: 'Purple / Cyan' },
                { id: 'arena_magma_core', name: 'Magma Caldera', theme: 'Orange / Lava' },
                { id: 'arena_glacial_apex', name: 'Glacial Apex', theme: 'Ice / Blue' },
                { id: 'arena_quantum_void', name: 'Quantum Void', theme: 'Deep Space' },
              ].map((arena) => (
                <button
                  key={arena.id}
                  onClick={() => {
                    soundManager.playClick();
                    setSelectedArena(arena.id);
                  }}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    selectedArena === arena.id
                      ? 'bg-purple-600/20 border-purple-500 text-white shadow-md shadow-purple-500/20'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="text-xs font-bold text-white">{arena.name}</div>
                  <div className="text-[10px] text-purple-300">{arena.theme}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Primary Play Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              onStartMatch(matchMode, selectedArena);
            }}
            className="w-full group relative flex items-center justify-center gap-3 py-4 px-8 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 rounded-xl font-bold text-white text-base shadow-xl shadow-purple-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Play className="w-5 h-5 fill-white" />
            <span>PLAY MATCH NOW ({matchMode === 'online' ? 'ONLINE' : 'LOCAL'})</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Quick feature links */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs font-medium text-slate-400">
          <button onClick={onOpenArenas} className="hover:text-purple-400 transition-colors flex items-center gap-1.5 cursor-pointer">
            <Shield className="w-4 h-4 text-purple-400" /> Explore Custom Arenas
          </button>
          <span>·</span>
          <button onClick={onOpenTournaments} className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 cursor-pointer">
            <Award className="w-4 h-4 text-cyan-400" /> Active Tournaments ($5,000 Prize)
          </button>
          <span>·</span>
          <span className="flex items-center gap-1.5 text-emerald-400">
            <Users className="w-4 h-4" /> 1,420 Pilots Online
          </span>
        </div>
      </div>
    </div>
  );
};
