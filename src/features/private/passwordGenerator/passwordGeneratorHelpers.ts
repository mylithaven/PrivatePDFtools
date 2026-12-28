import type { TranslationKey } from '../../../i18n';

export type GeneratorMode = 'password' | 'passphrase';
export type PassphraseSeparator = '-' | ' ' | '.' | '_' | '';

export const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
export const NUMBERS = '0123456789';
export const SYMBOLS = '!@#$%^&*()-_=+[]{}|;:,.<>?';
export const AMBIGUOUS = /[0O1lI]/g;

// 256 common, easy-to-type words (8 bits of entropy per word).
export const WORDLIST: readonly string[] = [
  'able', 'acid', 'acre', 'aged', 'also', 'arch', 'area', 'army',
  'atom', 'auto', 'away', 'baby', 'back', 'bake', 'ball', 'band',
  'bank', 'bark', 'barn', 'base', 'bath', 'beam', 'bean', 'bear',
  'beat', 'bell', 'belt', 'bend', 'best', 'bike', 'bird', 'bite',
  'blue', 'boat', 'body', 'bold', 'bolt', 'bond', 'bone', 'book',
  'boot', 'born', 'both', 'bowl', 'bulk', 'burn', 'bush', 'busy',
  'cafe', 'cake', 'call', 'calm', 'camp', 'card', 'care', 'cart',
  'case', 'cash', 'cast', 'cave', 'cell', 'chat', 'chef', 'chin',
  'chip', 'city', 'clay', 'clip', 'club', 'clue', 'coal', 'coat',
  'code', 'coin', 'cold', 'comb', 'come', 'cook', 'cool', 'copy',
  'cord', 'core', 'corn', 'cost', 'cozy', 'crab', 'crew', 'crop',
  'cube', 'curl', 'cute', 'dark', 'dash', 'data', 'date', 'dawn',
  'deal', 'dear', 'deck', 'deep', 'deer', 'desk', 'dial', 'dice',
  'diet', 'dish', 'dock', 'dome', 'door', 'dose', 'down', 'draw',
  'drop', 'drum', 'duck', 'dune', 'dust', 'duty', 'each', 'earn',
  'east', 'easy', 'echo', 'edge', 'edit', 'eggs', 'else', 'envy',
  'epic', 'even', 'ever', 'exam', 'exit', 'face', 'fact', 'fade',
  'fair', 'fall', 'fame', 'farm', 'fast', 'fear', 'feed', 'feel',
  'fern', 'file', 'fill', 'film', 'find', 'fine', 'fire', 'firm',
  'fish', 'flag', 'flat', 'flow', 'foam', 'fold', 'folk', 'food',
  'foot', 'ford', 'fork', 'form', 'fort', 'four', 'free', 'frog',
  'fuel', 'full', 'fund', 'gain', 'game', 'gate', 'gear', 'gift',
  'glad', 'glow', 'glue', 'goal', 'goat', 'gold', 'golf', 'good',
  'grab', 'gray', 'grid', 'grin', 'grip', 'grow', 'gulf', 'gust',
  'hair', 'half', 'hall', 'hand', 'hard', 'hawk', 'head', 'heal',
  'heap', 'hear', 'heat', 'helm', 'help', 'herb', 'herd', 'here',
  'hero', 'hide', 'high', 'hike', 'hill', 'hint', 'hive', 'hold',
  'home', 'hood', 'hook', 'hope', 'horn', 'host', 'hour', 'huge',
  'hunt', 'hurt', 'hush', 'icon', 'idea', 'idle', 'inch', 'info',
  'iron', 'isle', 'item', 'jade', 'jazz', 'jeep', 'join', 'joke',
  'jump', 'june', 'jury', 'just', 'keep', 'kelp', 'kept', 'keys',
  'kick', 'kind', 'king', 'kite', 'knee', 'knot', 'know', 'lake',
];

export const SEPARATOR_OPTIONS: Array<{ value: PassphraseSeparator; key: TranslationKey }> = [
  { value: '-', key: 'passwordGen.sep.hyphen' },
  { value: ' ', key: 'passwordGen.sep.space' },
  { value: '.', key: 'passwordGen.sep.dot' },
  { value: '_', key: 'passwordGen.sep.underscore' },
  { value: '', key: 'passwordGen.sep.none' },
];

export interface RandomMessages {
  invalidRange: string;
  cryptoUnavailable: string;
}

export interface RandomSource {
  getRandomValues: (array: Uint32Array) => Uint32Array;
}

export interface PasswordOptions {
  length: number;
  includeUpper: boolean;
  includeLower: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
  avoidAmbiguous: boolean;
}

export interface PassphraseOptions {
  wordCount: number;
  separator: PassphraseSeparator;
  capitalizeWords: boolean;
  appendNumber: boolean;
}

export function cryptoRandomInt(
  max: number,
  messages: RandomMessages,
  randomSource?: RandomSource
): number {
  if (!Number.isInteger(max) || max <= 0) {
    throw new Error(messages.invalidRange);
  }
  const cryptoObj = randomSource ?? (typeof window !== 'undefined' ? window.crypto : undefined);
  if (!cryptoObj || typeof cryptoObj.getRandomValues !== 'function') {
    throw new Error(messages.cryptoUnavailable);
  }

  const maxUint32 = 0x1_0000_0000;
  const limit = maxUint32 - (maxUint32 % max);
  const buffer = new Uint32Array(1);
  let value = 0;
  do {
    cryptoObj.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= limit);
  return value % max;
}

export function generatePassword(
  options: PasswordOptions,
  messages: RandomMessages & { selectCharType: string },
  randomSource?: RandomSource
): string {
  const sets: string[] = [];
  if (options.includeUpper) sets.push(UPPERCASE);
  if (options.includeLower) sets.push(LOWERCASE);
  if (options.includeNumbers) sets.push(NUMBERS);
  if (options.includeSymbols) sets.push(SYMBOLS);

  const cleanedSets = sets
    .map((set) => (options.avoidAmbiguous ? set.replace(AMBIGUOUS, '') : set))
    .filter((set) => set.length > 0);

  if (cleanedSets.length === 0) {
    throw new Error(messages.selectCharType);
  }

  const pool = cleanedSets.join('');
  const chars: string[] = [];

  // Ensure at least one char from each selected group when length permits.
  for (const set of cleanedSets) {
    if (chars.length < options.length) {
      chars.push(set[cryptoRandomInt(set.length, messages, randomSource)]);
    }
  }
  while (chars.length < options.length) {
    chars.push(pool[cryptoRandomInt(pool.length, messages, randomSource)]);
  }

  // Fisher-Yates shuffle using unbiased crypto randomness.
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = cryptoRandomInt(i + 1, messages, randomSource);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join('');
}

export function generatePassphrase(
  options: PassphraseOptions,
  messages: RandomMessages,
  randomSource?: RandomSource
): string {
  const words: string[] = [];
  for (let i = 0; i < options.wordCount; i += 1) {
    const word = WORDLIST[cryptoRandomInt(WORDLIST.length, messages, randomSource)];
    words.push(options.capitalizeWords ? word.charAt(0).toUpperCase() + word.slice(1) : word);
  }
  let result = words.join(options.separator);
  if (options.appendNumber) {
    const num = cryptoRandomInt(90, messages, randomSource) + 10; // 10–99
    result = `${result}${options.separator === ' ' ? ' ' : ''}${num}`;
  }
  return result;
}

export function calculateEntropyBits(
  mode: GeneratorMode,
  passwordOptions: PasswordOptions,
  passphraseOptions: PassphraseOptions
): number {
  if (mode === 'passphrase') {
    const base = passphraseOptions.wordCount * Math.log2(WORDLIST.length);
    return Math.round(base + (passphraseOptions.appendNumber ? Math.log2(90) : 0));
  }
  let poolSize = 0;
  const add = (enabled: boolean, chars: string) => {
    if (!enabled) return;
    poolSize += (passwordOptions.avoidAmbiguous ? chars.replace(AMBIGUOUS, '') : chars).length;
  };
  add(passwordOptions.includeUpper, UPPERCASE);
  add(passwordOptions.includeLower, LOWERCASE);
  add(passwordOptions.includeNumbers, NUMBERS);
  add(passwordOptions.includeSymbols, SYMBOLS);
  if (poolSize === 0) return 0;
  return Math.round(passwordOptions.length * Math.log2(poolSize));
}

export function getStrengthMeta(entropyBits: number): { key: TranslationKey; color: string } {
  if (entropyBits >= 80) return { key: 'passwordGen.strength.veryStrong', color: '#15803d' };
  if (entropyBits >= 60) return { key: 'passwordGen.strength.strong', color: '#15803d' };
  if (entropyBits >= 45) return { key: 'passwordGen.strength.good', color: '#b45309' };
  return { key: 'passwordGen.strength.weak', color: '#b91c1c' };
}
