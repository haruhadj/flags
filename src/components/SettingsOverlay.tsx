import { motion } from 'framer-motion';
import { Zap, Target, Trophy } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

interface SettingsOverlayProps {
  onStart: () => void;
}

export function SettingsOverlay({ onStart }: SettingsOverlayProps) {
  const { 
    gameMode, setGameMode, 
    inputMethod, setInputMethod,
    gameModeType, setGameModeType,
    region, setRegion,
  } = useGameStore();

  const modes: { value: 'FLAGS' | 'CAPITALS' | 'MIXED'; label: string; icon: React.ReactNode }[] = [
    { value: 'FLAGS', label: 'Flags', icon: <Target className="w-5 h-5" /> },
    { value: 'CAPITALS', label: 'Capitals', icon: <Zap className="w-5 h-5" /> },
    { value: 'MIXED', label: 'Mixed', icon: <Trophy className="w-5 h-5" /> },
  ];

  const inputModes: { value: 'CHOICE' | 'TYPING'; label: string }[] = [
    { value: 'CHOICE', label: 'Multiple Choice' },
    { value: 'TYPING', label: 'Typing' },
  ];

  const gameModes: { value: 'peaceful' | 'competitive'; label: string; description: string }[] = [
    { value: 'peaceful', label: 'Peaceful', description: 'No timer, unlimited lives' },
    { value: 'competitive', label: 'Competitive', description: '10s timer, 3 lives' },
  ];

  const regions = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-zinc-900 rounded-2xl p-6 md:p-8 max-w-md w-full border border-zinc-800"
      >
        <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Geography Game
        </h1>

        <div className="space-y-6">
          <div>
            <label className="text-sm text-zinc-400 mb-2 block">Game Mode</label>
            <div className="grid grid-cols-3 gap-2">
              {modes.map((mode) => (
                <button
                  key={mode.value}
                  onClick={() => setGameMode(mode.value)}
                  className={`p-3 rounded-lg border flex flex-col items-center gap-1 transition-all ${
                    gameMode === mode.value
                      ? 'border-blue-500 bg-blue-500/20 text-blue-400'
                      : 'border-zinc-700 text-zinc-400 hover:border-zinc-600'
                  }`}
                >
                  {mode.icon}
                  <span className="text-sm">{mode.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm text-zinc-400 mb-2 block">Input Method</label>
            <div className="grid grid-cols-2 gap-2">
              {inputModes.map((mode) => (
                <button
                  key={mode.value}
                  onClick={() => setInputMethod(mode.value)}
                  className={`p-3 rounded-lg border transition-all ${
                    inputMethod === mode.value
                      ? 'border-purple-500 bg-purple-500/20 text-purple-400'
                      : 'border-zinc-700 text-zinc-400 hover:border-zinc-600'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm text-zinc-400 mb-2 block">Game Style</label>
            <div className="grid grid-cols-2 gap-2">
              {gameModes.map((mode) => (
                <button
                  key={mode.value}
                  onClick={() => setGameModeType(mode.value)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    gameModeType === mode.value
                      ? 'border-green-500 bg-green-500/20 text-green-400'
                      : 'border-zinc-700 text-zinc-400 hover:border-zinc-600'
                  }`}
                >
                  <div className="font-medium">{mode.label}</div>
                  <div className="text-xs opacity-70">{mode.description}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm text-zinc-400 mb-2 block">Region</label>
            <div className="grid grid-cols-3 gap-2">
              {regions.map((r) => (
                <button
                  key={r}
                  onClick={() => setRegion(r)}
                  className={`p-2 rounded-lg border text-sm transition-all ${
                    region === r
                      ? 'border-amber-500 bg-amber-500/20 text-amber-400'
                      : 'border-zinc-700 text-zinc-400 hover:border-zinc-600'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={onStart}
            className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity"
          >
            Start Game
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
