import { Arena, LeaderboardEntry, MatchHistoryItem, Tournament, UserProfile } from '../types';

export const defaultUserProfile: UserProfile = {
  id: 'usr_guest_01',
  username: 'VortexPilot',
  avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80',
  role: 'guest',
  elo: 1640,
  level: 14,
  xp: 3450,
  nextLevelXp: 5000,
  wins: 84,
  losses: 32,
  credits: 1250,
  equippedSkin: 'Neon Obsidian Hover'
};

export const arenasData: Arena[] = [
  {
    id: 'arena_neon_grid',
    name: 'Neon Cyber Grid',
    description: 'Classic high-speed cyberpunk circuit with plasma barrier walls and glowing hyper-lanes.',
    difficulty: 'Easy',
    colorTheme: {
      primary: '#a855f7',
      secondary: '#06b6d4',
      sky: '#0f172a',
      grid: '#9333ea'
    },
    unlockLevel: 1,
    previewPrompt: 'Futuristic cyberpunk neon grid arena with glowing purple lasers and holographic towers.'
  },
  {
    id: 'arena_magma_core',
    name: 'Magma Caldera',
    description: 'Volcanic combat platform suspended over rivers of molten lava with unstable thermal vents.',
    difficulty: 'Medium',
    colorTheme: {
      primary: '#f97316',
      secondary: '#ef4444',
      sky: '#1c1917',
      grid: '#ea580c'
    },
    unlockLevel: 3,
    previewPrompt: 'Volcanic magma caldera arena with glowing lava rivers and floating obsidian platforms.'
  },
  {
    id: 'arena_glacial_apex',
    name: 'Glacial Apex',
    description: 'High-altitude frozen arena with low friction icy physics and blinding snow squalls.',
    difficulty: 'Hard',
    colorTheme: {
      primary: '#38bdf8',
      secondary: '#818cf8',
      sky: '#082f49',
      grid: '#0284c7'
    },
    unlockLevel: 6,
    previewPrompt: 'Glacial apex frozen mountain combat arena with crystalline ice pillars and auroras.'
  },
  {
    id: 'arena_quantum_void',
    name: 'Quantum Void',
    description: 'Zero-gravity interdimensional sector floating in deep space with temporal distortion zones.',
    difficulty: 'Extreme',
    colorTheme: {
      primary: '#ec4899',
      secondary: '#8b5cf6',
      sky: '#030712',
      grid: '#d946ef'
    },
    unlockLevel: 10,
    previewPrompt: 'Interdimensional quantum void space arena with stellar nebulas and floating neon rings.'
  }
];

export const leaderboardsData: LeaderboardEntry[] = [
  { rank: 1, username: 'CyberKnight_X', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80', elo: 2480, wins: 340, winRate: '78.2%', tier: 'Grandmaster' },
  { rank: 2, username: 'VortexQueen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', elo: 2315, wins: 295, winRate: '74.6%', tier: 'Grandmaster' },
  { rank: 3, username: 'ApexVelocity', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80', elo: 2190, wins: 260, winRate: '71.1%', tier: 'Diamond' },
  { rank: 4, username: 'RaihanVGT', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', elo: 2050, wins: 210, winRate: '68.5%', tier: 'Diamond' },
  { rank: 5, username: 'ZeroGravity', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80', elo: 1980, wins: 185, winRate: '66.0%', tier: 'Platinum' },
  { rank: 6, username: 'NovaStryker', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', elo: 1890, wins: 160, winRate: '63.4%', tier: 'Platinum' },
];

export const matchHistoryData: MatchHistoryItem[] = [
  { id: 'mh_1', date: 'Today, 14:25', arenaName: 'Neon Cyber Grid', mode: 'Online PvP', opponent: 'CyberKnight_X', result: 'Win', score: '3 - 1', kills: 8, deaths: 3, eloChange: +24 },
  { id: 'mh_2', date: 'Today, 12:10', arenaName: 'Magma Caldera', mode: 'Tournament', opponent: 'VortexQueen', result: 'Loss', score: '1 - 3', kills: 5, deaths: 7, eloChange: -16 },
  { id: 'mh_3', date: 'Yesterday, 21:40', arenaName: 'Glacial Apex', mode: 'Online PvP', opponent: 'ApexVelocity', result: 'Win', score: '3 - 2', kills: 9, deaths: 6, eloChange: +19 },
  { id: 'mh_4', date: 'Yesterday, 19:15', arenaName: 'Quantum Void', mode: 'Local Match', opponent: 'Bot Level 3', result: 'Win', score: '3 - 0', kills: 7, deaths: 1, eloChange: +12 },
];

export const tournamentsData: Tournament[] = [
  { id: 'tourn_1', name: 'Vortex Championship Series S4', prizePool: '$5,000 USD + Neon Badge', startDate: 'Saturday, 18:00 UTC', participantsCount: 64, maxParticipants: 64, status: 'Live', arenaName: 'Neon Cyber Grid', joined: true },
  { id: 'tourn_2', name: 'Magma Caldera Blitz Cup', prizePool: '$2,500 USD', startDate: 'Sunday, 20:00 UTC', participantsCount: 28, maxParticipants: 32, status: 'Upcoming', arenaName: 'Magma Caldera', joined: false },
  { id: 'tourn_3', name: 'Interdimensional Grand Prix', prizePool: '$10,000 USD + Exclusive Hover Skin', startDate: 'Next Week', participantsCount: 12, maxParticipants: 128, status: 'Upcoming', arenaName: 'Quantum Void', joined: false },
];
