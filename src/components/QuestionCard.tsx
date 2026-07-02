import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useGameEngine } from '../hooks';
import { useGameStore } from '../store/useGameStore';

export function QuestionCard() {
  const { inputMethod } = useGameStore();
  const {
    currentQuestion,
    handleAnswer,
    showFeedback,
    selectedAnswer,
    timeLeft,
    questionNumber,
    totalQuestions,
    lives,
    gameModeType,
  } = useGameEngine();

  const [typingValue, setTypingValue] = useState('');

  if (!currentQuestion) return null;

  const progress = (timeLeft / 10) * 100;

  const getQuestionText = () => {
    if (currentQuestion.type === 'flag') {
      return `Which country does this flag belong to?`;
    }
    if (currentQuestion.reverseQuestion) {
      return `Which country has ${currentQuestion.country.capital} as its capital?`;
    }
    return `What is the capital of ${currentQuestion.country.name.common}?`;
  };

  return (
    <motion.div
      key={currentQuestion.country.id}
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      className="relative"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="text-zinc-400 text-sm">
          Question {questionNumber} / {totalQuestions}
        </span>
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <Heart
              key={i}
              className={`w-5 h-5 ${
                i < lives ? 'text-red-500 fill-red-500' : 'text-zinc-700'
              }`}
            />
          ))}
        </div>
      </div>

      {gameModeType === 'competitive' && (
        <div className="h-2 bg-zinc-800 rounded-full mb-6 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-green-500 to-red-500"
            initial={{ width: '100%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      )}

      {currentQuestion.type === 'flag' && (
        <motion.div
          className="relative w-full aspect-video bg-zinc-800 rounded-xl overflow-hidden mb-6"
          animate={
            showFeedback === 'correct'
              ? { scale: [1, 1.02, 1] }
              : showFeedback === 'wrong'
              ? { x: [0, -10, 10, -10, 10, 0] }
              : {}
          }
          transition={{ duration: 0.4 }}
        >
          <img
            src={currentQuestion.country.flag}
            alt="Flag"
            className="w-full h-full object-contain"
          />
        </motion.div>
      )}

      <h2 className="text-xl font-semibold text-center mb-8">{getQuestionText()}</h2>

      {inputMethod === 'CHOICE' ? (
        <div className="grid grid-cols-2 gap-3">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = option === currentQuestion.correctAnswer;
            const showResult = showFeedback !== null;

            let bgClass = 'bg-zinc-800 hover:bg-zinc-700 border-zinc-700';
            if (showResult) {
              if (isCorrect) {
                bgClass = 'bg-green-500/20 border-green-500 text-green-400';
              } else if (isSelected && !isCorrect) {
                bgClass = 'bg-red-500/20 border-red-500 text-red-400';
              }
            }

            return (
              <motion.button
                key={option}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleAnswer(option)}
                disabled={showFeedback !== null}
                className={`p-4 rounded-xl border-2 text-left font-medium transition-all ${bgClass}`}
              >
                {option}
              </motion.button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          <input
            type="text"
            value={typingValue}
            onChange={(e) => setTypingValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && typingValue.trim()) {
                handleAnswer(typingValue);
                setTypingValue('');
              }
            }}
            placeholder="Type your answer..."
            disabled={showFeedback !== null}
            className="w-full p-4 bg-zinc-800 border-2 border-zinc-700 rounded-xl text-lg focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50"
          />
          <button
            onClick={() => {
              if (typingValue.trim()) {
                handleAnswer(typingValue);
                setTypingValue('');
              }
            }}
            disabled={showFeedback !== null || !typingValue.trim()}
            className="w-full py-4 bg-blue-500 rounded-xl font-bold hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit
          </button>
        </div>
      )}
    </motion.div>
  );
}
