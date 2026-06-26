/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PhonemeType = 'consonant' | 'vowel';

export type PhonemeSubtype =
  | 'short-vowel'
  | 'long-vowel'
  | 'diphthong'
  | 'consonant-single'
  | 'consonant-digraph'
  | 'vowel-digraph';

export interface PhonicsExample {
  word: string;
  highlight: string; // The part of the word representing the phoneme
  position: 'start' | 'middle' | 'end';
  ukNote?: string; // Specific note for UK pronunciation or spelling
}

export interface Phoneme {
  id: string; // unique identifier
  grapheme: string; // primary spelling, e.g., "p", "sh", "ai"
  ipa: string; // IPA transcription, e.g., "/p/", "/ʃ/", "/eɪ/"
  name: string; // Friendly name for primary schoolers
  type: PhonemeType;
  subtype: PhonemeSubtype;
  pronunciationGuide: string; // Dynamic UK description
  examples: PhonicsExample[];
  spellingVariations: string[]; // Alternate graphemes for same sound (e.g., /f/ -> f, ff, ph, gh)
  ukSpellingConvention?: string; // explicitly details UK vs US (e.g. "colour" or "theatre")
  soundMouthImage?: string; // Brief description of what mouth looks like
}

export type AppView = 'dashboard' | 'explore' | 'games' | 'settings' | 'about';

export type DyslexiaFont = 'comic' | 'lexend' | 'atkinson' | 'sans';

export type DyslexiaTheme =
  | 'cream' // Warm pastel cream (reduces ocular glare)
  | 'yellow' // Soft yellow overlay (classic dyslexia aid)
  | 'blue' // Cool soft blue (helps with visual crowding)
  | 'high-contrast-light' // Traditional dark text on white
  | 'high-contrast-dark'; // Light text on black (sensitive to glare but good for some)

export type DyslexiaFontSize = 'md' | 'lg' | 'xl';

export type DyslexiaLetterSpacing = 'normal' | 'wide' | 'wider';

export interface DyslexiaSettings {
  font: DyslexiaFont;
  theme: DyslexiaTheme;
  fontSize: DyslexiaFontSize;
  letterSpacing: DyslexiaLetterSpacing;
  speechRate: number; // 0.5 (slow) to 1.5 (fast)
  speechPitch: number; // 0.8 to 1.5
  simplifyVisuals: boolean; // distraction-free, hides background accents
  useHighContrastText: boolean; // extra strong text weight / outline
}

export type GameType = 'sound-to-letter' | 'letter-to-sound' | 'fill-blank' | 'sort-sounds';

export type GameComplexity = 'easy' | 'medium' | 'hard';

export interface GameRound {
  id: string;
  targetPhoneme: Phoneme;
  questionText: string;
  audioTextToSpeak: string; // Text string passed to SpeechSynthesis
  options: Phoneme[]; // Multi-choice alternatives
  wordContext?: string; // E.g., "c _ t" for "cat"
  wordComplete?: string; // E.g., "cat"
  hintText: string;
}

export interface GameSession {
  gameType: GameType;
  complexity: GameComplexity;
  rounds: GameRound[];
  currentRoundIndex: number;
  score: number;
  incorrectAttempts: number;
  completed: boolean;
  history: {
    roundIndex: number;
    wasCorrectFirstTime: boolean;
    attempts: number;
  }[];
}
