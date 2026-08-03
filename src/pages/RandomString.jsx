import React, { useState, useCallback, useEffect } from "react";

const CHARSETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_-+=?",
};

export default function RandomString() {
  const [length, setLength] = useState(12);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(false);
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState(false);

  // useCallback: keeps a stable reference to the generator so it can be
  // safely used inside useEffect's dependency array without re-triggering
  // on every render.
  const generate = useCallback(() => {
    const pool =
      (useUpper ? CHARSETS.uppercase : "") +
      (useLower ? CHARSETS.lowercase : "") +
      (useNumbers ? CHARSETS.numbers : "") +
      (useSymbols ? CHARSETS.symbols : "");

    if (!pool) {
      setResult("");
      return;
    }

    let output = "";
    const randomValues = new Uint32Array(length);
    window.crypto.getRandomValues(randomValues);
    for (let i = 0; i < length; i++) {
      output += pool[randomValues[i] % pool.length];
    }

    setResult(output);
    setHistory((prev) => [output, ...prev].slice(0, 6));
    setCopied(false);
  }, [length, useUpper, useLower, useNumbers, useSymbols]);

  // useEffect: auto-generate a string on first mount, and again whenever
  // the generation options change, so the preview never goes stale.
  useEffect(() => {
    generate();
  }, [generate]);

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
  };

  const noOptionsSelected = !useUpper && !useLower && !useNumbers && !useSymbols;

  return (
    <section className="pt-10 sm:pt-16">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-signal-600 mb-3">
        02 — noise, on demand
      </p>
      <h1 className="font-display text-4xl sm:text-5xl italic text-ink-950 mb-3 leading-tight">
        Generate a random string.
      </h1>
      <p className="text-ink-700 mb-10 max-w-xl">
        Dial in a length and a character set. Every change instantly reshuffles
        the result — no button required.
      </p>

      <div className="rounded-2xl border border-ink-900/10 bg-white/60 p-6 sm:p-8">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="length" className="text-sm font-medium text-ink-800">
              Length
            </label>
            <span className="font-mono text-sm text-signal-600">{length}</span>
          </div>
          <input
            id="length"
            type="range"
            min={4}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-signal-500"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <ToggleChip label="A-Z" checked={useUpper} onChange={() => setUseUpper((v) => !v)} />
          <ToggleChip label="a-z" checked={useLower} onChange={() => setUseLower((v) => !v)} />
          <ToggleChip label="0-9" checked={useNumbers} onChange={() => setUseNumbers((v) => !v)} />
          <ToggleChip label="!@#$" checked={useSymbols} onChange={() => setUseSymbols((v) => !v)} />
        </div>

        <div className="rounded-lg bg-ink-950 text-parchment-50 font-mono text-lg sm:text-xl px-5 py-6 break-all min-h-[4rem] flex items-center">
          {noOptionsSelected ? (
            <span className="text-parchment-50/40 text-sm font-body">
              Select at least one character set above.
            </span>
          ) : (
            result
          )}
        </div>

        <div className="flex flex-wrap gap-3 mt-5">
          <button
            onClick={generate}
            className="rounded-full bg-ink-950 text-parchment-50 px-6 py-3 text-sm font-medium tracking-wide hover:bg-signal-600 transition-colors"
          >
            Regenerate
          </button>
          <button
            onClick={handleCopy}
            disabled={!result}
            className="rounded-full border border-ink-900/20 px-6 py-3 text-sm font-medium tracking-wide hover:border-signal-500 hover:text-signal-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>
      </div>

      {history.length > 1 && (
        <div className="mt-8">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-ink-700/60 mb-3">
            Recent
          </p>
          <ul className="space-y-1.5">
            {history.slice(1).map((item, i) => (
              <li
                key={`${item}-${i}`}
                className="font-mono text-sm text-ink-700/70 break-all"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function ToggleChip({ label, checked, onChange }) {
  return (
    <label
      className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-mono cursor-pointer transition-colors ${
        checked
          ? "border-signal-500 bg-signal-500/10 text-signal-600"
          : "border-ink-900/15 text-ink-700 hover:border-ink-900/30"
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      {label}
    </label>
  );
}
