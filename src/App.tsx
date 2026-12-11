import React, { useState, useEffect } from 'react';
import { UserProfile, MatchRoom } from './types';
import { defaultUserProfile } from './data/mockData';
import { Navbar } from './components/Navbar';
import { TitleScreen } from './components/TitleScreen';
import { LobbyRoom } from './components/LobbyRoom';
import { GameCanvas } from './components/GameCanvas';
import { ArenasView } from './components/ArenasView';
import { TournamentsView } from './components/TournamentsView';
import { LeaderboardView } from './components/LeaderboardView';
import { MatchHistoryView } from './components/MatchHistoryView';
import { ProgressionView } from './components/ProgressionView';
import { LoginModal } from './components/LoginModal';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [user, setUser] = useState<UserProfile>(defaultUserProfile);
  const [isLoginOpen, setIsLoginOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [muted, setMuted] = useState<boolean>(false);

  const [activeMatchConfig, setActiveMatchConfig] = useState<{
    mode: 'local' | 'online';
    arenaId: string;
    state: 'setup' | 'lobby' | 'playing';
  } | null>(null);

  // Sync dark class on html
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleStartMatch = (mode: 'local' | 'online', arenaId: string) => {
    setActiveMatchConfig({
      mode,
      arenaId,
      state: 'lobby',
    });
  };

  const handleLaunchGame = (room: MatchRoom) => {
    setActiveMatchConfig((prev) => (prev ? { ...prev, state: 'playing' } : null));
  };

  const handleGameOver = (result: 'Win' | 'Loss', score: string, kills: number, deaths: number) => {
    setUser((prev) => ({
      ...prev,
      elo: result === 'Win' ? prev.elo + 24 : Math.max(1000, prev.elo - 16),
      wins: result === 'Win' ? prev.wins + 1 : prev.wins,
      losses: result === 'Loss' ? prev.losses + 1 : prev.losses,
      xp: prev.xp + 250,
      credits: prev.credits + (result === 'Win' ? 150 : 50),
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-purple-500 selection:text-white">
      {/* Top Bar Navigation Contract */}
      <Navbar
        currentView={currentView}
        setCurrentView={(view) => {
          setActiveMatchConfig(null);
          setCurrentView(view);
        }}
        user={user}
        onOpenLogin={() => setIsLoginOpen(true)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        muted={muted}
        setMuted={setMuted}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activeMatchConfig ? (
          activeMatchConfig.state === 'lobby' ? (
            <LobbyRoom
              user={user}
              mode={activeMatchConfig.mode}
              arenaId={activeMatchConfig.arenaId}
              onLaunchGame={handleLaunchGame}
              onBack={() => setActiveMatchConfig(null)}
            />
          ) : (
            <GameCanvas
              room={{
                id: 'active_room_1',
                name: 'Vortex PvP Room',
                arenaId: activeMatchConfig.arenaId,
                mode: activeMatchConfig.mode,
                hostId: user.id,
                players: [],
                maxPlayers: 2,
                status: 'playing',
              }}
              user={user}
              onGameOver={handleGameOver}
              onReturnHome={() => setActiveMatchConfig(null)}
            />
          )
        ) : (
          <>
            {currentView === 'home' && (
              <TitleScreen
                user={user}
                onStartMatch={handleStartMatch}
                onOpenArenas={() => setCurrentView('arenas')}
                onOpenTournaments={() => setCurrentView('tournaments')}
              />
            )}
            {currentView === 'arenas' && (
              <ArenasView
                onSelectArena={(arenaId) => {
                  handleStartMatch('online', arenaId);
                }}
              />
            )}
            {currentView === 'tournaments' && <TournamentsView />}
            {currentView === 'leaderboard' && <LeaderboardView />}
            {currentView === 'history' && <MatchHistoryView />}
          </>
        )}
      </main>

      {/* Profile / Login Modal */}
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} user={user} setUser={setUser} />
    </div>
  );
}
