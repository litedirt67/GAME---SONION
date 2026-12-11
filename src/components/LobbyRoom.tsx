import React, { useState, useEffect } from 'react';
import { UserProfile, MatchRoom, VoiceMember } from '../types';
import { soundManager } from '../utils/audio';
import { Users, Mic, MicOff, Volume2, Play, ArrowLeft, Copy, Check, Shield, Zap, Radio } from 'lucide-react';

interface LobbyRoomProps {
  user: UserProfile;
  mode: 'local' | 'online';
  arenaId: string;
  onLaunchGame: (room: MatchRoom) => void;
  onBack: () => void;
}

export const LobbyRoom: React.FC<LobbyRoomProps> = ({ user, mode, arenaId, onLaunchGame, onBack }) => {
  const [room, setRoom] = useState<MatchRoom>({
    id: 'room_' + Math.random().toString(36).substr(2, 6).toUpperCase(),
    name: `${user.username}'s Arena Lobe`,
    arenaId,
    mode,
    hostId: user.id,
    players: [
      {
        id: user.id,
        name: user.username,
        avatar: user.avatar,
        ready: true,
        isHost: true,
        ping: 18,
      },
      {
        id: 'bot_rival_99',
        name: mode === 'online' ? 'CyberKnight_X' : 'AI Sentinel Bot',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        ready: true,
        isHost: false,
        ping: 24,
      },
    ],
    maxPlayers: 4,
    status: 'lobby',
  });

  const [copied, setCopied] = useState(false);
  const [mutedMic, setMutedMic] = useState(false);
  const [deafened, setDeafened] = useState(false);

  const voiceMembers: VoiceMember[] = room.players.map((p, i) => ({
    id: p.id,
    name: p.name,
    avatar: p.avatar,
    muted: i === 0 ? mutedMic : false,
    speaking: i === 1 && Math.random() > 0.5,
  }));

  const copyRoomCode = () => {
    soundManager.playClick();
    navigator.clipboard.writeText(room.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleStart = () => {
    soundManager.playClick();
    onLaunchGame({ ...room, status: 'playing' });
  };

  return (
    <div className="relative min-h-[calc(100vh-73px)] flex flex-col items-center justify-center px-4 py-8 bg-slate-950 text-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.12)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 w-full max-w-3xl space-y-6">
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => {
              soundManager.playClick();
              onBack();
            }}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Setup
          </button>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-medium">
              Mode: {mode === 'online' ? 'Online PvP Matchmaking' : 'Local / Bot Match'}
            </span>
          </div>
        </div>

        {/* Room Card */}
        <div className="bg-slate-900/90 border border-purple-500/30 rounded-2xl shadow-2xl p-6 backdrop-blur-xl space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <h2 className="text-xl font-black text-white">{room.name}</h2>
              <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                <span>Room Code: <strong className="text-purple-400">{room.id}</strong></span>
                <button onClick={copyRoomCode} className="p-1 hover:text-white transition-colors cursor-pointer" title="Copy Room ID">
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Server Region: Tokyo / SG (18ms)</span>
            </div>
          </div>

          {/* Players List Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <span>Connected Pilots ({room.players.length}/{room.maxPlayers})</span>
              <span>Status</span>
            </div>

            <div className="space-y-2">
              {room.players.map((p) => (
                <div key={p.id} className="flex items-center justify-between p-3 bg-slate-950 border border-slate-800 rounded-xl">
                  <div className="flex items-center gap-3">
                    <img src={p.avatar} alt={p.name} className="w-10 h-10 rounded-xl object-cover border border-purple-500/30" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">{p.name}</span>
                        {p.isHost && (
                          <span className="px-1.5 py-0.5 text-[10px] bg-purple-600/30 text-purple-300 rounded font-semibold">HOST</span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400">Ping: {p.ping}ms · Ready</div>
                    </div>
                  </div>

                  <div className="px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-lg">
                    Ready
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Voice Chat Channel Panel */}
          <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-purple-400">
                <Radio className="w-4 h-4 animate-pulse" />
                <span>VOICE CHAT CHANNEL (ACTIVE)</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setMutedMic(!mutedMic);
                  }}
                  className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    mutedMic ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  {mutedMic ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  <span>{mutedMic ? 'Muted' : 'Mic On'}</span>
                </button>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setDeafened(!deafened);
                  }}
                  className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    deafened ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{deafened ? 'Deafened' : 'Audio On'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {voiceMembers.map((m) => (
                <div key={m.id} className={`flex items-center gap-2 p-2 rounded-lg border ${m.speaking ? 'border-purple-500 bg-purple-500/10' : 'border-slate-800 bg-slate-900'}`}>
                  <div className="relative">
                    <img src={m.avatar} alt={m.name} className="w-7 h-7 rounded-full object-cover" />
                    {m.speaking && <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />}
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-xs font-medium text-white truncate">{m.name}</div>
                    <div className="text-[10px] text-slate-400">{m.muted ? 'Muted' : m.speaking ? 'Speaking...' : 'Listening'}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Launch Button */}
          <button
            onClick={handleStart}
            className="w-full flex items-center justify-center gap-3 py-4 px-8 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 rounded-xl font-bold text-white text-base shadow-xl shadow-purple-600/40 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
          >
            <Play className="w-5 h-5 fill-white" />
            <span>START 3D PVP ARENA BATTLE</span>
          </button>
        </div>
      </div>
    </div>
  );
};
