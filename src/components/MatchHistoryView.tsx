import React from 'react';
import { matchHistoryData } from '../data/mockData';
import { History, Shield, Trophy } from 'lucide-react';

export const MatchHistoryView: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-73px)] px-6 py-12 max-w-7xl mx-auto space-y-8 bg-slate-950 text-slate-100">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-2">
            <History className="w-3.5 h-3.5 text-purple-400" /> Match Records
          </div>
          <h1 className="text-3xl font-black text-white">PILOT MATCH HISTORY</h1>
          <p className="text-sm text-slate-400 mt-1">Detailed combat statistics, scores, and Elo changes across recent engagements.</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/80 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6">Result</th>
                <th className="py-4 px-6">Timestamp</th>
                <th className="py-4 px-6">Sector Arena</th>
                <th className="py-4 px-6">Mode</th>
                <th className="py-4 px-6">Opponent</th>
                <th className="py-4 px-6 text-center">Score</th>
                <th className="py-4 px-6 text-right">Elo Delta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono tabular-nums text-sm">
              {matchHistoryData.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-4 px-6 font-sans">
                    <span className={`px-2.5 py-1 text-xs font-bold rounded-lg ${
                      item.result === 'Win' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    }`}>
                      {item.result}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-xs text-slate-400 font-sans">{item.date}</td>
                  <td className="py-4 px-6 font-sans font-bold text-white">{item.arenaName}</td>
                  <td className="py-4 px-6 font-sans text-purple-300">{item.mode}</td>
                  <td className="py-4 px-6 font-sans text-slate-200">{item.opponent}</td>
                  <td className="py-4 px-6 text-center font-bold text-white">{item.score}</td>
                  <td className={`py-4 px-6 text-right font-bold ${item.eloChange > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {item.eloChange > 0 ? `+${item.eloChange}` : item.eloChange}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
