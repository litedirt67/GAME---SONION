import React from 'react';
import { leaderboardsData } from '../data/mockData';
import { Trophy, Award, Medal } from 'lucide-react';

export const LeaderboardView: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-73px)] px-6 py-12 max-w-7xl mx-auto space-y-8 bg-slate-950 text-slate-100">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-2">
            <Trophy className="w-3.5 h-3.5 text-amber-400" /> Global Rankings
          </div>
          <h1 className="text-3xl font-black text-white">PILOT LEADERBOARD & ELO RATINGS</h1>
          <p className="text-sm text-slate-400 mt-1">Top competitive pilots ranked by Elo performance and match win rates.</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/80 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6">Rank</th>
                <th className="py-4 px-6">Pilot Call Sign</th>
                <th className="py-4 px-6">Tier</th>
                <th className="py-4 px-6 text-right">Elo Rating</th>
                <th className="py-4 px-6 text-right">Wins</th>
                <th className="py-4 px-6 text-right">Win Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono tabular-nums text-sm">
              {leaderboardsData.map((item) => (
                <tr key={item.rank} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-4 px-6 font-bold text-purple-400">
                    {item.rank === 1 ? '🥇 #1' : item.rank === 2 ? '🥈 #2' : item.rank === 3 ? '🥉 #3' : `#${item.rank}`}
                  </td>
                  <td className="py-4 px-6 flex items-center gap-3">
                    <img src={item.avatar} alt={item.username} className="w-9 h-9 rounded-xl object-cover border border-purple-500/30 font-sans" />
                    <span className="font-sans font-bold text-white">{item.username}</span>
                  </td>
                  <td className="py-4 px-6 font-sans">
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-lg ${
                      item.tier === 'Grandmaster' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                      item.tier === 'Diamond' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' :
                      'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                    }`}>
                      {item.tier}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right font-bold text-white">{item.elo}</td>
                  <td className="py-4 px-6 text-right text-slate-300">{item.wins}</td>
                  <td className="py-4 px-6 text-right text-emerald-400">{item.winRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
