import React from 'react';
import { arenasData } from '../data/mockData';
import { soundManager } from '../utils/audio';
import { Shield, Sparkles, Lock, CheckCircle2, Play } from 'lucide-react';

interface ArenasViewProps {
  onSelectArena: (arenaId: string) => void;
}

export const ArenasView: React.FC<ArenasViewProps> = ({ onSelectArena }) => {
  return (
    <div className="min-h-[calc(100vh-73px)] px-6 py-12 max-w-7xl mx-auto space-y-8 bg-slate-950 text-slate-100">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Custom Arenas & Sectors
          </div>
          <h1 className="text-3xl font-black text-white">BATTLE ARENA CATALOGUE</h1>
          <p className="text-sm text-slate-400 mt-1">Select your combat sector for online matchmaking or custom matches.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {arenasData.map((arena) => {
          const unlocked = true; // All unlocked for demonstration
          return (
            <div key={arena.id} className="bg-slate-900 border border-purple-500/30 rounded-2xl overflow-hidden shadow-xl hover:border-purple-500/60 transition-all flex flex-col justify-between">
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{arena.name}</h3>
                      <div className="text-xs text-purple-300">Difficulty: {arena.difficulty}</div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Unlocked
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">{arena.description}</p>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Sector Prompt Architecture</div>
                  <div className="text-xs text-purple-200 font-mono italic">"{arena.previewPrompt}"</div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onSelectArena(arena.id);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl font-bold text-white text-xs hover:from-purple-500 hover:to-cyan-500 shadow-lg shadow-purple-600/30 transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-white" /> Deploy in {arena.name}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
