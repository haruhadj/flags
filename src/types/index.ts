import { Country } from '../data/countries';

export interface Question {
  country: Country;
  type: 'flag' | 'capital';
  reverseQuestion: boolean;
  options: string[];
  correctAnswer: string;
}

export type GameMode = 'FLAGS' | 'CAPITALS' | 'MIXED';
export type InputMethod = 'CHOICE' | 'TYPING';
export type GameModeType = 'peaceful' | 'competitive';

export interface GameState {
  score: number;
  streak: number;
  lives: number;
  bestStreak: number;
  gameMode: GameMode;
  inputMethod: InputMethod;
  gameModeType: GameModeType;
  isPlaying: boolean;
  currentQuestion: Question | null;
  questionNumber: number;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  timePerQuestion: number;
  questionStartTime: number;
  region: string;
}

export interface GameActions {
  startGame: () => void;
  endGame: () => void;
  answerQuestion: (answer: string) => { correct: boolean; points: number };
  nextQuestion: () => void;
  setGameMode: (mode: GameMode) => void;
  setInputMethod: (method: InputMethod) => void;
  setGameModeType: (type: GameModeType) => void;
  setRegion: (region: string) => void;
  resetGame: () => void;
}

export type GameStore = GameState & GameActions;
