import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, Copy, RefreshCw, ShieldCheck } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';

export interface PasswordGeneratorToolProps {
  onBack: () => void;
}

type GeneratorMode = 'password' | 'passphrase';
type PassphraseSeparator = '-' | ' ' | '.' | '_' | '';

const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{}|;:,.<>?';
const AMBIGUOUS = /[0O1lI]/g;

// 256 common, easy-to-type words (8 bits of entropy per word).
const WORDLIST: readonly string[] = [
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

const SEPARATOR_OPTIONS: Array<{ value: PassphraseSeparator; label: string }> = [
  { value: '-', label: 'Hyphen (-)' },
  { value: ' ', label: 'Space' },
  { value: '.', label: 'Dot (.)' },
  { value: '_', label: 'Underscore (_)' },
  { value: '', label: 'None' },
];

function cryptoRandomInt(max: number): number {
  if (!Number.isInteger(max) || max <= 0) {
    throw new Error('Invalid random range.');
  }
  const cryptoObj = window.crypto;
  if (!cryptoObj || typeof cryptoObj.getRandomValues !== 'function') {
    throw new Error('Secure browser randomness (crypto.getRandomValues) is unavailable.');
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

function getStrengthLabel(entropyBits: number): { label: string; color: string } {
  if (entropyBits >= 80) return { label: 'Very strong', color: '#15803d' };
  if (entropyBits >= 60) return { label: 'Strong', color: '#15803d' };
  if (entropyBits >= 45) return { label: 'Good', color: '#b45309' };
  return { label: 'Weak — increase length', color: '#b91c1c' };
}

export function PasswordGeneratorTool({ onBack }: PasswordGeneratorToolProps) {
  const [mode, setMode] = useState<GeneratorMode>('password');

  // Password options
  const [length, setLength] = useState(16);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [avoidAmbiguous, setAvoidAmbiguous] = useState(false);

  // Passphrase options
  const [wordCount, setWordCount] = useState(5);
  const [separator, setSeparator] = useState<PassphraseSeparator>('-');
  const [capitalizeWords, setCapitalizeWords] = useState(true);
  const [appendNumber, setAppendNumber] = useState(true);

  const [generated, setGenerated] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const buildPassword = useCallback((): string => {
    const sets: string[] = [];
    if (includeUpper) sets.push(UPPERCASE);
    if (includeLower) sets.push(LOWERCASE);
    if (includeNumbers) sets.push(NUMBERS);
    if (includeSymbols) sets.push(SYMBOLS);

    const cleanedSets = sets
      .map((set) => (avoidAmbiguous ? set.replace(AMBIGUOUS, '') : set))
      .filter((set) => set.length > 0);

    if (cleanedSets.length === 0) {
      throw new Error('Select at least one character type.');
    }

    const pool = cleanedSets.join('');
    const chars: string[] = [];

    // Ensure at least one char from each selected group when length permits.
    for (const set of cleanedSets) {
      if (chars.length < length) {
        chars.push(set[cryptoRandomInt(set.length)]);
      }
    }
    while (chars.length < length) {
      chars.push(pool[cryptoRandomInt(pool.length)]);
    }

    // Fisher-Yates shuffle using unbiased crypto randomness.
    for (let i = chars.length - 1; i > 0; i -= 1) {
      const j = cryptoRandomInt(i + 1);
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }

    return chars.join('');
  }, [includeUpper, includeLower, includeNumbers, includeSymbols, avoidAmbiguous, length]);

  const buildPassphrase = useCallback((): string => {
    const words: string[] = [];
    for (let i = 0; i < wordCount; i += 1) {
      const word = WORDLIST[cryptoRandomInt(WORDLIST.length)];
      words.push(capitalizeWords ? word.charAt(0).toUpperCase() + word.slice(1) : word);
    }
    let result = words.join(separator);
    if (appendNumber) {
      const num = cryptoRandomInt(90) + 10; // 10–99
      result = `${result}${separator === ' ' ? ' ' : ''}${num}`;
    }
    return result;
  }, [wordCount, separator, capitalizeWords, appendNumber]);

  const regenerate = useCallback(() => {
    try {
      const next = mode === 'password' ? buildPassword() : buildPassphrase();
      setGenerated(next);
      setError(null);
      setCopied(false);
    } catch (err) {
      setGenerated('');
      setError(err instanceof Error ? err.message : 'Could not generate password.');
    }
  }, [mode, buildPassword, buildPassphrase]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  const entropyBits = useMemo(() => {
    if (mode === 'passphrase') {
      const base = wordCount * Math.log2(WORDLIST.length);
      return Math.round(base + (appendNumber ? Math.log2(90) : 0));
    }
    let poolSize = 0;
    const add = (enabled: boolean, chars: string) => {
      if (!enabled) return;
      poolSize += (avoidAmbiguous ? chars.replace(AMBIGUOUS, '') : chars).length;
    };
    add(includeUpper, UPPERCASE);
    add(includeLower, LOWERCASE);
    add(includeNumbers, NUMBERS);
    add(includeSymbols, SYMBOLS);
    if (poolSize === 0) return 0;
    return Math.round(length * Math.log2(poolSize));
  }, [mode, wordCount, appendNumber, length, includeUpper, includeLower, includeNumbers, includeSymbols, avoidAmbiguous]);

  const strength = getStrengthLabel(entropyBits);

  const handleCopy = async () => {
    if (!generated) return;
    try {
      await navigator.clipboard.writeText(generated);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ToolLayout
      title="Password Generator"
      description="Generate strong random passwords or readable passphrases using crypto.getRandomValues right inside your browser."
      onBack={onBack}
      backLabel="Privacy Tools"
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Explicit memory-only privacy statement */}
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <ShieldCheck
              size={18}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              <strong>Passwords are made in browser memory and are never saved, logged, or sent anywhere.</strong>
            </p>
          </div>

          {/* Mode tabs */}
          <div
            role="tablist"
            aria-label="Password generator mode"
            className="grid max-w-sm grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            {(
              [
                { id: 'password', label: 'Random password' },
                { id: 'passphrase', label: 'Passphrase' },
              ] as const
            ).map((opt) => {
              const active = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(opt.id)}
                  className="min-h-[40px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                    color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                    boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Output box */}
          <div
            className="space-y-3 rounded-[var(--radius-lg)] border p-[var(--space-5)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <output
                aria-label="Generated password"
                className="min-h-[52px] flex-1 overflow-x-auto break-all rounded-[var(--radius-md)] border px-[var(--space-4)] py-3 font-mono text-[var(--text-base)] font-medium tracking-wide"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: error ? '#b45309' : 'var(--color-text)',
                }}
              >
                {error ?? generated}
              </output>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={regenerate}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3.5 text-[var(--text-sm)] font-medium transition-colors"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  <RefreshCw size={15} aria-hidden="true" />
                  <span>New</span>
                </button>
                <button
                  type="button"
                  disabled={!generated}
                  onClick={() => void handleCopy()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] px-4 text-[var(--text-sm)] font-semibold text-white transition-opacity disabled:opacity-50"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {entropyBits > 0 && !error && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-[var(--text-xs)]">
                <span className="font-medium" style={{ color: strength.color }}>
                  {strength.label}
                </span>
                <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  ~{entropyBits} bits of entropy (crypto.getRandomValues)
                </span>
              </div>
            )}
          </div>

          {/* Controls */}
          {mode === 'password' ? (
            <div
              className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[var(--text-sm)]">
                  <label htmlFor="pw-length" className="font-medium" style={{ color: 'var(--color-text)' }}>
                    Length
                  </label>
                  <span className="font-semibold tabular-nums" style={{ color: 'var(--color-text)' }}>
                    {length} characters
                  </span>
                </div>
                <input
                  id="pw-length"
                  type="range"
                  min={8}
                  max={64}
                  step={1}
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { label: 'Uppercase (A–Z)', checked: includeUpper, onChange: setIncludeUpper },
                  { label: 'Lowercase (a–z)', checked: includeLower, onChange: setIncludeLower },
                  { label: 'Numbers (0–9)', checked: includeNumbers, onChange: setIncludeNumbers },
                  { label: 'Symbols (!@#$…)', checked: includeSymbols, onChange: setIncludeSymbols },
                  { label: 'Avoid ambiguous (0 O 1 l I)', checked: avoidAmbiguous, onChange: setAvoidAmbiguous },
                ].map((opt) => (
                  <label
                    key={opt.label}
                    className="flex cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border px-3 py-2.5 text-[var(--text-sm)]"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={opt.checked}
                      onChange={(e) => opt.onChange(e.target.checked)}
                      className="h-4 w-4 accent-[var(--color-accent)]"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          ) : (
            <div
              className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[var(--text-sm)]">
                  <label htmlFor="pp-words" className="font-medium" style={{ color: 'var(--color-text)' }}>
                    Number of words
                  </label>
                  <span className="font-semibold tabular-nums" style={{ color: 'var(--color-text)' }}>
                    {wordCount} words
                  </span>
                </div>
                <input
                  id="pp-words"
                  type="range"
                  min={4}
                  max={10}
                  step={1}
                  value={wordCount}
                  onChange={(e) => setWordCount(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>

              <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="pp-separator"
                    className="block text-[var(--text-sm)] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    Word separator
                  </label>
                  <select
                    id="pp-separator"
                    value={separator}
                    onChange={(e) => setSeparator(e.target.value as PassphraseSeparator)}
                    className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)]"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                  >
                    {SEPARATOR_OPTIONS.map((opt) => (
                      <option key={opt.label} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col justify-end gap-2">
                  <label
                    className="flex cursor-pointer items-center gap-2 text-[var(--text-sm)]"
                    style={{ color: 'var(--color-text)' }}
                  >
                    <input
                      type="checkbox"
                      checked={capitalizeWords}
                      onChange={(e) => setCapitalizeWords(e.target.checked)}
                      className="h-4 w-4 accent-[var(--color-accent)]"
                    />
                    <span>Capitalize words</span>
                  </label>
                  <label
                    className="flex cursor-pointer items-center gap-2 text-[var(--text-sm)]"
                    style={{ color: 'var(--color-text)' }}
                  >
                    <input
                      type="checkbox"
                      checked={appendNumber}
                      onChange={(e) => setAppendNumber(e.target.checked)}
                      className="h-4 w-4 accent-[var(--color-accent)]"
                    />
                    <span>Append a 2-digit number</span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
      }
    />
  );
}

export default PasswordGeneratorTool;
