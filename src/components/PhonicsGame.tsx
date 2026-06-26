/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Phoneme, DyslexiaSettings, GameRound, GameType, GameComplexity } from '../types';
import { phonemesData } from '../data/phonicsData';
import { speakPhoneme, speakText, speakSuccess, speakTryAgain } from '../utils/speech';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, Star, Award, RotateCcw, Play, CheckCircle, HelpCircle, Flame, ArrowRight } from 'lucide-react';

interface PhonicsGameProps {
  settings: DyslexiaSettings;
}

export default function PhonicsGame({ settings }: PhonicsGameProps) {
  // Game Setup State
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameType, setGameType] = useState<GameType>('sound-to-letter');
  const [complexity, setComplexity] = useState<GameComplexity>('easy');
  
  // Active Session State
  const [rounds, setRounds] = useState<GameRound[]>([]);
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [incorrectAttempts, setIncorrectAttempts] = useState(0);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  
  // Celebration Overlay & Feedback State
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiParticles, setConfettiParticles] = useState<{ id: number; x: number; y: number; color: string; size: number }[]>([]);

  // Filter phonemes based on complexity
  const getCandidatePhonemes = (comp: GameComplexity): Phoneme[] => {
    const easyConsonants = ['consonant_p', 'consonant_b', 'consonant_t', 'consonant_d', 'consonant_k', 'consonant_g', 'consonant_h', 'consonant_m', 'consonant_n', 'consonant_l', 'consonant_r'];
    const easyVowels = ['short_a', 'short_e', 'short_i', 'short_o', 'short_u'];
    
    if (comp === 'easy') {
      return phonemesData.filter(p => easyConsonants.includes(p.id) || easyVowels.includes(p.id));
    } else if (comp === 'medium') {
      const mediumPhonemes = ['short_oo', 'long_ee', 'long_oo', 'long_ar', 'long_or', 'long_ur', 'schwa', 'consonant_f', 'consonant_v', 'consonant_s', 'consonant_z', 'consonant_w', 'consonant_y', 'consonant_sh', 'consonant_ch', 'consonant_j', 'consonant_ng', 'consonant_th_unvoiced', 'consonant_th_voiced'];
      return phonemesData.filter(p => easyConsonants.includes(p.id) || easyVowels.includes(p.id) || mediumPhonemes.includes(p.id));
    } else {
      // Hard: all sounds
      return phonemesData;
    }
  };

  // Generate 5 game rounds
  const generateGame = () => {
    const candidates = getCandidatePhonemes(complexity);
    if (candidates.length < 3) return;

    // Shuffle candidates
    const shuffledTargets = [...candidates].sort(() => 0.5 - Math.random());
    const roundCount = Math.min(5, shuffledTargets.length);
    const gameRounds: GameRound[] = [];

    for (let i = 0; i < roundCount; i++) {
      const target = shuffledTargets[i];
      
      // Select 2 unique distractors of the same type (vowel/consonant) if possible, or any distractor
      let distractors = candidates.filter(p => p.id !== target.id);
      
      // Try to find distractors of the same type to make it an educational challenge
      const sameTypeDistractors = distractors.filter(p => p.type === target.type);
      if (sameTypeDistractors.length >= 2) {
        distractors = sameTypeDistractors;
      }
      
      const chosenDistractors = distractors.sort(() => 0.5 - Math.random()).slice(0, 2);
      const options = [target, ...chosenDistractors].sort(() => 0.5 - Math.random());

      // Word details for Fill Blank mode
      let wordContext = '';
      let wordComplete = '';
      let hintText = '';
      let audioTextToSpeak = '';
      let questionText = '';

      const example = target.examples[0] || { word: 'test', highlight: target.grapheme, position: 'start' };
      wordComplete = example.word;
      
      // Construct a fill in the blank like "c _ t"
      const blankString = '_'.repeat(example.highlight.length);
      wordContext = example.word.replace(example.highlight, ` ${blankString} `);
      
      if (gameType === 'sound-to-letter') {
        questionText = "Which letter match the sound you hear? Listen closely!";
        audioTextToSpeak = `Can you find the letters that make the sound... ${target.grapheme}... like in ${example.word}.`;
        hintText = `This sound is in the word: ${example.word}.`;
      } else if (gameType === 'letter-to-sound') {
        questionText = `Listen to the options. Which sound matches the letters below?`;
        audioTextToSpeak = `Match the sound of the letters... ${target.grapheme}.`;
        hintText = `Try saying ${target.grapheme} out loud to help you match!`;
      } else if (gameType === 'fill-blank') {
        questionText = `Finish the word! Which letters complete the UK word: ${example.word}?`;
        audioTextToSpeak = `The word is ${example.word}. Can you complete the blank?`;
        hintText = `The word is ${example.word}. It has a ${target.name} sound.`;
      }

      gameRounds.push({
        id: `round-${i}-${target.id}`,
        targetPhoneme: target,
        questionText,
        audioTextToSpeak,
        options,
        wordContext,
        wordComplete,
        hintText
      });
    }

    setRounds(gameRounds);
    setCurrentRoundIndex(0);
    setSelectedOptionId(null);
    setIsCorrect(null);
    setIncorrectAttempts(0);
    setScore(0);
    setCompleted(false);
    setIsPlaying(true);
    setFeedbackMessage('Let\'s go!');
  };

  const activeRound = rounds[currentRoundIndex];

  // Play the round's main audio instruction
  const playRoundInstruction = () => {
    if (!activeRound) return;
    
    if (gameType === 'sound-to-letter' || gameType === 'fill-blank') {
      speakPhoneme(activeRound.targetPhoneme, settings.speechRate, settings.speechPitch);
    } else {
      speakText(activeRound.audioTextToSpeak, settings.speechRate, settings.speechPitch);
    }
  };

  // Play a specific option's sound (Letter to Sound mode, or checking cards)
  const playOptionSound = (phoneme: Phoneme, e: React.MouseEvent) => {
    e.stopPropagation();
    speakPhoneme(phoneme, settings.speechRate, settings.speechPitch);
  };

  // Trigger round start speech on turn
  useEffect(() => {
    if (isPlaying && activeRound && !completed) {
      // Small timeout to let screen transition finish before speaking
      const timer = setTimeout(() => {
        playRoundInstruction();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, currentRoundIndex, gameType]);

  // Handle Option Selection
  const handleSelectOption = (phoneme: Phoneme) => {
    if (isCorrect === true) return; // Prevent clicking after guessing right
    
    setSelectedOptionId(phoneme.id);
    const correct = phoneme.id === activeRound.targetPhoneme.id;

    if (correct) {
      setIsCorrect(true);
      const isFirstTry = incorrectAttempts === 0;
      if (isFirstTry) {
        setScore(prev => prev + 1);
      }
      
      // Trigger Confetti & Success Audio
      const successPhrase = speakSuccess(settings.speechRate, settings.speechPitch);
      setFeedbackMessage(successPhrase);
      triggerCelebration();
    } else {
      setIsCorrect(false);
      setIncorrectAttempts(prev => prev + 1);
      const tryAgainPhrase = speakTryAgain(settings.speechRate, settings.speechPitch);
      setFeedbackMessage(tryAgainPhrase);
    }
  };

  // Proceed to next round or finish
  const handleNextRound = () => {
    setSelectedOptionId(null);
    setIsCorrect(null);
    setIncorrectAttempts(0);
    setFeedbackMessage('');

    if (currentRoundIndex + 1 < rounds.length) {
      setCurrentRoundIndex(prev => prev + 1);
    } else {
      setCompleted(true);
      // Speak final game feedback
      const finalScorePercentage = (score / rounds.length) * 100;
      let finalFeedback = `Jolly good! You scored ${score} out of ${rounds.length}!`;
      if (finalScorePercentage === 100) {
        finalFeedback = `Amazing! Absolute perfection! You scored ${score} out of ${rounds.length}! A true Phonics King or Queen!`;
      } else if (finalScorePercentage >= 60) {
        finalFeedback = `Splendid job! You scored ${score} out of ${rounds.length}! Keep exploring!`;
      }
      speakText(finalFeedback, settings.speechRate, settings.speechPitch);
    }
  };

  // Confetti triggering helper
  const triggerCelebration = () => {
    setShowConfetti(true);
    const particles = [];
    const colors = ['#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#ef4444'];
    
    for (let i = 0; i < 40; i++) {
      particles.push({
        id: i,
        x: Math.random() * 100, // percentage x
        y: Math.random() * 40 + 60, // percentage y starting from middle/bottom
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 12 + 8 // random size
      });
    }
    setConfettiParticles(particles);

    setTimeout(() => {
      setShowConfetti(false);
    }, 4000);
  };

  const getGameTypeTitle = (type: GameType) => {
    switch (type) {
      case 'sound-to-letter': return '👂 Match Sound to Letter';
      case 'letter-to-sound': return '👁️ Match Letter to Sound';
      case 'fill-blank': return '✍️ Complete the UK Word';
      default: return 'Game';
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* 1. GAME SELECTOR SCREEN */}
      {!isPlaying && (
        <div className="bg-white border-4 border-stone-800 rounded-3xl p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(41,37,36,1)] space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-4xl font-black text-stone-900 flex justify-center items-center gap-2">
              <Award className="w-10 h-10 text-amber-500 animate-bounce" />
              Interactive Phonics Games
            </h2>
            <p className="text-stone-600 text-lg">
              Test your ear and earn golden stars! Fully ad-free, distraction-free, and calibrated for primary school learners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {/* Left Box: Choose Game Type */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-stone-800 flex items-center gap-2">
                <span className="bg-sky-100 text-sky-600 p-1.5 rounded-lg text-sm font-mono">1</span>
                Choose Game Style:
              </h3>
              
              <div className="space-y-3">
                {[
                  {
                    id: 'sound-to-letter' as GameType,
                    title: 'Sound to Letter Matcher',
                    desc: 'Listen to a phonics sound and click the correct matching letters!'
                  },
                  {
                    id: 'letter-to-sound' as GameType,
                    title: 'Letter to Sound Finder',
                    desc: 'See a letters card, listen to audio buttons, and select the right spoken phonics!'
                  },
                  {
                    id: 'fill-blank' as GameType,
                    title: 'Fill in the Blank Word',
                    desc: 'Complete British spelling words by picking the correct missing vowel/consonant digraph!'
                  }
                ].map((g) => (
                  <button
                    key={g.id}
                    id={`game-type-select-${g.id}`}
                    onClick={() => setGameType(g.id)}
                    className={`w-full text-left p-4 rounded-2xl border-3 cursor-pointer transition-all ${
                      gameType === g.id
                        ? 'border-indigo-600 bg-indigo-50/70 shadow-[3px_3px_0px_0px_rgba(79,70,229,1)]'
                        : 'border-stone-200 hover:border-stone-400 bg-stone-50'
                    }`}
                  >
                    <span className="block font-black text-md text-stone-900">{g.title}</span>
                    <span className="block text-xs text-stone-500 mt-1">{g.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Box: Choose Difficulty & Launch */}
            <div className="space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-stone-800 flex items-center gap-2">
                  <span className="bg-amber-100 text-amber-600 p-1.5 rounded-lg text-sm font-mono">2</span>
                  Difficulty Complexity:
                </h3>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'easy' as GameComplexity, label: 'Easy Level', desc: 'Consonants & Short Vowels' },
                    { id: 'medium' as GameComplexity, label: 'Medium Level', desc: 'Adds Long Vowels' },
                    { id: 'hard' as GameComplexity, label: 'Hard Level', desc: 'Adds Double Vowels' }
                  ].map((level) => (
                    <button
                      key={level.id}
                      id={`game-complexity-select-${level.id}`}
                      onClick={() => setComplexity(level.id)}
                      className={`p-3 rounded-xl border-3 cursor-pointer transition-all text-center flex flex-col justify-between ${
                        complexity === level.id
                          ? 'border-amber-500 bg-amber-50 shadow-[2px_2px_0px_0px_rgba(245,158,11,1)]'
                          : 'border-stone-200 hover:border-stone-400 bg-stone-50'
                      }`}
                    >
                      <span className="block font-black text-stone-900 text-sm">{level.label}</span>
                      <span className="block text-[10px] text-stone-500 mt-1 font-sans leading-tight">{level.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Start Button */}
              <button
                id="start-game-btn"
                onClick={generateGame}
                className="w-full py-4 rounded-2xl border-4 border-stone-800 bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-black text-xl flex items-center justify-center gap-2 cursor-pointer shadow-[4px_4px_0px_0px_rgba(41,37,36,1)] transition-transform transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Play className="w-6 h-6 fill-current" />
                Start Phonics Challenge!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. ACTIVE GAMEPLAY SCREEN */}
      {isPlaying && !completed && activeRound && (
        <div className="space-y-6">
          {/* Game Header Tracker */}
          <div className="bg-white border-4 border-stone-800 rounded-2xl p-4 flex flex-wrap justify-between items-center gap-3 shadow-[3px_3px_0px_0px_rgba(41,37,36,1)]">
            <div className="flex items-center gap-2.5">
              <span className="font-extrabold text-stone-800 text-md bg-stone-100 border-2 border-stone-300 py-1.5 px-3 rounded-xl">
                Round {currentRoundIndex + 1} of {rounds.length}
              </span>
              <span className="font-black text-indigo-700 text-sm md:text-md">
                {getGameTypeTitle(gameType)}
              </span>
            </div>

            {/* Score Tracker with Stars */}
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-stone-700 text-sm flex items-center gap-1.5">
                Stars Earned:
              </span>
              <div className="flex gap-0.5 bg-amber-50 border-2 border-amber-200 px-3 py-1 rounded-full items-center">
                {Array.from({ length: rounds.length }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-5 h-5 ${
                      idx < score ? 'text-amber-500 fill-amber-500' : 'text-stone-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Core Question Box */}
          <div className="bg-white border-4 border-stone-800 rounded-3xl p-6 md:p-8 shadow-[5px_5px_0px_0px_rgba(41,37,36,1)] text-center space-y-6 relative overflow-hidden">
            <h3 className="text-xl md:text-2xl font-black text-stone-900 leading-snug">
              {activeRound.questionText}
            </h3>

            {/* Audio Prompt button - Huge and clickable */}
            <div className="flex flex-col items-center justify-center py-4">
              <button
                id="replay-instruction-btn"
                onClick={playRoundInstruction}
                className="group w-28 h-28 rounded-full border-4 border-stone-800 bg-sky-100 hover:bg-sky-200 flex flex-col items-center justify-center shadow-[4px_4px_0px_0px_rgba(41,37,36,1)] transition-transform transform hover:scale-105 active:scale-95 cursor-pointer ring-pulse"
                title="Hear phonic sound again"
              >
                <Volume2 className="w-12 h-12 text-sky-600 stroke-[2.5]" />
                <span className="text-xs font-bold text-sky-800 mt-1 uppercase tracking-wide">Listen</span>
              </button>
              <span className="text-xs text-stone-500 mt-3 font-mono">
                Click to repeat pronunciation with UK voice
              </span>
            </div>

            {/* Fill-in-the-blank Context Display */}
            {gameType === 'fill-blank' && activeRound.wordContext && (
              <div className="py-4 px-6 bg-stone-50 border-3 border-stone-800 rounded-2xl max-w-md mx-auto">
                <span className="block text-4xl font-extrabold tracking-widest text-stone-800 uppercase letter-heavy-bottom select-none">
                  {activeRound.wordContext}
                </span>
                <span className="block text-xs text-stone-500 mt-2">
                  Complete this British spelling word!
                </span>
              </div>
            )}

            {/* Display letters in Letter-to-Sound mode */}
            {gameType === 'letter-to-sound' && (
              <div className="py-4 px-8 bg-indigo-50 border-4 border-indigo-200 rounded-2xl inline-block">
                <span className="text-6xl font-black text-indigo-900 tracking-wider">
                  {activeRound.targetPhoneme.grapheme}
                </span>
                <span className="block text-xs text-indigo-700 mt-1 font-mono">
                  {activeRound.targetPhoneme.ipa}
                </span>
              </div>
            )}

            {/* Multiple Choice Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {activeRound.options.map((option) => {
                const isSelected = selectedOptionId === option.id;
                const isOptionCorrect = option.id === activeRound.targetPhoneme.id;
                
                let buttonStyle = 'border-stone-800 bg-white hover:bg-stone-50 text-stone-900 shadow-[3px_3px_0px_0px_rgba(41,37,36,1)]';
                if (isSelected) {
                  if (isCorrect === true) {
                    buttonStyle = 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-4 ring-emerald-300 shadow-[2px_2px_0px_0px_rgba(5,150,105,1)]';
                  } else if (isCorrect === false) {
                    buttonStyle = 'border-red-500 bg-red-50 text-red-900 ring-4 ring-red-200 line-through opacity-80';
                  }
                }

                return (
                  <button
                    key={option.id}
                    id={`game-option-${option.id}`}
                    onClick={() => handleSelectOption(option)}
                    disabled={isCorrect === true}
                    className={`p-6 rounded-2xl border-4 text-center transition-all cursor-pointer flex flex-col items-center justify-between ${buttonStyle}`}
                  >
                    {/* Visual options content depending on game style */}
                    {gameType === 'letter-to-sound' ? (
                      // Letter-to-sound options are audio buttons
                      <div className="space-y-3 w-full">
                        <div className="w-12 h-12 bg-stone-100 hover:bg-indigo-100 border-2 border-stone-300 rounded-full flex items-center justify-center mx-auto">
                          <Volume2 className="w-5 h-5 text-stone-600" />
                        </div>
                        <span className="block font-bold text-sm text-stone-700 font-sans">Sound Option</span>
                        <button
                          id={`listen-opt-btn-${option.id}`}
                          onClick={(e) => playOptionSound(option, e)}
                          className="w-full py-1 bg-stone-200 hover:bg-stone-300 text-[10px] font-black rounded-lg border uppercase tracking-wider text-stone-800"
                        >
                          Listen First
                        </button>
                      </div>
                    ) : (
                      // Other games display big letters as options
                      <div className="space-y-1">
                        <span className="block text-5xl font-black tracking-wide">
                          {option.grapheme}
                        </span>
                        <span className="block text-xs font-mono text-stone-500">
                          {option.ipa}
                        </span>
                      </div>
                    )}

                    {/* Feedback Icon if checked */}
                    {isSelected && isCorrect === true && (
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100 py-1 px-2.5 rounded-full border border-emerald-300">
                        Correct 🌟
                      </span>
                    )}
                    {isSelected && isCorrect === false && (
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-red-700 bg-red-100 py-1 px-2.5 rounded-full border border-red-300">
                        Try Again
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Verbal Feedback Box */}
            <AnimatePresence>
              {feedbackMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`p-4 rounded-xl border-2 text-center text-lg font-black tracking-wide ${
                    isCorrect === true
                      ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                      : isCorrect === false
                      ? 'bg-red-50 border-red-300 text-red-900'
                      : 'bg-stone-50 border-stone-300 text-stone-800'
                  }`}
                >
                  {feedbackMessage}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Hint & Helper Section */}
            <div className="text-left bg-amber-50/70 border-2 border-dashed border-amber-300 p-4 rounded-xl">
              <h4 className="font-bold text-xs text-amber-800 uppercase tracking-wider flex items-center gap-1 mb-1">
                <HelpCircle className="w-4 h-4" /> Helpful Clue:
              </h4>
              <p className="text-sm text-amber-950 leading-relaxed font-medium">
                {activeRound.hintText}
              </p>
            </div>

            {/* Next Step Control */}
            {isCorrect === true && (
              <div className="flex justify-end pt-2">
                <button
                  id="next-round-btn"
                  onClick={handleNextRound}
                  className="py-3.5 px-6 rounded-2xl border-4 border-stone-800 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-md flex items-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_rgba(41,37,36,1)] transition-transform transform hover:-translate-y-0.5"
                >
                  {currentRoundIndex + 1 < rounds.length ? 'Next Question' : 'Finish Challenge'}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. GAME COMPLETED SUMMARY SCREEN */}
      {completed && (
        <div className="bg-white border-4 border-stone-800 rounded-3xl p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(41,37,36,1)] text-center space-y-8">
          <div className="space-y-2">
            <span className="inline-block text-6xl animate-bounce">🏆</span>
            <h2 className="text-4xl font-black text-stone-900">Jolly Good Show!</h2>
            <p className="text-stone-600 text-lg">
              You finished the <span className="font-bold text-indigo-700">{getGameTypeTitle(gameType)}</span> challenge!
            </p>
          </div>

          {/* Results Badge */}
          <div className="max-w-md mx-auto p-6 bg-stone-50 border-4 border-stone-800 rounded-2xl shadow-[4px_4px_0px_0px_rgba(41,37,36,1)] space-y-4">
            <span className="block text-sm uppercase tracking-widest text-stone-500 font-bold">Your Scorecard</span>
            
            <div className="flex justify-center items-center gap-1 py-2">
              {Array.from({ length: rounds.length }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`w-10 h-10 ${
                    idx < score ? 'text-amber-500 fill-amber-500 drop-shadow-sm' : 'text-stone-300'
                  }`}
                />
              ))}
            </div>

            <div className="text-5xl font-black text-stone-950">
              {score} / {rounds.length}
            </div>

            <p className="text-sm font-medium text-stone-600">
              {score === rounds.length 
                ? "Incredible, flawless reading! 100% correct first time!" 
                : "Wonderful attempt! Keep learning to earn all 5 stars!"}
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <button
              id="replay-game-btn"
              onClick={generateGame}
              className="py-3.5 px-6 rounded-2xl border-4 border-stone-800 bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-md flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_rgba(41,37,36,1)]"
            >
              <RotateCcw className="w-5 h-5" />
              Play Again
            </button>

            <button
              id="back-menu-btn"
              onClick={() => setIsPlaying(false)}
              className="py-3.5 px-6 rounded-2xl border-4 border-stone-800 bg-white hover:bg-stone-50 text-stone-800 font-black text-md flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_rgba(41,37,36,1)]"
            >
              Back to Games List
            </button>
          </div>
        </div>
      )}

      {/* Confetti Celebration Overlay */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {confettiParticles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ x: `${p.x}vw`, y: '110vh', rotate: 0, opacity: 1 }}
              animate={{
                y: '-20vh',
                x: `${p.x + (Math.random() * 20 - 10)}vw`,
                rotate: 360,
                opacity: 0
              }}
              transition={{ duration: Math.random() * 2 + 1.5, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                zIndex: 99
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
