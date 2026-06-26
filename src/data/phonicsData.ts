/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phoneme } from '../types';

export const phonemesData: Phoneme[] = [
  // --- VOWELS: SHORT VOWELS (7) ---
  {
    id: 'short_a',
    grapheme: 'a',
    ipa: '/æ/',
    name: 'Short a',
    type: 'vowel',
    subtype: 'short-vowel',
    pronunciationGuide: "Open your mouth wide and flatten your tongue. Make a short, quick 'ah' sound in the throat.",
    examples: [
      { word: 'cat', highlight: 'a', position: 'middle' },
      { word: 'apple', highlight: 'a', position: 'start' },
      { word: 'backpack', highlight: 'a', position: 'middle', ukNote: 'Note the UK spelling: back-pack.' }
    ],
    spellingVariations: ['a'],
    soundMouthImage: 'Mouth open wide, lips wide apart, tongue flat and low.'
  },
  {
    id: 'short_e',
    grapheme: 'e',
    ipa: '/e/',
    name: 'Short e',
    type: 'vowel',
    subtype: 'short-vowel',
    pronunciationGuide: "Open your mouth slightly, stretch your lips wide like a gentle smile, and push your tongue forward.",
    examples: [
      { word: 'peg', highlight: 'e', position: 'middle' },
      { word: 'bed', highlight: 'e', position: 'middle' },
      { word: 'feather', highlight: 'ea', position: 'middle', ukNote: "Pronounced 'feh-ther'." }
    ],
    spellingVariations: ['e', 'ea'],
    soundMouthImage: 'Mouth half-open, lips stretched out to the sides.'
  },
  {
    id: 'short_i',
    grapheme: 'i',
    ipa: '/ɪ/',
    name: 'Short i',
    type: 'vowel',
    subtype: 'short-vowel',
    pronunciationGuide: "Keep your mouth slightly open with relaxed lips, and place your tongue near the top front of your mouth.",
    examples: [
      { word: 'pin', highlight: 'i', position: 'middle' },
      { word: 'biscuit', highlight: 'ui', position: 'middle', ukNote: 'Classic UK snack. The biscuit has a short "i" sound!' },
      { word: 'gym', highlight: 'y', position: 'middle' }
    ],
    spellingVariations: ['i', 'y', 'ui'],
    soundMouthImage: 'Mouth slightly open, tongue held high and forward, relaxed lips.'
  },
  {
    id: 'short_o',
    grapheme: 'o',
    ipa: '/ɒ/',
    name: 'Short o',
    type: 'vowel',
    subtype: 'short-vowel',
    pronunciationGuide: "In British English, open your mouth wide and round your lips into an 'O' shape. Make a short, crisp sound.",
    examples: [
      { word: 'hot', highlight: 'o', position: 'middle' },
      { word: 'cough', highlight: 'ou', position: 'middle', ukNote: 'Note the UK "ough" spelling, sounding like "off"!' },
      { word: 'wasp', highlight: 'a', position: 'middle' }
    ],
    spellingVariations: ['o', 'a', 'ou'],
    ukSpellingConvention: "In standard UK pronunciation (Received Pronunciation), 'hot' has a distinct rounded 'o' sound, unlike US 'haht'.",
    soundMouthImage: 'Mouth wide open, lips fully rounded into a circle.'
  },
  {
    id: 'short_u',
    grapheme: 'u',
    ipa: '/ʌ/',
    name: 'Short u',
    type: 'vowel',
    subtype: 'short-vowel',
    pronunciationGuide: "Relax your mouth and tongue. Make a short, clean sound from the middle of your mouth, like 'uh'.",
    examples: [
      { word: 'cup', highlight: 'u', position: 'middle' },
      { word: 'money', highlight: 'o', position: 'middle' },
      { word: 'flood', highlight: 'oo', position: 'middle' }
    ],
    spellingVariations: ['u', 'o', 'oo'],
    soundMouthImage: 'Mouth slightly open, tongue and lips completely relaxed.'
  },
  {
    id: 'short_oo',
    grapheme: 'oo',
    ipa: '/ʊ/',
    name: 'Short oo',
    type: 'vowel',
    subtype: 'short-vowel',
    pronunciationGuide: "Slightly round your lips and push them forward, keeping your tongue back. Make a short sound like 'uuh'.",
    examples: [
      { word: 'book', highlight: 'oo', position: 'middle' },
      { word: 'bull', highlight: 'u', position: 'middle' },
      { word: 'push', highlight: 'u', position: 'middle' }
    ],
    spellingVariations: ['oo', 'u'],
    soundMouthImage: 'Lips slightly rounded and pushed outward, tongue pulled back.'
  },
  {
    id: 'schwa',
    grapheme: 'er',
    ipa: '/ə/',
    name: 'The Schwa',
    type: 'vowel',
    subtype: 'short-vowel',
    pronunciationGuide: "This is the most common sound in UK English! It is a quick, completely unstressed 'uh' sound.",
    examples: [
      { word: 'sofa', highlight: 'a', position: 'end' },
      { word: 'letter', highlight: 'er', position: 'end', ukNote: 'In UK English, the final "r" is quiet, ending in a soft "uh"!' },
      { word: 'doctor', highlight: 'or', position: 'end' }
    ],
    spellingVariations: ['a', 'er', 'or', 'ar', 're'],
    ukSpellingConvention: "UK English is non-rhotic, meaning the 'r' in words like 'letter' or 'doctor' is silent, ending in this pure schwa 'uh' sound.",
    soundMouthImage: 'Mouth slightly open, tongue neutral, lips completely soft.'
  },

  // --- VOWELS: LONG VOWELS (5) ---
  {
    id: 'long_a',
    grapheme: 'ar',
    ipa: '/ɑː/',
    name: 'Long ar',
    type: 'vowel',
    subtype: 'long-vowel',
    pronunciationGuide: "Open your mouth wide like you are looking at your throat. Hold a long, smooth 'ahhh' sound.",
    examples: [
      { word: 'arm', highlight: 'ar', position: 'start' },
      { word: 'bath', highlight: 'a', position: 'middle', ukNote: "In Southern UK English, 'bath' is pronounced with this long 'ah' sound!" },
      { word: 'father', highlight: 'a', position: 'middle' }
    ],
    spellingVariations: ['ar', 'a'],
    ukSpellingConvention: "In Received Pronunciation (UK), words like 'bath', 'grass', and 'dance' use this long '/ɑː/' sound, unlike northern UK dialects or US English.",
    soundMouthImage: 'Mouth wide open, tongue low and far back, lips neutral.'
  },
  {
    id: 'long_ur',
    grapheme: 'ur',
    ipa: '/ɜː/',
    name: 'Long ur',
    type: 'vowel',
    subtype: 'long-vowel',
    pronunciationGuide: "Keep your teeth close together, round your lips slightly, and make a long 'errr' sound. Keep the tongue flat.",
    examples: [
      { word: 'bird', highlight: 'ir', position: 'middle' },
      { word: 'nurse', highlight: 'ur', position: 'middle' },
      { word: 'girl', highlight: 'ir', position: 'middle' }
    ],
    spellingVariations: ['ur', 'ir', 'er', 'ear'],
    ukSpellingConvention: "In standard British English, the 'r' is completely silent, creating a long, rich vowel sound.",
    soundMouthImage: 'Teeth slightly together, lips slightly rounded, tongue held neutral.'
  },
  {
    id: 'long_ee',
    grapheme: 'ee',
    ipa: '/iː/',
    name: 'Long ee',
    type: 'vowel',
    subtype: 'long-vowel',
    pronunciationGuide: "Smile wide so your teeth are almost touching. Hold a long, bright 'eeee' sound.",
    examples: [
      { word: 'bee', highlight: 'ee', position: 'end' },
      { word: 'tree', highlight: 'ee', position: 'end' },
      { word: 'dream', highlight: 'ea', position: 'middle' }
    ],
    spellingVariations: ['ee', 'ea', 'e', 'ie', 'ey'],
    soundMouthImage: 'Lips pulled back into a wide smile, teeth close together.'
  },
  {
    id: 'long_or',
    grapheme: 'or',
    ipa: '/ɔː/',
    name: 'Long or',
    type: 'vowel',
    subtype: 'long-vowel',
    pronunciationGuide: "Round your lips tightly and push them forward. Hold a long, deep 'orrr' sound.",
    examples: [
      { word: 'saw', highlight: 'aw', position: 'end' },
      { word: 'door', highlight: 'oor', position: 'end', ukNote: 'The final "r" is quiet in British English.' },
      { word: 'warm', highlight: 'ar', position: 'middle' }
    ],
    spellingVariations: ['or', 'aw', 'oor', 'ore', 'our'],
    ukSpellingConvention: "UK English omits the final 'r' sound in 'door' or 'pour', leaving a pure, long vowel sound.",
    soundMouthImage: 'Lips firmly rounded and puckered, tongue pulled back.'
  },
  {
    id: 'long_oo',
    grapheme: 'oo',
    ipa: '/uː/',
    name: 'Long oo',
    type: 'vowel',
    subtype: 'long-vowel',
    pronunciationGuide: "Make a very small circle with your lips, push them out, and hold a long 'oooo' sound.",
    examples: [
      { word: 'boot', highlight: 'oo', position: 'middle' },
      { word: 'blue', highlight: 'ue', position: 'end', ukNote: 'Note the UK spelling "blue".' },
      { word: 'zoo', highlight: 'oo', position: 'end' }
    ],
    spellingVariations: ['oo', 'ue', 'u-e', 'ew', 'o'],
    soundMouthImage: 'Lips puckered into a tiny circular opening, tongue high in the back.'
  },

  // --- VOWELS: DIPHTHONGS / DOUBLE VOWELS (8) ---
  {
    id: 'diphthong_ai',
    grapheme: 'ai',
    ipa: '/eɪ/',
    name: 'Diphthong ai',
    type: 'vowel',
    subtype: 'diphthong',
    pronunciationGuide: "Start with a short 'eh' sound and glide smoothly into a short 'ee' sound. Say 'ay-ee'.",
    examples: [
      { word: 'rain', highlight: 'ai', position: 'middle' },
      { word: 'day', highlight: 'ay', position: 'end' },
      { word: 'eight', highlight: 'ei', position: 'start' }
    ],
    spellingVariations: ['ai', 'ay', 'a-e', 'ei'],
    soundMouthImage: 'Mouth slides from a half-open position to a narrow smile.'
  },
  {
    id: 'diphthong_ie',
    grapheme: 'ie',
    ipa: '/aɪ/',
    name: 'Diphthong ie',
    type: 'vowel',
    subtype: 'diphthong',
    pronunciationGuide: "Start with a wide 'ah' sound and slide quickly up to a short 'ee' sound. Say 'ah-ee'.",
    examples: [
      { word: 'bite', highlight: 'i-e', position: 'middle' },
      { word: 'my', highlight: 'y', position: 'end' },
      { word: 'light', highlight: 'igh', position: 'middle' }
    ],
    spellingVariations: ['ie', 'i-e', 'y', 'igh'],
    soundMouthImage: 'Mouth starts fully open, then glides shut with lips spreading wide.'
  },
  {
    id: 'diphthong_oy',
    grapheme: 'oy',
    ipa: '/ɔɪ/',
    name: 'Diphthong oy',
    type: 'vowel',
    subtype: 'diphthong',
    pronunciationGuide: "Start with rounded lips for 'or' and slide smoothly into a smiling 'ee' sound. Say 'oy-ee'.",
    examples: [
      { word: 'coin', highlight: 'oi', position: 'middle' },
      { word: 'boy', highlight: 'oy', position: 'end' },
      { word: 'toy', highlight: 'oy', position: 'end' }
    ],
    spellingVariations: ['oi', 'oy'],
    soundMouthImage: 'Lips start rounded and narrow, then pull back into a relaxed wide position.'
  },
  {
    id: 'diphthong_ow',
    grapheme: 'ow',
    ipa: '/aʊ/',
    name: 'Diphthong ow',
    type: 'vowel',
    subtype: 'diphthong',
    pronunciationGuide: "Start with a wide open mouth and quickly round your lips into a tiny circle. Say 'ah-oo'.",
    examples: [
      { word: 'cow', highlight: 'ow', position: 'end' },
      { word: 'mouth', highlight: 'ou', position: 'middle' },
      { word: 'town', highlight: 'ow', position: 'middle' }
    ],
    spellingVariations: ['ow', 'ou'],
    soundMouthImage: 'Mouth starts very open and wide, then closes tightly into a rounded pouch.'
  },
  {
    id: 'diphthong_oa',
    grapheme: 'oa',
    ipa: '/əʊ/',
    name: 'Diphthong oa',
    type: 'vowel',
    subtype: 'diphthong',
    pronunciationGuide: "Start with a soft neutral 'uh' sound and glide into a rounded 'oo' sound. Say 'oh-oo'.",
    examples: [
      { word: 'boat', highlight: 'oa', position: 'middle' },
      { word: 'cold', highlight: 'o', position: 'middle' },
      { word: 'snow', highlight: 'ow', position: 'end' }
    ],
    spellingVariations: ['oa', 'o', 'ow', 'o-e'],
    soundMouthImage: 'Mouth starts relaxed and neutral, then rounds slightly at the lips.'
  },
  {
    id: 'diphthong_ear',
    grapheme: 'ear',
    ipa: '/ɪə/',
    name: 'Diphthong ear',
    type: 'vowel',
    subtype: 'diphthong',
    pronunciationGuide: "Start with a short 'ee' sound and glide into a soft neutral 'uh' sound. Remember, the 'r' is silent!",
    examples: [
      { word: 'beer', highlight: 'eer', position: 'end' },
      { word: 'near', highlight: 'ear', position: 'end' },
      { word: 'here', highlight: 'ere', position: 'end' }
    ],
    spellingVariations: ['ear', 'eer', 'ere'],
    ukSpellingConvention: "In standard UK pronunciation, we do not roll the 'r'. The sound is a smooth slide from 'ee' to 'uh'.",
    soundMouthImage: 'Mouth moves from high/smiling to neutral/soft.'
  },
  {
    id: 'diphthong_air',
    grapheme: 'air',
    ipa: '/eə/',
    name: 'Diphthong air',
    type: 'vowel',
    subtype: 'diphthong',
    pronunciationGuide: "Start with a half-open 'eh' sound and glide into a soft neutral 'uh' sound. No rolled 'r' sound!",
    examples: [
      { word: 'hair', highlight: 'air', position: 'end' },
      { word: 'square', highlight: 'are', position: 'end' },
      { word: 'pear', highlight: 'ear', position: 'end' }
    ],
    spellingVariations: ['air', 'are', 'ear', 'ere'],
    ukSpellingConvention: "Standard UK Received Pronunciation avoids pronouncing the 'r' sound unless it's followed directly by a vowel.",
    soundMouthImage: 'Mouth stays half-open, sliding slightly to a relaxed resting state.'
  },
  {
    id: 'diphthong_ure',
    grapheme: 'ure',
    ipa: '/ʊə/',
    name: 'Diphthong ure',
    type: 'vowel',
    subtype: 'diphthong',
    pronunciationGuide: "Start with a short 'oo' sound and slide into a neutral 'uh' sound. Keep it soft and clear.",
    examples: [
      { word: 'pure', highlight: 'ure', position: 'end' },
      { word: 'cure', highlight: 'ure', position: 'end' },
      { word: 'tour', highlight: 'our', position: 'end' }
    ],
    spellingVariations: ['ure', 'our'],
    ukSpellingConvention: "In modern British English, this sound is sometimes pronounced as the 'or' sound (/ɔː/), but traditionally it is a distinct glide.",
    soundMouthImage: 'Lips start puckered and rounded, then glide into a soft, neutral resting position.'
  },

  // --- CONSONANTS: PLOSIVES (6) ---
  {
    id: 'consonant_p',
    grapheme: 'p',
    ipa: '/p/',
    name: 'p sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Press your lips firmly together, then release them with a sudden, quiet puff of air. This is a quiet (unvoiced) sound.",
    examples: [
      { word: 'pen', highlight: 'p', position: 'start' },
      { word: 'apple', highlight: 'pp', position: 'middle' },
      { word: 'cup', highlight: 'p', position: 'end' }
    ],
    spellingVariations: ['p', 'pp'],
    soundMouthImage: 'Lips pressed flat together, popping open to release a breath.'
  },
  {
    id: 'consonant_b',
    grapheme: 'b',
    ipa: '/b/',
    name: 'b sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Just like /p/, but use your voice! Press your lips together and make a noisy, voiced 'buh' sound.",
    examples: [
      { word: 'bat', highlight: 'b', position: 'start' },
      { word: 'rabbit', highlight: 'bb', position: 'middle' },
      { word: 'web', highlight: 'b', position: 'end' }
    ],
    spellingVariations: ['b', 'bb'],
    soundMouthImage: 'Lips pressed together, popping open with vocal sound from the throat.'
  },
  {
    id: 'consonant_t',
    grapheme: 't',
    ipa: '/t/',
    name: 't sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Place the tip of your tongue behind your top teeth, then pull it back to release a sharp, quiet puff of air.",
    examples: [
      { word: 'tap', highlight: 't', position: 'start' },
      { word: 'button', highlight: 'tt', position: 'middle', ukNote: 'In standard UK RP, the double-t is pronounced sharply.' },
      { word: 'hat', highlight: 't', position: 'end' }
    ],
    spellingVariations: ['t', 'tt'],
    soundMouthImage: 'Tongue pressed behind front teeth, then clicked back.'
  },
  {
    id: 'consonant_d',
    grapheme: 'd',
    ipa: '/d/',
    name: 'd sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Just like /t/, but voiced! Press your tongue behind your top teeth and make a noisy 'duh' sound.",
    examples: [
      { word: 'dog', highlight: 'd', position: 'start' },
      { word: 'ladder', highlight: 'dd', position: 'middle' },
      { word: 'bed', highlight: 'd', position: 'end' }
    ],
    spellingVariations: ['d', 'dd', 'ed'],
    soundMouthImage: 'Tongue tip pressed behind upper teeth, clicking back with vocal sound.'
  },
  {
    id: 'consonant_k',
    grapheme: 'k',
    ipa: '/k/',
    name: 'k sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Push the back of your tongue against the roof of your mouth, then drop it to let out a short, sharp, quiet puff of air.",
    examples: [
      { word: 'key', highlight: 'k', position: 'start' },
      { word: 'cat', highlight: 'c', position: 'start' },
      { word: 'school', highlight: 'ch', position: 'middle' }
    ],
    spellingVariations: ['k', 'c', 'ck', 'ch', 'q'],
    soundMouthImage: 'Back of tongue raised up to touch the soft palate, then dropped.'
  },
  {
    id: 'consonant_g',
    grapheme: 'g',
    ipa: '/g/',
    name: 'g sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Just like /k/, but voiced! Push the back of your tongue against the roof of your mouth and make a noisy 'guh' sound.",
    examples: [
      { word: 'gate', highlight: 'g', position: 'start' },
      { word: 'bigger', highlight: 'gg', position: 'middle' },
      { word: 'dog', highlight: 'g', position: 'end' }
    ],
    spellingVariations: ['g', 'gg'],
    soundMouthImage: 'Back of tongue raised to palate, releasing with a vocal vibration.'
  },

  // --- CONSONANTS: FRICATIVES (10) ---
  {
    id: 'consonant_f',
    grapheme: 'f',
    ipa: '/f/',
    name: 'f sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Gently place your top teeth on your bottom lip and blow air out. This is a quiet, continuous sound.",
    examples: [
      { word: 'fan', highlight: 'f', position: 'start' },
      { word: 'cliff', highlight: 'ff', position: 'end' },
      { word: 'phone', highlight: 'ph', position: 'start' },
      { word: 'cough', highlight: 'gh', position: 'end', ukNote: 'Note the UK "gh" spelling sounding like "ff"!' }
    ],
    spellingVariations: ['f', 'ff', 'ph', 'gh'],
    soundMouthImage: 'Upper teeth biting down softly on lower lip, blowing air through.'
  },
  {
    id: 'consonant_v',
    grapheme: 'v',
    ipa: '/v/',
    name: 'v sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Just like /f/, but voiced! Bite your bottom lip gently with your top teeth and hum to make your lip tickle.",
    examples: [
      { word: 'van', highlight: 'v', position: 'start' },
      { word: 'glove', highlight: 've', position: 'end' }
    ],
    spellingVariations: ['v', 've'],
    soundMouthImage: 'Upper teeth touching lower lip, buzzing vocal cords.'
  },
  {
    id: 'consonant_th_unvoiced',
    grapheme: 'th',
    ipa: '/θ/',
    name: 'Quiet th',
    type: 'consonant',
    subtype: 'consonant-digraph',
    pronunciationGuide: "Put your tongue lightly between your teeth and blow. This is a soft, quiet, airy hiss.",
    examples: [
      { word: 'thin', highlight: 'th', position: 'start' },
      { word: 'three', highlight: 'th', position: 'start' },
      { word: 'bath', highlight: 'th', position: 'end' }
    ],
    spellingVariations: ['th'],
    soundMouthImage: 'Tongue tip poking out slightly between upper and lower front teeth, blowing air.'
  },
  {
    id: 'consonant_th_voiced',
    grapheme: 'th',
    ipa: '/ð/',
    name: 'Noisy th',
    type: 'consonant',
    subtype: 'consonant-digraph',
    pronunciationGuide: "Just like the quiet th, but voiced! Put your tongue between your teeth and hum to make a buzzing sound.",
    examples: [
      { word: 'then', highlight: 'th', position: 'start' },
      { word: 'mother', highlight: 'th', position: 'middle' },
      { word: 'feather', highlight: 'th', position: 'middle' }
    ],
    spellingVariations: ['th'],
    soundMouthImage: 'Tongue held between teeth with voiced vibration.'
  },
  {
    id: 'consonant_s',
    grapheme: 's',
    ipa: '/s/',
    name: 's sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Put your teeth almost together and hiss like a snake. This is an unvoiced, continuous sound.",
    examples: [
      { word: 'sun', highlight: 's', position: 'start' },
      { word: 'dress', highlight: 'ss', position: 'end' },
      { word: 'centre', highlight: 'c', position: 'start', ukNote: 'Note UK "re" spelling!' }
    ],
    spellingVariations: ['s', 'ss', 'c', 'se', 'sc'],
    soundMouthImage: 'Teeth held together, lips parted slightly, tongue pushing air forward.'
  },
  {
    id: 'consonant_z',
    grapheme: 'z',
    ipa: '/z/',
    name: 'z sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Just like /s/, but voiced! Hiss like a bee and hum to make a buzzing sound. Remember: in the UK we call this letter 'Zed'!",
    examples: [
      { word: 'zebra', highlight: 'z', position: 'start', ukNote: 'In the UK we pronounce the letter Z as "Zed"!' },
      { word: 'buzz', highlight: 'zz', position: 'end' },
      { word: 'please', highlight: 's', position: 'end' }
    ],
    spellingVariations: ['z', 'zz', 's', 'se'],
    ukSpellingConvention: "We name the letter 'Zed' in British English, and pronounce 'zebra' with a short 'e' ('zeh-bra'), not 'zee-bra'.",
    soundMouthImage: 'Teeth close together, buzzing vocal vibration.'
  },
  {
    id: 'consonant_sh',
    grapheme: 'sh',
    ipa: '/ʃ/',
    name: 'sh sound',
    type: 'consonant',
    subtype: 'consonant-digraph',
    pronunciationGuide: "Pucker your lips forward, keep your teeth close together, and blow quiet air as if telling someone to be quiet.",
    examples: [
      { word: 'ship', highlight: 'sh', position: 'start' },
      { word: 'chef', highlight: 'ch', position: 'start' },
      { word: 'special', highlight: 'ci', position: 'middle', ukNote: 'Note the UK spelling "special".' }
    ],
    spellingVariations: ['sh', 'ch', 'ti', 'ci'],
    soundMouthImage: 'Lips puckered out in a rounded rectangle, teeth almost touching.'
  },
  {
    id: 'consonant_zh',
    grapheme: 'zh',
    ipa: '/ʒ/',
    name: 'zh sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Just like /sh/, but voiced! Pucker your lips and make a humming 'sh' sound, like in the word 'treasure'.",
    examples: [
      { word: 'treasure', highlight: 's', position: 'middle', ukNote: 'Note the UK spelling: trea-sure.' },
      { word: 'measure', highlight: 's', position: 'middle' },
      { word: 'television', highlight: 'si', position: 'middle' }
    ],
    spellingVariations: ['s', 'si'],
    soundMouthImage: 'Puckered lips, vibrating throat voice.'
  },
  {
    id: 'consonant_h',
    grapheme: 'h',
    ipa: '/h/',
    name: 'h sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Open your mouth relaxed and whisper a sigh of warm breath out. This is a very light, quiet sound.",
    examples: [
      { word: 'hat', highlight: 'h', position: 'start' },
      { word: 'hen', highlight: 'h', position: 'start' },
      { word: 'house', highlight: 'h', position: 'start' }
    ],
    spellingVariations: ['h'],
    soundMouthImage: 'Mouth open neutrally, breathing out a gentle sigh.'
  },

  // --- CONSONANTS: NASALS (3) ---
  {
    id: 'consonant_m',
    grapheme: 'm',
    ipa: '/m/',
    name: 'm sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Close your lips together and hum with your voice. The sound travels right out of your nose!",
    examples: [
      { word: 'map', highlight: 'm', position: 'start' },
      { word: 'hammer', highlight: 'mm', position: 'middle' }
    ],
    spellingVariations: ['m', 'mm', 'mb'],
    soundMouthImage: 'Lips closed gently but firmly, vocal cords buzzing.'
  },
  {
    id: 'consonant_n',
    grapheme: 'n',
    ipa: '/n/',
    name: 'n sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Open your lips slightly, press the top of your tongue against the roof of your mouth, and hum a noisy sound.",
    examples: [
      { word: 'net', highlight: 'n', position: 'start' },
      { word: 'dinner', highlight: 'nn', position: 'middle' }
    ],
    spellingVariations: ['n', 'nn', 'kn', 'gn'],
    soundMouthImage: 'Teeth slightly parted, tongue flat against palate, humming.'
  },
  {
    id: 'consonant_ng',
    grapheme: 'ng',
    ipa: '/ŋ/',
    name: 'ng sound',
    type: 'consonant',
    subtype: 'consonant-digraph',
    pronunciationGuide: "Press the back of your tongue against the back of your mouth and hum. Do not pronounce the 'g' at the end!",
    examples: [
      { word: 'ring', highlight: 'ng', position: 'end' },
      { word: 'sing', highlight: 'ng', position: 'end' },
      { word: 'pink', highlight: 'n', position: 'middle' }
    ],
    spellingVariations: ['ng', 'n'],
    soundMouthImage: 'Mouth open, back of tongue sealed against soft palate.'
  },

  // --- CONSONANTS: OTHER CONSONANTS / LIQUIDS & GLIDES (5) ---
  {
    id: 'consonant_l',
    grapheme: 'l',
    ipa: '/l/',
    name: 'l sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Put the tip of your tongue behind your front teeth and make a continuous 'llll' sound. Keep your lips open.",
    examples: [
      { word: 'leg', highlight: 'l', position: 'start' },
      { word: 'bell', highlight: 'll', position: 'end' }
    ],
    spellingVariations: ['l', 'll'],
    soundMouthImage: 'Tongue tip placed against upper gum, mouth open and relaxed.'
  },
  {
    id: 'consonant_r',
    grapheme: 'r',
    ipa: '/r/',
    name: 'r sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Curl the sides of your tongue up near your back teeth. Make a continuous 'rrrr' sound without letting your tongue tip touch anything.",
    examples: [
      { word: 'rat', highlight: 'r', position: 'start' },
      { word: 'carrot', highlight: 'rr', position: 'middle', ukNote: 'Note the UK spelling with double r.' }
    ],
    spellingVariations: ['r', 'rr', 'wr'],
    soundMouthImage: 'Lips slightly rounded, sides of tongue raised, tongue tip free.'
  },
  {
    id: 'consonant_w',
    grapheme: 'w',
    ipa: '/w/',
    name: 'w sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Pucker your lips into a tight circle, then stretch them open wide while making a quick 'wuh' vocal glide.",
    examples: [
      { word: 'wig', highlight: 'w', position: 'start' },
      { word: 'wheel', highlight: 'wh', position: 'start' },
      { word: 'queen', highlight: 'qu', position: 'start', ukNote: "In 'queen', the 'qu' makes a 'kw' sound!" }
    ],
    spellingVariations: ['w', 'wh', 'u'],
    soundMouthImage: 'Lips purse tightly, then immediately widen.'
  },
  {
    id: 'consonant_y',
    grapheme: 'y',
    ipa: '/j/',
    name: 'y sound',
    type: 'consonant',
    subtype: 'consonant-single',
    pronunciationGuide: "Widen your lips flat, raise your tongue high near the roof of your mouth, and glide into a quick vocal sound.",
    examples: [
      { word: 'yes', highlight: 'y', position: 'start' },
      { word: 'yellow', highlight: 'y', position: 'start', ukNote: 'Note UK "yellow" spelling.' },
      { word: 'yacht', highlight: 'y', position: 'start', ukNote: 'A classic British word! Yacht is spelt y-a-c-h-t, but sounds like "yot"!' }
    ],
    spellingVariations: ['y', 'j'],
    soundMouthImage: 'Lips pulled back flat, teeth close, tongue raised high in the middle.'
  },

  // --- CONSONANTS: AFFRICATES / BLENDS (2) ---
  {
    id: 'consonant_ch',
    grapheme: 'ch',
    ipa: '/tʃ/',
    name: 'ch sound',
    type: 'consonant',
    subtype: 'consonant-digraph',
    pronunciationGuide: "This starts like /t/ and moves into /sh/! Press your tongue behind your teeth and release a sudden, quiet puff.",
    examples: [
      { word: 'chin', highlight: 'ch', position: 'start' },
      { word: 'watch', highlight: 'tch', position: 'end' },
      { word: 'picture', highlight: 't', position: 'middle' }
    ],
    spellingVariations: ['ch', 'tch', 't'],
    soundMouthImage: 'Lips slightly puckered, tongue clicking back to release sharp air.'
  },
  {
    id: 'consonant_j',
    grapheme: 'j',
    ipa: '/dʒ/',
    name: 'j sound',
    type: 'consonant',
    subtype: 'consonant-digraph',
    pronunciationGuide: "Just like the 'ch' sound, but voiced! Press your tongue against the roof of your mouth and let out a noisy, popping 'juh' sound.",
    examples: [
      { word: 'jam', highlight: 'j', position: 'start' },
      { word: 'badge', highlight: 'dge', position: 'end' },
      { word: 'giant', highlight: 'g', position: 'start' }
    ],
    spellingVariations: ['j', 'g', 'dge'],
    soundMouthImage: 'Lips puckered, tongue popping back with strong vocalization.'
  }
];

// Helper to filter and group phonemes for easy dashboard viewing
export const getPhonemesByType = (type: 'vowel' | 'consonant') => {
  return phonemesData.filter(p => p.type === type);
};

export const getPhonemesBySubtype = (subtype: string) => {
  return phonemesData.filter(p => p.subtype === subtype);
};

// Generates an interactive instruction string specifically designed to sound natural and clear with SpeechSynthesis
export const getSpeechSynthesisText = (phoneme: Phoneme): string => {
  const exampleWord = phoneme.examples[0]?.word || '';
  
  if (phoneme.type === 'vowel') {
    if (phoneme.subtype === 'short-vowel') {
      return `The short vowel sound is ${phoneme.grapheme}. It sounds like, ${phoneme.grapheme}... in the word, ${exampleWord}. ${exampleWord}.`;
    } else if (phoneme.subtype === 'long-vowel') {
      return `The long vowel sound is ${phoneme.grapheme}. It sounds like, ${phoneme.grapheme}... as in, ${exampleWord}. ${exampleWord}.`;
    } else {
      return `The double vowel sound is ${phoneme.grapheme}. It sounds like, ${phoneme.grapheme}... as in, ${exampleWord}. ${exampleWord}.`;
    }
  } else {
    // For consonants, we spell it phonetically so SpeechSynthesis does not say the letter name (e.g., "pee" instead of "/p/").
    let soundHint = phoneme.grapheme;
    if (phoneme.id === 'consonant_p') soundHint = 'puh';
    if (phoneme.id === 'consonant_b') soundHint = 'buh';
    if (phoneme.id === 'consonant_t') soundHint = 'tuh';
    if (phoneme.id === 'consonant_d') soundHint = 'duh';
    if (phoneme.id === 'consonant_k') soundHint = 'kuh';
    if (phoneme.id === 'consonant_g') soundHint = 'guh';
    if (phoneme.id === 'consonant_f') soundHint = 'fff';
    if (phoneme.id === 'consonant_v') soundHint = 'vvv';
    if (phoneme.id === 'consonant_s') soundHint = 'sss';
    if (phoneme.id === 'consonant_z') soundHint = 'zzz';
    if (phoneme.id === 'consonant_m') soundHint = 'mmm';
    if (phoneme.id === 'consonant_n') soundHint = 'nnn';
    if (phoneme.id === 'consonant_l') soundHint = 'lll';
    if (phoneme.id === 'consonant_r') soundHint = 'rrr';
    if (phoneme.id === 'consonant_h') soundHint = 'hhh';
    if (phoneme.id === 'consonant_w') soundHint = 'wuh';
    if (phoneme.id === 'consonant_y') soundHint = 'yuh';
    
    // Digraphs
    if (phoneme.id === 'consonant_th_unvoiced') return `The quiet th sound, as in, thin. Thin.`;
    if (phoneme.id === 'consonant_th_voiced') return `The noisy th sound, as in, then. Then.`;
    if (phoneme.id === 'consonant_sh') return `The shhh sound, as in, ship. Ship.`;
    if (phoneme.id === 'consonant_zh') return `The zh sound, as in, treasure. Treasure.`;
    if (phoneme.id === 'consonant_ng') return `The ng sound, as in, ring. Ring.`;
    if (phoneme.id === 'consonant_ch') return `The chuh sound, as in, chin. Chin.`;
    if (phoneme.id === 'consonant_j') return `The juh sound, as in, jam. Jam.`;

    if (phoneme.id === 'consonant_z') {
      return `The z sound, zzz, as in, zebra. In the U K we call this letter Zed!`;
    }

    return `The consonant sound is ${soundHint}. ${soundHint}... as in, ${exampleWord}. ${exampleWord}.`;
  }
};
