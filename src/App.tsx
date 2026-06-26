/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AppView, DyslexiaSettings } from './types';
import PhonicsExplorer from './components/PhonicsExplorer';
import PhonicsGame from './components/PhonicsGame';
import DyslexiaControls from './components/DyslexiaControls';
import { speakText } from './utils/speech';
import { 
  BookOpen, 
  Gamepad2, 
  Settings, 
  ArrowLeft, 
  Sparkles, 
  Info, 
  ShieldCheck, 
  Volume2, 
  HelpCircle,
  Accessibility
} from 'lucide-react';

export default function App() {
  // Navigation stack history for the "Back" button
  const [viewHistory, setViewHistory] = useState<AppView[]>([]);
  const [currentView, setCurrentView] = useState<AppView>('dashboard');

  // Dyslexia Accessibility Settings
  const [settings, setSettings] = useState<DyslexiaSettings>({
    font: 'comic', // Comic Neue is default because of child & dyslexia benefits
    theme: 'cream', // Soft warm cream is best default to avoid glare
    fontSize: 'lg', // Large is default
    letterSpacing: 'wide', // Wide letters default
    speechRate: 0.85, // Slower speaking rate to help learners
    speechPitch: 1.15, // High child-friendly friendly pitch
    simplifyVisuals: false,
    useHighContrastText: true
  });

  // Navigate to a new view and push previous to history stack
  const navigateTo = (newView: AppView) => {
    setViewHistory((prev) => [...prev, currentView]);
    setCurrentView(newView);
    
    // Play subtle friendly transition instruction text
    if (newView === 'explore') {
      speakText("Let's explore phonics sounds!", settings.speechRate, settings.speechPitch);
    } else if (newView === 'games') {
      speakText("Let's play some matching games!", settings.speechRate, settings.speechPitch);
    } else if (newView === 'settings') {
      speakText("Accessibility settings. Change fonts and background colours.", settings.speechRate, settings.speechPitch);
    }
  };

  // Pop from navigation stack to go back
  const handleGoBack = () => {
    if (viewHistory.length > 0) {
      const prevView = viewHistory[viewHistory.length - 1];
      setViewHistory((prev) => prev.slice(0, -1));
      setCurrentView(prevView);
      speakText("Going back.", settings.speechRate, settings.speechPitch);
    } else {
      setCurrentView('dashboard');
    }
  };

  // Welcome announcement on initial load
  useEffect(() => {
    speakText("Welcome to Phonix Park! Let's learn English phonics together.", settings.speechRate, settings.speechPitch);
  }, []);

  // Determine dynamic classes based on accessibility configuration
  const fontClass = 
    settings.font === 'comic' ? 'font-comic' :
    settings.font === 'lexend' ? 'font-lexend' :
    settings.font === 'atkinson' ? 'font-atkinson' : 'font-sans';

  const themeClass = 
    settings.theme === 'cream' ? 'cream-bg text-stone-900' :
    settings.theme === 'yellow' ? 'yellow-bg text-stone-900' :
    settings.theme === 'blue' ? 'blue-bg text-slate-900' :
    settings.theme === 'high-contrast-light' ? 'bg-white text-black' : 'bg-zinc-950 text-white';

  const fontSizeClass = 
    settings.fontSize === 'md' ? 'text-md leading-relaxed' :
    settings.fontSize === 'lg' ? 'text-lg md:text-xl leading-loose' : 'text-xl md:text-2xl leading-loose font-medium';

  const spacingClass = 
    settings.letterSpacing === 'normal' ? 'tracking-normal' :
    settings.letterSpacing === 'wide' ? 'tracking-wide' : 'tracking-wider';

  return (
    <div className={`min-h-screen transition-colors duration-200 ${fontClass} ${themeClass} ${fontSizeClass} ${spacingClass} relative flex flex-col pb-16`}>
      
      {/* BACKGROUND DECORATIONS (Hidden in Distraction-Free / SimplifyVisuals Mode) */}
      {!settings.simplifyVisuals && settings.theme !== 'high-contrast-dark' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
          <div className="absolute top-12 left-10 w-36 h-36 bg-amber-300 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-sky-300 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/3 w-40 h-40 bg-pink-300 rounded-full blur-3xl" />
        </div>
      )}

      {/* HEADER SECTION */}
      <header className="w-full border-b-4 border-stone-800 bg-white/95 px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-40 shadow-[0_4px_0px_0px_rgba(41,37,36,1)]">
        <div className="flex items-center gap-3">
          {/* Back Button (Visible when not on dashboard) */}
          {currentView !== 'dashboard' && (
            <button
              id="global-back-btn"
              onClick={handleGoBack}
              className="py-2.5 px-4 rounded-xl border-3 border-stone-800 bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-sm flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_0px_rgba(41,37,36,1)] transition-transform active:translate-y-0.5"
            >
              <ArrowLeft className="w-5 h-5 stroke-[3]" />
              Back
            </button>
          )}

          {/* Logo Title */}
          <div 
            onClick={() => { setViewHistory([]); setCurrentView('dashboard'); }} 
            className="flex items-center gap-2 cursor-pointer"
          >
            <span className="text-3xl animate-pulse">🌳</span>
            <div>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight text-stone-900 uppercase">
                Phonix Park
              </h1>
              <span className="text-[10px] block font-mono font-bold tracking-wider text-stone-500 uppercase -mt-1">
                UK Phonics Academy
              </span>
            </div>
          </div>
        </div>

        {/* Navigation / Control Panel Shortcut in Header */}
        <div className="flex items-center gap-2">
          {/* Main Navigation Menu */}
          <nav className="hidden md:flex items-center gap-2">
            <button
              id="nav-btn-explore"
              onClick={() => navigateTo('explore')}
              className={`py-2 px-4 rounded-xl font-bold text-sm cursor-pointer transition-all ${
                currentView === 'explore'
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              Explore Sounds
            </button>
            <button
              id="nav-btn-games"
              onClick={() => navigateTo('games')}
              className={`py-2 px-4 rounded-xl font-bold text-sm cursor-pointer transition-all ${
                currentView === 'games'
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              Phonics Games
            </button>
            <button
              id="nav-btn-settings"
              onClick={() => navigateTo('settings')}
              className={`py-2 px-4 rounded-xl font-bold text-sm cursor-pointer transition-all ${
                currentView === 'settings'
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              Readability Settings
            </button>
          </nav>

          {/* Quick theme-specific accessibility toggle */}
          <button
            id="quick-settings-toggle"
            onClick={() => navigateTo(currentView === 'settings' ? 'dashboard' : 'settings')}
            className="p-2.5 rounded-xl border-2 border-stone-800 bg-indigo-50 hover:bg-indigo-100 text-indigo-950 cursor-pointer shadow-[2px_2px_0px_0px_rgba(41,37,36,1)]"
            title="Adjust Dyslexia Controls"
          >
            <Accessibility className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </header>

      {/* CORE CONTENT BOX */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8 relative z-10">
        
        {/* Ad-Free & Distraction-Free Security Banner (Only on Dashboard to establish trust) */}
        {currentView === 'dashboard' && (
          <div className="mb-6 py-2 px-4 rounded-full bg-emerald-100 border-2 border-emerald-300 text-emerald-950 text-xs font-bold font-mono inline-flex items-center gap-1.5 shadow-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            100% AD-FREE &amp; DISTRACTION-FREE • COMPATIBLE WITH UK ENGLISH CONVENTIONS 🇬🇧
          </div>
        )}

        {/* VIEW ROUTING */}
        {currentView === 'dashboard' && (
          <div className="space-y-12">
            {/* Landing Hero Area */}
            <div className="text-center max-w-3xl mx-auto space-y-4 pt-4">
              <span className="text-7xl">🎒</span>
              <h2 className="text-4xl md:text-5xl font-black text-stone-950 uppercase tracking-tight">
                Learn Your Phonics Sounds!
              </h2>
              <p className="text-stone-600 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                Welcome to Phonix Park, a peaceful garden designed specifically for primary school pupils. 
                Customise fonts, reduce glare, and master the 44 English sounds with fun interactive games!
              </p>
            </div>

            {/* Core Action Menu (Dyslexia Friendly Layout) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {/* Option A: Sound practice */}
              <button
                id="landing-explore-btn"
                onClick={() => navigateTo('explore')}
                className="group p-6 rounded-3xl border-4 border-stone-800 bg-white hover:bg-stone-50/50 text-left space-y-4 shadow-[6px_6px_0px_0px_rgba(41,37,36,1)] cursor-pointer transition-all transform hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-indigo-100 group-hover:bg-indigo-200 border-3 border-stone-800 rounded-2xl flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-indigo-700" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-stone-900 group-hover:text-indigo-700 transition-colors">
                    1. Explore Sounds 📚
                  </h3>
                  <p className="text-sm text-stone-500 mt-2 font-medium">
                    Pronounce the 44 basic phonics sounds. Tap cards to hear perfect Received Pronunciation UK accents.
                  </p>
                </div>
              </button>

              {/* Option B: Games */}
              <button
                id="landing-games-btn"
                onClick={() => navigateTo('games')}
                className="group p-6 rounded-3xl border-4 border-stone-800 bg-white hover:bg-stone-50/50 text-left space-y-4 shadow-[6px_6px_0px_0px_rgba(41,37,36,1)] cursor-pointer transition-all transform hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-amber-100 group-hover:bg-amber-200 border-3 border-stone-800 rounded-2xl flex items-center justify-center">
                  <Gamepad2 className="w-8 h-8 text-amber-700" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-stone-900 group-hover:text-amber-600 transition-colors">
                    2. Matching Games 🌟
                  </h3>
                  <p className="text-sm text-stone-500 mt-2 font-medium">
                    Play multiple-choice matching challenges, complete spelling blanks, and collect beautiful golden stars!
                  </p>
                </div>
              </button>

              {/* Option C: Settings */}
              <button
                id="landing-settings-btn"
                onClick={() => navigateTo('settings')}
                className="group p-6 rounded-3xl border-4 border-stone-800 bg-white hover:bg-stone-50/50 text-left space-y-4 shadow-[6px_6px_0px_0px_rgba(41,37,36,1)] cursor-pointer transition-all transform hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-emerald-100 group-hover:bg-emerald-200 border-3 border-stone-800 rounded-2xl flex items-center justify-center">
                  <Settings className="w-8 h-8 text-emerald-700" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-stone-900 group-hover:text-emerald-600 transition-colors">
                    3. Customise Style ⚙️
                  </h3>
                  <p className="text-sm text-stone-500 mt-2 font-medium">
                    Choose specialized dyslexia-friendly fonts, increase spacing, and adjust the audio tutor speech rate.
                  </p>
                </div>
              </button>
            </div>

            {/* Quick About Information (Dyslexia Friendly Notes) */}
            <div className="max-w-4xl mx-auto bg-stone-100/60 border-2 border-stone-200 p-6 rounded-2xl text-center space-y-4">
              <h4 className="text-xl font-black text-stone-800 flex justify-center items-center gap-2">
                <Info className="w-5 h-5 text-indigo-500" />
                For Teachers and Parents:
              </h4>
              <p className="text-sm text-stone-600 leading-relaxed max-w-2xl mx-auto">
                This application focuses strictly on standard Received Pronunciation (UK English) and UK spelling models 
                (e.g., colour, biscuit, and zebra). It features custom voice rate synthesis so children can hear phonics 
                pronounced slowly and clearly. The layout has high contrasts, avoids screen glare, and uses Comic Neue and 
                Lexend Deca fonts specifically engineered to assist primary school children diagnosed with Dyslexia.
              </p>
            </div>
          </div>
        )}

        {/* View Component Integration */}
        {currentView === 'explore' && (
          <PhonicsExplorer settings={settings} />
        )}

        {currentView === 'games' && (
          <PhonicsGame settings={settings} />
        )}

        {currentView === 'settings' && (
          <DyslexiaControls settings={settings} onChange={setSettings} />
        )}
      </main>

      {/* MOBILE FRIENDLY ACCESSIBLE FOOTER BAR */}
      <footer className="w-full text-center py-4 border-t-2 border-stone-200 text-xs text-stone-500 mt-auto bg-white/70">
        <p className="font-bold">Phonix Park • UK Phonics Academy • Ad-Free Education</p>
        <p className="text-[10px] mt-1 text-stone-400">Supporting young minds with friendly dyslexia-optimised visual frameworks.</p>
      </footer>
    </div>
  );
}
