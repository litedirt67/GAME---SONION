export type UserRole = 'guest' | 'logged_in';

export interface UserProfile {
  id: string;
  username: string;
  avatar: string;
  role: UserRole;
  elo: number;
  level: number;
  xp: number;
  nextLevelXp: number;
  wins: number;
  losses: number;
  credits: number;
  equippedSkin: string;
}

export interface Arena {
  id: string;
  name: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Extreme';
  colorTheme: {
    primary: string;
    secondary: string;
    sky: string;
    grid: string;
  };
  unlockLevel: number;
  previewPrompt: string;
}

export interface RoomPlayer {
  id: string;
  name: string;
  avatar: string;
  ready: boolean;
  isHost: boolean;
  ping: number;
}

export interface MatchRoom {
  id: string;
  name: string;
  arenaId: string;
  mode: 'local' | 'online' | 'tournament';
  hostId: string;
  players: RoomPlayer[];
  maxPlayers: number;
  status: 'lobby' | 'playing' | 'ended';
}

export interface MatchHistoryItem {
  id: string;
  date: string;
  arenaName: string;
  mode: 'Online PvP' | 'Local Match' | 'Tournament';
  opponent: string;
  result: 'Win' | 'Loss';
  score: string;
  kills: number;
  deaths: number;
  eloChange: number;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  avatar: string;
  elo: number;
  wins: number;
  winRate: string;
  tier: 'Grandmaster' | 'Diamond' | 'Platinum' | 'Gold' | 'Silver';
}

export interface Tournament {
  id: string;
  name: string;
  prizePool: string;
  startDate: string;
  participantsCount: number;
  maxParticipants: number;
  status: 'Upcoming' | 'Live' | 'Completed';
  arenaName: string;
  joined: boolean;
}

export interface VoiceMember {
  id: string;
  name: string;
  avatar: string;
  muted: boolean;
  speaking: boolean;
}
