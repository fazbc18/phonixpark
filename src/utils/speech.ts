/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phoneme } from '../types';
import { getSpeechSynthesisText } from '../data/phonicsData';

export interface SpokenPhrase {
  text: string;
}

// Encouragement phrases in UK English style
const UK_SUCCESS_PHRASES = [
  "Brilliant! Well done!",
  "Spot on! Jolly good!",
  "Splendid work! You got it!",
  "Fantastic! That is absolutely correct!",
  "Excellent! Keep it up!",
  "Superb! You are a phonics star!"
];

const UK_TRY_AGAIN_PHRASES = [
  "Give it another go! You can do it.",
  "Nearly there! Let's try that one more time.",
  "Have another try! Listen closely.",
  "So close! Try again, buddy!"
];

export function speakText(text: string, rate = 0.8, pitch = 1.1) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported in this environment');
    return;
  }

  // Cancel any ongoing speech to prevent overlapping audio
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = rate;
  utterance.pitch = pitch;

  // Attempt to select a UK British English voice (en-GB)
  const voices = window.speechSynthesis.getVoices();
  
  // UK voices often contain 'gb' or 'united kingdom' in their name or lang
  const ukVoice = voices.find(
    voice => 
      voice.lang.toLowerCase() === 'en-gb' || 
      voice.lang.toLowerCase().replace('_', '-').startsWith('en-gb') ||
      voice.name.toLowerCase().includes('united kingdom') ||
      voice.name.toLowerCase().includes('uk')
  );

  if (ukVoice) {
    utterance.voice = ukVoice;
  } else {
    // Fallback to any English voice
    const anyEnVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (anyEnVoice) {
      utterance.voice = anyEnVoice;
    }
  }

  window.speechSynthesis.speak(utterance);
}

// Speak a phoneme sound and its example word
export function speakPhoneme(phoneme: Phoneme, rate = 0.8, pitch = 1.1) {
  const speechText = getSpeechSynthesisText(phoneme);
  speakText(speechText, rate, pitch);
}

// Play a success sound and speak a UK encouragement phrase
export function speakSuccess(rate = 0.8, pitch = 1.1) {
  const randomIndex = Math.floor(Math.random() * UK_SUCCESS_PHRASES.length);
  const phrase = UK_SUCCESS_PHRASES[randomIndex];
  
  // Play a simple visual sound / synth if possible, or just speak
  speakText(phrase, rate, pitch);
  return phrase;
}

// Play an encouraging try again phrase
export function speakTryAgain(rate = 0.8, pitch = 1.1) {
  const randomIndex = Math.floor(Math.random() * UK_TRY_AGAIN_PHRASES.length);
  const phrase = UK_TRY_AGAIN_PHRASES[randomIndex];
  speakText(phrase, rate, pitch);
  return phrase;
}
