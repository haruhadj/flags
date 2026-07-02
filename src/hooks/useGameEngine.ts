import { useCallback, useEffect, useRef, useState } from 'react';
import { useGameStore } from '../store/useGameStore';
import { countries } from '../data/countries';

export function useGameEngine() {
  const {
    currentQuestion,
    answerQuestion,
    nextQuestion,
    isPlaying,
    questionNumber,
    totalQuestions,
    lives,
    gameModeType,
    timePerQuestion,
    questionStartTime,
  } = useGameStore();

  const [timeLeft, setTimeLeft] = useState(timePerQuestion);
  const [showFeedback, setShowFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const nextFlagRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isPlaying || gameModeType !== 'competitive') return;

    const interval = setInterval(() => {
      const elapsed = (Date.now() - questionStartTime) / 1000;
      const remaining = Math.max(0, timePerQuestion - elapsed);
      setTimeLeft(remaining);

      if (remaining <= 0) {
        handleAnswer('');
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, gameModeType, questionStartTime, timePerQuestion, currentQuestion]);

  const handleAnswer = useCallback((answer: string) => {
    if (showFeedback || !currentQuestion) return;

    setSelectedAnswer(answer);
    const result = answerQuestion(answer);
    setShowFeedback(result.correct ? 'correct' : 'wrong');

    setTimeout(() => {
      setShowFeedback(null);
      setSelectedAnswer(null);
      nextQuestion();
    }, 800);
  }, [answerQuestion, nextQuestion, currentQuestion, showFeedback]);

  useEffect(() => {
    if (!currentQuestion) return;
    
    const remaining = countries.filter(c => c.id !== currentQuestion.country.id);
    const random = remaining[Math.floor(Math.random() * remaining.length)];
    nextFlagRef.current = random.flag;
  }, [currentQuestion, questionNumber]);

  return {
    currentQuestion,
    handleAnswer,
    timeLeft,
    showFeedback,
    selectedAnswer,
    isPlaying,
    questionNumber,
    totalQuestions,
    lives,
    gameModeType,
    nextFlagRef,
  };
}
