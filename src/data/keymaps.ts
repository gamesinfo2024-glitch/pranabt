export type IndicLanguage = 'hindi' | 'bengali' | 'assamese';
export type IndicLayout = 'inscript' | 'remington';

export type KeyMap = Record<string, string>;

const HINDI_INSCRIPT: KeyMap = {
  q: 'ौ', w: 'ै', e: 'ा', r: 'ी', t: 'ू', y: 'ब', u: 'ह', i: 'ग', o: 'द', p: 'ज', '[': 'ड', ']': '़', '\\': 'ॉ',
  a: 'ो', s: 'े', d: '्', f: 'ि', g: 'ु', h: 'प', j: 'र', k: 'क', l: 'त', ';': 'च', "'": 'ट',
  z: 'ं', x: 'म', c: 'न', v: 'व', b: 'ल', n: 'स', m: 'य', ',': 'ष', '.': '।', '/': 'य',
  Q: 'औ', W: 'ऐ', E: 'आ', R: 'ई', T: 'ऊ', Y: 'भ', U: 'ङ', I: 'घ', O: 'ध', P: 'झ', '{': 'ढ', '}': 'ञ', '|': 'ऑ',
  A: 'ओ', S: 'ए', D: 'अ', F: 'इ', G: 'उ', H: 'फ', J: 'ऱ', K: 'ख', L: 'थ', ':': 'छ', '"': 'ठ',
  Z: 'ँ', X: 'ण', C: 'ण', V: 'न', B: 'ळ', N: 'श', M: 'ष', '<': ',', '>': '.', '?': 'य़'
};

const BENGALI_INSCRIPT: KeyMap = {
  q: 'ৌ', w: 'ৈ', e: 'া', r: 'ী', t: 'ূ', y: 'ব', u: 'হ', i: 'গ', o: 'দ', p: 'জ', '[': 'ড', ']': '়',
  a: 'ো', s: 'ে', d: '্', f: 'ি', g: 'ু', h: 'প', j: 'র', k: 'ক', l: 'ত', ';': 'চ', "'": 'ট',
  z: 'ং', x: 'ম', c: 'ন', v: 'ব', b: 'ল', n: 'স', m: 'য', ',': 'ষ', '.': '।', '/': 'য়',
  Q: 'ঔ', W: 'ঐ', E: 'আ', R: 'ঈ', T: 'ঊ', Y: 'ভ', U: 'ঙ', I: 'ঘ', O: 'ধ', P: 'ঝ', '{': 'ঢ', '}': 'ঞ',
  A: 'ও', S: 'এ', D: 'অ', F: 'ই', G: 'উ', H: 'ফ', J: 'ৎ', K: 'খ', L: 'থ', ':': 'ছ', '"': 'ঠ',
  Z: 'ঁ', X: 'ণ', C: 'ণ', V: 'ন', B: 'ৱ', N: 'শ', M: 'ষ'
};

const ASSAMESE_INSCRIPT: KeyMap = {
  ...BENGALI_INSCRIPT,
  j: 'ৰ',
  J: 'ৰ',
  b: 'ৱ',
  B: 'ৱ'
};

// Practical exam-oriented fallback map for Hindi Remington users.
const HINDI_REMINGTON: KeyMap = {
  a: 'ा', s: 'े', d: '्', f: 'ि', g: 'ु', h: 'प', j: 'र', k: 'क', l: 'त', ';': 'च', "'": 'ट',
  q: 'ौ', w: 'ै', e: 'ा', r: 'ी', t: 'ू', y: 'ब', u: 'ह', i: 'ग', o: 'द', p: 'ज',
  z: 'ं', x: 'म', c: 'न', v: 'व', b: 'ल', n: 'स', m: 'य', ',': 'ष', '.': '।', '/': 'य',
  A: 'आ', S: 'ए', D: 'अ', F: 'इ', G: 'उ', H: 'फ', J: 'र', K: 'ख', L: 'थ', ':': 'छ', '"': 'ठ'
};

export const getIndicKeyMap = (language: IndicLanguage, layout: IndicLayout): KeyMap => {
  if (layout === 'remington' && language === 'hindi') return HINDI_REMINGTON;
  if (language === 'hindi') return HINDI_INSCRIPT;
  if (language === 'assamese') return ASSAMESE_INSCRIPT;
  return BENGALI_INSCRIPT;
};
