/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phoneme, PhonemeType, DyslexiaSettings } from '../types';
import { phonemesData } from '../data/phonicsData';
import { speakPhoneme } from '../utils/speech';
import { Volume2, Sparkles, BookOpen, AlertCircle, RefreshCw, Layers, ArrowLeftRight } from 'lucide-react';

interface PhonicsExplorerProps {
  settings: DyslexiaSettings;
}

export default function PhonicsExplorer({ settings }: PhonicsExplorerProps) {
  const [selectedType, setSelectedType] = useState<PhonemeType | 'all'>('all');
  const [selectedComplexity, setSelectedComplexity] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [activePhoneme, setActivePhoneme] = useState<Phoneme | null>(null);

  // Categorize phonemes into complexity buckets
  const getPhonemeComplexity = (phoneme: Phoneme): 'easy' | 'medium' | 'hard' => {
    // Easy: single basic consonants and simple short vowels
    const easyConsonants = ['consonant_p', 'consonant_b', 'consonant_t', 'consonant_d', 'consonant_k', 'consonant_g', 'consonant_h', 'consonant_m', 'consonant_n', 'consonant_l', 'consonant_r'];
    const easyVowels = ['short_a', 'short_e', 'short_i', 'short_o', 'short_u'];
    
    if (easyConsonants.includes(phoneme.id) || easyVowels.includes(phoneme.id)) {
      return 'easy';
    }
    
    // Medium: simple digraphs, long vowels, and common combos
    const mediumPhonemes = ['short_oo', 'long_ee', 'long_oo', 'long_ar', 'long_or', 'long_ur', 'schwa', 'consonant_f', 'consonant_v', 'consonant_s', 'consonant_z', 'consonant_w', 'consonant_y', 'consonant_sh', 'consonant_ch', 'consonant_j', 'consonant_ng', 'consonant_th_unvoiced', 'consonant_th_voiced'];
    
    if (mediumPhonemes.includes(phoneme.id)) {
      return 'medium';
    }
    
    // Hard: diphthongs, rare spellings, and complex silent letters
    return 'hard';
  };

  const filteredPhonemes = phonemesData.filter((p) => {
    const matchesType = selectedType === 'all' || p.type === selectedType;
    const pComplexity = getPhonemeComplexity(p);
    const matchesComplexity = selectedComplexity === 'all' || pComplexity === selectedComplexity;
    return matchesType && matchesComplexity;
  });

  const handlePlaySound = (phoneme: Phoneme, e?: React.MouseEvent) => {
    if (e) e.stopPropagation(); // Avoid triggering card selection if they click just the button
    speakPhoneme(phoneme, settings.speechRate, settings.speechPitch);
    setActivePhoneme(phoneme);
  };

  const getSubtypeLabel = (subtype: string) => {
    switch (subtype) {
      case 'short-vowel': return 'Short Vowel';
      case 'long-vowel': return 'Long Vowel';
      case 'diphthong': return 'Double Vowel (Diphthong)';
      case 'consonant-single': return 'Single Consonant';
      case 'consonant-digraph': return 'Two-letter Sound (Digraph)';
      case 'vowel-digraph': return 'Vowel Blend';
      default: return subtype;
    }
  };

  return (
    <div className="space-y-8">
      {/* Intro and Configuration Controls */}
      <div className="bg-white/95 border-4 border-stone-800 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(41,37,36,1)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-stone-950 flex items-center gap-2">
              <BookOpen className="w-8 h-8 text-indigo-500" />
              Explore All 44 Phonics Sounds
            </h2>
            <p className="text-stone-600 mt-1 text-md">
              Learn the 20 vowel sounds and 24 consonant sounds. Click any card to hear the sound, or click the button right below it!
            </p>
          </div>
          
          {/* Quick Stats */}
          <div className="flex gap-2 text-xs font-mono self-start md:self-auto">
            <span className="bg-sky-100 text-sky-800 font-bold border-2 border-sky-300 px-3 py-1.5 rounded-full">
              24 Consonants
            </span>
            <span className="bg-pink-100 text-pink-800 font-bold border-2 border-pink-300 px-3 py-1.5 rounded-full">
              20 Vowels
            </span>
          </div>
        </div>

        {/* Filters Panel */}
        <div className="mt-6 pt-6 border-t-2 border-stone-100 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Sound Type Selection */}
          <div className="space-y-2">
            <span className="block font-extrabold text-stone-800 text-sm flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-emerald-500" /> Filter by Sound Category:
            </span>
            <div className="flex gap-1.5">
              {(['all', 'vowel', 'consonant'] as const).map((type) => (
                <button
                  key={type}
                  id={`filter-type-${type}`}
                  onClick={() => setSelectedType(type)}
                  className={`flex-1 py-2 px-3 rounded-xl border-2 font-bold cursor-pointer text-sm capitalize transition-all ${
                    selectedType === type
                      ? 'border-stone-800 bg-indigo-600 text-white shadow-[2px_2px_0px_0px_rgba(41,37,36,1)]'
                      : 'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700'
                  }`}
                >
                  {type === 'all' ? 'All Sounds (44)' : `${type}s`}
                </button>
              ))}
            </div>
          </div>

          {/* Complexity/Learning Level */}
          <div className="space-y-2">
            <span className="block font-extrabold text-stone-800 text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" /> Playback Complexity Level:
            </span>
            <div className="flex gap-1.5">
              {(['all', 'easy', 'medium', 'hard'] as const).map((level) => (
                <button
                  key={level}
                  id={`filter-complexity-${level}`}
                  onClick={() => setSelectedComplexity(level)}
                  className={`flex-1 py-2 px-2 rounded-xl border-2 font-bold cursor-pointer text-xs capitalize transition-all ${
                    selectedComplexity === level
                      ? 'border-stone-800 bg-amber-500 text-white shadow-[2px_2px_0px_0px_rgba(41,37,36,1)]'
                      : 'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700'
                  }`}
                >
                  {level === 'all' ? 'All Levels' : level}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Sound Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
        {filteredPhonemes.map((p) => {
          const isSelected = activePhoneme?.id === p.id;
          const comp = getPhonemeComplexity(p);
          const complexityBorder = 
            comp === 'easy' ? 'border-emerald-600' :
            comp === 'medium' ? 'border-sky-500' : 'border-amber-500';

          const complexityBadge = 
            comp === 'easy' ? 'bg-emerald-100 text-emerald-800 border-emerald-300' :
            comp === 'medium' ? 'bg-sky-100 text-sky-800 border-sky-300' : 'bg-amber-100 text-amber-800 border-amber-300';

          return (
            <div
              key={p.id}
              id={`sound-card-${p.id}`}
              onClick={() => setActivePhoneme(p)}
              className={`group flex flex-col justify-between p-4 rounded-2xl border-4 transition-all duration-200 cursor-pointer text-center relative ${
                isSelected 
                  ? `${complexityBorder} bg-stone-50 scale-102 ring-4 ring-indigo-400/50 shadow-[4px_4px_0px_0px_rgba(41,37,36,1)]` 
                  : 'border-stone-800 bg-white hover:scale-102 shadow-[4px_4px_0px_0px_rgba(41,37,36,1)]'
              }`}
            >
              {/* Type tag at the top of the card */}
              <div className="flex justify-between items-center mb-1">
                <span className={`text-[10px] font-bold border px-1.5 py-0.5 rounded-full capitalize ${
                  p.type === 'vowel' ? 'bg-pink-50 text-pink-700 border-pink-200' : 'bg-sky-50 text-sky-700 border-sky-200'
                }`}>
                  {p.type}
                </span>
                <span className={`text-[9px] font-mono border px-1.5 py-0.5 rounded-full font-bold ${complexityBadge}`}>
                  {comp}
                </span>
              </div>

              {/* Huge letter display */}
              <div className="my-3">
                <span className="block text-5xl font-extrabold tracking-wide text-stone-900 drop-shadow-sm select-none">
                  {p.grapheme}
                </span>
                <span className="block text-sm font-mono text-stone-500 mt-1 font-medium">
                  {p.ipa}
                </span>
              </div>

              {/* Sound Play Button directly below the letters */}
              <div className="mt-3 pt-2 border-t-2 border-stone-100">
                <button
                  id={`play-sound-btn-${p.id}`}
                  onClick={(e) => handlePlaySound(p, e)}
                  className={`w-full py-2 px-3 rounded-xl border-2 font-bold flex items-center justify-center gap-1.5 text-xs transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-700 shadow-[2px_2px_0px_0px_rgba(41,37,36,0.3)]'
                      : 'bg-stone-50 hover:bg-indigo-50 text-stone-800 border-stone-300 hover:border-indigo-400'
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  Sound
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredPhonemes.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border-4 border-dashed border-stone-300">
          <p className="text-stone-500 text-lg font-bold">No phoneme sounds match your current filters.</p>
          <button
            onClick={() => { setSelectedType('all'); setSelectedComplexity('all'); }}
            className="mt-4 px-5 py-2.5 rounded-xl border-3 border-stone-800 bg-amber-400 font-extrabold text-stone-900 cursor-pointer shadow-[3px_3px_0px_0px_rgba(41,37,36,1)]"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Detail Overlay of Active Sound */}
      {activePhoneme && (
        <div 
          id="phoneme-detail-panel"
          className="bg-stone-50 border-4 border-stone-800 rounded-3xl p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(41,37,36,1)] relative overflow-hidden"
        >
          {/* Animated background helper */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-100 rounded-full filter blur-2xl opacity-40 translate-x-12 -translate-y-12 pointer-events-none" />

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Left section: The grapheme card */}
            <div className="flex flex-col items-center justify-center bg-white border-4 border-stone-800 rounded-2xl p-6 text-center shadow-[4px_4px_0px_0px_rgba(41,37,36,1)]">
              <span className="text-7xl font-black text-stone-900 tracking-wide">{activePhoneme.grapheme}</span>
              <span className="text-xl font-mono text-stone-500 mt-2 font-bold">{activePhoneme.ipa}</span>
              
              <div className="mt-4 px-4 py-1.5 rounded-full border-2 border-stone-200 bg-stone-50 text-xs font-bold text-stone-600">
                {getSubtypeLabel(activePhoneme.subtype)}
              </div>

              <button
                id="panel-speak-btn"
                onClick={() => handlePlaySound(activePhoneme)}
                className="mt-6 w-full py-3 px-5 rounded-2xl border-3 border-stone-800 bg-indigo-600 text-white font-extrabold text-lg cursor-pointer flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_rgba(41,37,36,1)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Volume2 className="w-6 h-6" />
                Hear Sound
              </button>
            </div>

            {/* Middle section: Guide and variations */}
            <div className="md:col-span-2 space-y-6">
              <div>
                <h3 className="text-2xl font-black text-stone-900 border-b-2 border-stone-200 pb-2 mb-3">
                  How to make the {activePhoneme.name}
                </h3>
                <p className="text-stone-700 text-lg leading-relaxed">
                  {activePhoneme.pronunciationGuide}
                </p>
                {activePhoneme.soundMouthImage && (
                  <div className="mt-3 p-3 bg-amber-50 rounded-xl border-2 border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <span className="font-extrabold">👄 Mouth Shape Guide:</span>
                    <span>{activePhoneme.soundMouthImage}</span>
                  </div>
                )}
              </div>

              {/* Examples section */}
              <div>
                <h4 className="text-xl font-extrabold text-stone-900 mb-3">Example UK Words:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {activePhoneme.examples.map((ex, idx) => (
                    <div 
                      key={idx} 
                      className="bg-white border-2 border-stone-800 rounded-xl p-4 shadow-[2px_2px_0px_0px_rgba(41,37,36,1)] flex flex-col justify-between"
                    >
                      <div>
                        {/* Word with highlighted portion */}
                        <span className="text-2xl font-black text-stone-900 tracking-wide block">
                          {ex.word.split(ex.highlight).map((part, pIdx, arr) => (
                            <span key={pIdx}>
                              {part}
                              {pIdx < arr.length - 1 && (
                                <span className="text-indigo-600 underline decoration-indigo-600 decoration-3 underline-offset-4 font-black">
                                  {ex.highlight}
                                </span>
                              )}
                            </span>
                          ))}
                        </span>
                        <span className="text-xs text-stone-400 capitalize font-mono mt-1 block">
                          {ex.position} sound
                        </span>
                      </div>
                      
                      {ex.ukNote && (
                        <p className="text-[11px] leading-snug text-stone-600 bg-indigo-50/60 p-2 rounded-lg mt-2 font-sans border border-indigo-100">
                          🇬🇧 {ex.ukNote}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Spelling variations and UK conventions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <h5 className="font-extrabold text-sm text-stone-800 uppercase tracking-wider mb-2">Other Spellings for this Sound:</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {activePhoneme.spellingVariations.map((v, idx) => (
                      <span key={idx} className="bg-stone-200 text-stone-800 font-extrabold text-xs px-2.5 py-1 rounded-md border border-stone-300">
                        {v}
                      </span>
                    ))}
                  </div>
                </div>

                {activePhoneme.ukSpellingConvention && (
                  <div className="bg-sky-50 border-2 border-sky-200 rounded-xl p-3.5">
                    <h5 className="font-extrabold text-xs text-sky-800 uppercase tracking-wider mb-1 flex items-center gap-1">
                      🇬🇧 British Pronunciation Note:
                    </h5>
                    <p className="text-xs text-sky-900 leading-normal">
                      {activePhoneme.ukSpellingConvention}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
