import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Flame, Trophy } from 'lucide-react';
import { useGameStore } from './store/useGameStore';
import { SettingsOverlay, QuestionCard, ResultsModal } from './components';

function App() {
  const { isPlaying, score, streak, startGame, resetGame } = useGameStore();
  const [showSettings, setShowSettings] = useState(true);

  const handleStart = () => {
    startGame();
    setShowSettings(false);
  };

  const handlePlayAgain = () => {
    startGame();
  };

  const handleBackToSettings = () => {
    resetGame();
    setShowSettings(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950">
      <header className="p-4 border-b border-zinc-800">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Geography Game
          </h1>
          {isPlaying && (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-orange-400">
                <Flame className="w-5 h-5" />
                <span className="font-bold">{streak}</span>
              </div>
              <div className="flex items-center gap-1 text-yellow-400">
                <Trophy className="w-5 h-5" />
                <span className="font-bold">{score}</span>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4">
        <AnimatePresence mode="wait">
          {showSettings && <SettingsOverlay onStart={handleStart} />}
        </AnimatePresence>

        {isPlaying && (
          <AnimatePresence mode="wait">
            <QuestionCard />
          </AnimatePresence>
        )}

        <AnimatePresence>
          {!isPlaying && !showSettings && (
            <ResultsModal onPlayAgain={handlePlayAgain} onSettings={handleBackToSettings} />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
