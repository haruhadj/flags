import { motion } from 'framer-motion';
import { Trophy, Target, TrendingUp, Share2, RotateCcw } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

interface ResultsModalProps {
  onPlayAgain: () => void;
  onSettings: () => void;
}

export function ResultsModal({ onPlayAgain, onSettings }: ResultsModalProps) {
  const { score, correctAnswers, bestStreak, questionNumber } = useGameStore();

  const accuracy = questionNumber > 0 ? Math.round((correctAnswers / questionNumber) * 100) : 0;
  
  const shareText = `🏆 Geography Game Results!\n\n⭐ Score: ${score}\n🎯 Accuracy: ${accuracy}%\n🔥 Best Streak: ${bestStreak}\n\nCan you beat my score?`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ text: shareText });
    } else {
      navigator.clipboard.writeText(shareText);
      alert('Results copied to clipboard!');
    }
  };

  const grade = accuracy >= 90 ? 'S' : accuracy >= 80 ? 'A' : accuracy >= 70 ? 'B' : accuracy >= 60 ? 'C' : 'D';
  const gradeColors: Record<string, string> = {
    S: 'from-yellow-400 to-amber-500',
    A: 'from-green-400 to-emerald-500',
    B: 'from-blue-400 to-cyan-500',
    C: 'from-purple-400 to-violet-500',
    D: 'from-red-400 to-rose-500',
  };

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
        className="bg-zinc-900 rounded-2xl p-6 md:p-8 max-w-md w-full border border-zinc-800 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className={`w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br ${gradeColors[grade]} flex items-center justify-center`}
        >
          <span className="text-5xl font-black">{grade}</span>
        </motion.div>

        <h2 className="text-2xl font-bold mb-2">Game Over!</h2>
        <p className="text-zinc-400 mb-8">You completed all {questionNumber} questions</p>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-zinc-800 rounded-xl p-4">
            <Trophy className="w-6 h-6 mx-auto mb-2 text-yellow-400" />
            <div className="text-2xl font-bold">{score}</div>
            <div className="text-sm text-zinc-400">Score</div>
          </div>
          <div className="bg-zinc-800 rounded-xl p-4">
            <Target className="w-6 h-6 mx-auto mb-2 text-green-400" />
            <div className="text-2xl font-bold">{accuracy}%</div>
            <div className="text-sm text-zinc-400">Accuracy</div>
          </div>
          <div className="bg-zinc-800 rounded-xl p-4">
            <TrendingUp className="w-6 h-6 mx-auto mb-2 text-blue-400" />
            <div className="text-2xl font-bold">{correctAnswers}</div>
            <div className="text-sm text-zinc-400">Correct</div>
          </div>
          <div className="bg-zinc-800 rounded-xl p-4">
            <TrendingUp className="w-6 h-6 mx-auto mb-2 text-orange-400 -scale-x-100" />
            <div className="text-2xl font-bold">{bestStreak}</div>
            <div className="text-sm text-zinc-400">Best Streak</div>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={onPlayAgain}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Play Again
          </button>
          <button
            onClick={handleShare}
            className="w-full py-3 bg-zinc-800 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-700 transition-colors"
          >
            <Share2 className="w-5 h-5" />
            Share Results
          </button>
          <button
            onClick={onSettings}
            className="w-full py-3 text-zinc-400 hover:text-white transition-colors"
          >
            Change Settings
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
