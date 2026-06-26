/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DyslexiaSettings, DyslexiaFont, DyslexiaTheme, DyslexiaFontSize, DyslexiaLetterSpacing } from '../types';
import { Type, Volume2, Eye, Palette, Check, HelpCircle } from 'lucide-react';

interface DyslexiaControlsProps {
  settings: DyslexiaSettings;
  onChange: (settings: DyslexiaSettings) => void;
}

export default function DyslexiaControls({ settings, onChange }: DyslexiaControlsProps) {
  const updateSetting = <K extends keyof DyslexiaSettings>(key: K, value: DyslexiaSettings[K]) => {
    onChange({
      ...settings,
      [key]: value,
    });
  };

  const fonts: { id: DyslexiaFont; label: string; description: string; className: string }[] = [
    {
      id: 'comic',
      label: 'Comic Neue',
      description: 'Chubby, child-friendly letters that prevent letter reversal.',
      className: 'font-comic',
    },
    {
      id: 'lexend',
      label: 'Lexend Deca',
      description: 'Specifically designed to improve reading fluency for readers with dyslexia.',
      className: 'font-lexend',
    },
    {
      id: 'atkinson',
      label: 'Atkinson Hyper',
      description: 'High-contrast letter shapes designed for maximum readability.',
      className: 'font-atkinson',
    },
    {
      id: 'sans',
      label: 'Standard Clean',
      description: 'Simple sans-serif letters with balanced spacing.',
      className: 'font-sans',
    },
  ];

  const themes: { id: DyslexiaTheme; label: string; bgClass: string; textClass: string; description: string }[] = [
    {
      id: 'cream',
      label: 'Warm Cream',
      bgClass: 'cream-bg border-amber-200',
      textClass: 'text-stone-800',
      description: 'Soothes eyes and reduces harsh monitor screen glare.',
    },
    {
      id: 'yellow',
      label: 'Soft Yellow',
      bgClass: 'yellow-bg border-yellow-200',
      textClass: 'text-stone-900',
      description: 'Classic overlay tint known to aid visual tracking.',
    },
    {
      id: 'blue',
      label: 'Soft Blue',
      bgClass: 'blue-bg border-blue-200',
      textClass: 'text-slate-900',
      description: 'Calming overlay that reduces letter crowding effects.',
    },
    {
      id: 'high-contrast-light',
      label: 'High Contrast Light',
      bgClass: 'bg-white border-black',
      textClass: 'text-black',
      description: 'Crisp black letters on absolute white background.',
    },
    {
      id: 'high-contrast-dark',
      label: 'High Contrast Dark',
      bgClass: 'bg-black border-zinc-800',
      textClass: 'text-white',
      description: 'Gentle white letters on black to prevent screen flash.',
    },
  ];

  const fontSizes: { id: DyslexiaFontSize; label: string; class: string }[] = [
    { id: 'md', label: 'Large (Standard)', class: 'text-lg' },
    { id: 'lg', label: 'Extra Large', class: 'text-xl' },
    { id: 'xl', label: 'Super Size (Kids)', class: 'text-2xl font-bold' },
  ];

  const spacings: { id: DyslexiaLetterSpacing; label: string; class: string }[] = [
    { id: 'normal', label: 'Standard Spacing', class: 'tracking-normal' },
    { id: 'wide', label: 'Wide Spacing', class: 'tracking-wide' },
    { id: 'wider', label: 'Very Wide Spacing', class: 'tracking-wider' },
  ];

  const rates = [
    { label: 'Slowest (0.6x)', value: 0.6 },
    { label: 'Slower (0.8x)', value: 0.8 },
    { label: 'Normal (1.0x)', value: 1.0 },
    { label: 'Fast (1.2x)', value: 1.2 },
  ];

  const pitches = [
    { label: 'Deep voice', value: 0.8 },
    { label: 'Friendly voice', value: 1.1 },
    { label: 'High voice', value: 1.4 },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 p-6 rounded-2xl border-4 border-stone-800 bg-white/90 shadow-[4px_4px_0px_0px_rgba(41,37,36,1)]">
      {/* Title */}
      <div className="border-b-4 border-stone-800 pb-4 mb-6">
        <h2 className="text-3xl font-extrabold text-stone-900 flex items-center gap-3">
          <Eye className="w-8 h-8 text-sky-500 stroke-[2.5]" />
          Dyslexia &amp; Readability Settings
        </h2>
        <p className="text-stone-600 mt-2 text-lg">
          Customise the letters, colours, and sound options to make your learning journey super comfortable and distraction-free!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column: Fonts and Sizing */}
        <div className="space-y-6">
          {/* Section: Dyslexia Font */}
          <div>
            <h3 className="text-xl font-bold text-stone-800 flex items-center gap-2 mb-3">
              <Type className="w-5 h-5 text-indigo-500" />
              1. Choose Readable Font
            </h3>
            <div className="space-y-3">
              {fonts.map((f) => (
                <button
                  key={f.id}
                  id={`font-opt-${f.id}`}
                  onClick={() => updateSetting('font', f.id)}
                  className={`w-full text-left p-3 rounded-xl border-3 transition-all duration-200 cursor-pointer flex justify-between items-center ${
                    settings.font === f.id
                      ? 'border-indigo-600 bg-indigo-50/70 shadow-[2px_2px_0px_0px_rgba(79,70,229,1)]'
                      : 'border-stone-300 hover:border-stone-500 bg-stone-50'
                  }`}
                >
                  <div>
                    <span className={`block font-bold text-lg ${f.className}`}>
                      {f.label}
                    </span>
                    <span className="text-xs text-stone-500 block mt-0.5">{f.description}</span>
                  </div>
                  {settings.font === f.id && (
                    <span className="bg-indigo-600 text-white p-1 rounded-full">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Section: Sizing and Spacing */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-stone-800 flex items-center gap-2 mb-2">
                <Type className="w-4 h-4 text-emerald-500" />
                2. Font Size
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {fontSizes.map((sz) => (
                  <button
                    key={sz.id}
                    id={`size-opt-${sz.id}`}
                    onClick={() => updateSetting('fontSize', sz.id)}
                    className={`p-3 rounded-xl border-2 transition-all cursor-pointer text-center font-bold text-stone-800 ${
                      settings.fontSize === sz.id
                        ? 'border-emerald-600 bg-emerald-50 shadow-[2px_2px_0px_0px_rgba(5,150,105,1)]'
                        : 'border-stone-200 hover:border-stone-400 bg-stone-50'
                    }`}
                  >
                    <span className={sz.class}>Abc</span>
                    <span className="block text-[10px] text-stone-500 mt-1 font-sans">{sz.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-stone-800 flex items-center gap-2 mb-2">
                <Type className="w-4 h-4 text-pink-500" />
                3. Letter Spacing
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {spacings.map((sp) => (
                  <button
                    key={sp.id}
                    id={`spacing-opt-${sp.id}`}
                    onClick={() => updateSetting('letterSpacing', sp.id)}
                    className={`p-3 rounded-xl border-2 transition-all cursor-pointer text-center font-bold text-stone-800 ${
                      settings.letterSpacing === sp.id
                        ? 'border-pink-600 bg-pink-50 shadow-[2px_2px_0px_0px_rgba(219,39,119,1)]'
                        : 'border-stone-200 hover:border-stone-400 bg-stone-50'
                    }`}
                  >
                    <span className={sp.class}>letter</span>
                    <span className="block text-[10px] text-stone-500 mt-1 font-sans">{sp.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Themes and Audio Controls */}
        <div className="space-y-6">
          {/* Section: Color Theme Overlay */}
          <div>
            <h3 className="text-xl font-bold text-stone-800 flex items-center gap-2 mb-3">
              <Palette className="w-5 h-5 text-amber-500" />
              4. Background Colour Tint
            </h3>
            <p className="text-xs text-stone-500 mb-2">
              Colored filters are clinically proven to help prevent letters from vibrating, swirling, or merging.
            </p>
            <div className="grid grid-cols-1 gap-2.5">
              {themes.map((t) => (
                <button
                  key={t.id}
                  id={`theme-opt-${t.id}`}
                  onClick={() => updateSetting('theme', t.id)}
                  className={`w-full text-left p-3 rounded-xl border-3 transition-all duration-200 cursor-pointer flex justify-between items-center ${t.bgClass} ${
                    settings.theme === t.id
                      ? 'ring-4 ring-amber-400 shadow-[2px_2px_0px_0px_rgba(217,119,6,1)]'
                      : 'hover:opacity-90'
                  }`}
                >
                  <div>
                    <span className={`block font-bold text-md ${t.textClass}`}>
                      {t.label}
                    </span>
                    <span className={`text-[11px] block mt-0.5 opacity-85 ${t.textClass}`}>
                      {t.description}
                    </span>
                  </div>
                  {settings.theme === t.id && (
                    <span className="bg-amber-500 text-white p-1 rounded-full">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Section: Audio Controls */}
          <div>
            <h3 className="text-xl font-bold text-stone-800 flex items-center gap-2 mb-3">
              <Volume2 className="w-5 h-5 text-sky-500" />
              5. Audio Playback Speed &amp; Pitch
            </h3>
            <p className="text-xs text-stone-500 mb-3">
              Control how fast and deep the tutor pronounces phonics. Perfect for careful learning!
            </p>

            <div className="space-y-4 bg-stone-50 p-4 rounded-xl border-2 border-stone-200">
              {/* Rate */}
              <div>
                <label className="block font-bold text-sm text-stone-700 mb-1.5">Speaking Speed (Rate)</label>
                <div className="grid grid-cols-4 gap-1">
                  {rates.map((r) => (
                    <button
                      key={r.value}
                      id={`rate-opt-${r.value}`}
                      onClick={() => updateSetting('speechRate', r.value)}
                      className={`py-1.5 px-1 text-xs rounded-lg border-2 text-center font-bold cursor-pointer transition-all ${
                        settings.speechRate === r.value
                          ? 'border-sky-600 bg-sky-50 text-sky-800'
                          : 'border-stone-200 bg-white hover:border-stone-400 text-stone-600'
                      }`}
                    >
                      {r.label.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pitch */}
              <div>
                <label className="block font-bold text-sm text-stone-700 mb-1.5">Voice Tone (Pitch)</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {pitches.map((p) => (
                    <button
                      key={p.value}
                      id={`pitch-opt-${p.value}`}
                      onClick={() => updateSetting('speechPitch', p.value)}
                      className={`py-1.5 px-2 text-xs rounded-lg border-2 text-center font-bold cursor-pointer transition-all ${
                        settings.speechPitch === p.value
                          ? 'border-sky-600 bg-sky-50 text-sky-800'
                          : 'border-stone-200 bg-white hover:border-stone-400 text-stone-600'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section: Distraction Free mode */}
          <div className="flex items-center justify-between p-4 rounded-xl border-2 border-dashed border-stone-300 bg-stone-50/50">
            <div className="flex items-start gap-3">
              <span className="p-2 rounded-lg bg-red-100 text-red-600">
                <HelpCircle className="w-5 h-5" />
              </span>
              <div>
                <span className="block font-bold text-stone-800 text-md">Distraction-Free Mode</span>
                <span className="text-xs text-stone-500 block">Hides background accents to help focus.</span>
              </div>
            </div>
            <button
              id="distraction-free-toggle"
              onClick={() => updateSetting('simplifyVisuals', !settings.simplifyVisuals)}
              className={`w-14 h-8 rounded-full p-1 cursor-pointer transition-colors duration-200 focus:outline-hidden ${
                settings.simplifyVisuals ? 'bg-sky-500' : 'bg-stone-300'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform duration-200 ${
                  settings.simplifyVisuals ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
