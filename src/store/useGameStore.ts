import { create } from 'zustand';
import { getCountriesByRegion } from '../data/countries';
import type { Country } from '../data/countries';
import type { GameStore, GameMode, InputMethod, GameModeType, Question } from '../types';

function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getSmartDistractors(correctCountry: Country, allCountries: Country[], count: number = 3): string[] {
  const sameRegion = allCountries.filter(c => 
    c.id !== correctCountry.id && c.region === correctCountry.region
  );
  
  const distractorPool = sameRegion.length >= count 
    ? sameRegion 
    : allCountries.filter(c => c.id !== correctCountry.id);
  
  const shuffled = shuffle(distractorPool);
  return shuffled.slice(0, count).map(c => c.capital);
}

function generateQuestion(
  allCountries: Country[],
  gameMode: GameMode
): Question {
  const country = allCountries[Math.floor(Math.random() * allCountries.length)];
  
  let type: 'flag' | 'capital';
  if (gameMode === 'FLAGS') {
    type = 'flag';
  } else if (gameMode === 'CAPITALS') {
    type = 'capital';
  } else {
    type = Math.random() > 0.5 ? 'flag' : 'capital';
  }

  const reverseQuestion = type === 'capital' && Math.random() > 0.5;
  
  let correctAnswer: string;
  let options: string[];

  if (type === 'flag') {
    correctAnswer = country.name.common;
    const distractors = shuffle(
      allCountries.filter(c => c.id !== country.id)
    ).slice(0, 3).map(c => c.name.common);
    options = shuffle([correctAnswer, ...distractors]);
  } else {
    if (reverseQuestion) {
      correctAnswer = country.name.common;
      const distractors = getSmartDistractors(country, allCountries, 3);
      options = shuffle([correctAnswer, ...distractors]);
    } else {
      correctAnswer = country.capital;
      const distractors = getSmartDistractors(country, allCountries, 3);
      options = shuffle([correctAnswer, ...distractors]);
    }
  }

  return { country, type, reverseQuestion, options, correctAnswer };
}

export const useGameStore = create<GameStore>((set, get) => ({
  score: 0,
  streak: 0,
  lives: 3,
  bestStreak: 0,
  gameMode: 'FLAGS',
  inputMethod: 'CHOICE',
  gameModeType: 'peaceful',
  isPlaying: false,
  currentQuestion: null,
  questionNumber: 0,
  totalQuestions: 10,
  correctAnswers: 0,
  wrongAnswers: 0,
  timePerQuestion: 10,
  questionStartTime: 0,
  region: 'All',

  startGame: () => {
    const { gameMode, region } = get();
    const filteredCountries = getCountriesByRegion(region);
    const shuffledCountries = shuffle(filteredCountries).slice(0, 50);
    const question = generateQuestion(shuffledCountries, gameMode);
    
    set({
      isPlaying: true,
      score: 0,
      streak: 0,
      lives: 3,
      correctAnswers: 0,
      wrongAnswers: 0,
      questionNumber: 1,
      currentQuestion: question,
      questionStartTime: Date.now(),
    });
  },

  endGame: () => {
    const { streak, bestStreak } = get();
    set({
      isPlaying: false,
      currentQuestion: null,
      bestStreak: Math.max(streak, bestStreak),
    });
  },

  answerQuestion: (answer: string) => {
    const { currentQuestion, inputMethod, gameModeType, streak, lives, score, questionStartTime } = get();
    
    if (!currentQuestion) return { correct: false, points: 0 };

    let isCorrect = false;

    if (inputMethod === 'CHOICE') {
      isCorrect = answer === currentQuestion.correctAnswer;
    } else {
      const normalizedAnswer = answer.toLowerCase().replace(/\s+/g, ' ').trim();
      const acceptedNames = [
        currentQuestion.correctAnswer.toLowerCase(),
        ...currentQuestion.country.name.accepted.map(n => n.toLowerCase())
      ];
      isCorrect = acceptedNames.some(name => {
        const normalizedName = name.replace(/\s+/g, ' ').trim();
        return normalizedAnswer === normalizedName || 
               normalizedAnswer.includes(normalizedName) ||
               normalizedName.includes(normalizedAnswer);
      });
    }

    const secondsTaken = (Date.now() - questionStartTime) / 1000;
    
    let basePoints = currentQuestion.type === 'flag' ? 100 : 150;
    let multiplier = inputMethod === 'TYPING' ? 2.0 : 1.0;
    const speedBonus = Math.max(0, 10 - secondsTaken) * 10;
    const streakMultiplier = Math.min(2.0, 1 + (streak / 10));
    
    const points = isCorrect 
      ? Math.round((basePoints + speedBonus) * multiplier * streakMultiplier) 
      : 0;

    set({
      score: score + points,
      streak: isCorrect ? streak + 1 : 0,
      lives: isCorrect ? lives : (gameModeType === 'competitive' ? lives - 1 : lives),
      correctAnswers: isCorrect ? get().correctAnswers + 1 : get().correctAnswers,
      wrongAnswers: isCorrect ? get().wrongAnswers : get().wrongAnswers + 1,
      bestStreak: Math.max(get().streak, get().bestStreak),
    });

    return { correct: isCorrect, points };
  },

  nextQuestion: () => {
    const { gameMode, questionNumber, totalQuestions, region } = get();
    
    if (questionNumber >= totalQuestions) {
      get().endGame();
      return;
    }

    const filteredCountries = getCountriesByRegion(region);
    const shuffledCountries = shuffle(filteredCountries).slice(0, 50);
    const question = generateQuestion(shuffledCountries, gameMode);

    set({
      currentQuestion: question,
      questionNumber: questionNumber + 1,
      questionStartTime: Date.now(),
    });
  },

  setGameMode: (mode: GameMode) => set({ gameMode: mode }),
  setInputMethod: (method: InputMethod) => set({ inputMethod: method }),
  setGameModeType: (type: GameModeType) => set({ gameModeType: type }),
  setRegion: (region: string) => set({ region }),

  resetGame: () => set({
    score: 0,
    streak: 0,
    lives: 3,
    bestStreak: 0,
    isPlaying: false,
    currentQuestion: null,
    questionNumber: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
  }),
}));

export { generateQuestion, shuffle, getSmartDistractors };
