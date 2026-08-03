import React, { useState, useCallback } from "react";
import axios from "axios";

// Languages this demo offers as translation targets.
// Codes follow the format expected by the "Top Google Translate" RapidAPI.
const LANGUAGES = [
  { code: "ta", label: "Tamil" },
  { code: "hi", label: "Hindi" },
  { code: "es", label: "Spanish" },
  { code: "fr", label: "French" },
  { code: "de", label: "German" },
  { code: "ja", label: "Japanese" },
  { code: "ko", label: "Korean" },
  { code: "zh-CN", label: "Chinese (Simplified)" },
  { code: "ar", label: "Arabic" },
  { code: "pt", label: "Portuguese" },
  { code: "ru", label: "Russian" },
  { code: "it", label: "Italian" },
];

const RAPIDAPI_HOST = "top-google-translate.p.rapidapi.com";
const RAPIDAPI_KEY = process.env.REACT_APP_RAPIDAPI_KEY;

export default function Translator() {
  const [sourceText, setSourceText] = useState("");
  const [targetLang, setTargetLang] = useState("ta");
  const [translatedText, setTranslatedText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTranslate = useCallback(async () => {
    if (!sourceText.trim()) {
      setError("Type something in English first.");
      return;
    }
    if (!RAPIDAPI_KEY) {
      setError(
        "No RapidAPI key found. Add REACT_APP_RAPIDAPI_KEY to your .env file (see README)."
      );
      return;
    }

    setIsLoading(true);
    setError("");
    setTranslatedText("");

    try {
      const formData = new URLSearchParams();
      formData.append("sl", "en");
      formData.append("tl", targetLang);
      formData.append("text", sourceText);

      const response = await axios.post(
        `https://${RAPIDAPI_HOST}/v3/translate`,
        formData,
        {
          headers: {
            "content-type": "application/x-www-form-urlencoded",
            "x-rapidapi-key": RAPIDAPI_KEY,
            "x-rapidapi-host": RAPIDAPI_HOST,
          },
        }
      );

      const result = response.data?.response || "";

      if (!result) {
        setError("The API responded, but no translation was found in the payload.");
      } else {
        setTranslatedText(result);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Something went wrong while translating."
      );
    } finally {
      setIsLoading(false);
    }
  }, [sourceText, targetLang]);

  return (
    <section className="pt-10 sm:pt-16">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-signal-600 mb-3">
        01 — english in, anything out
      </p>
      <h1 className="font-display text-4xl sm:text-5xl italic text-ink-950 mb-3 leading-tight">
        Say it in your favorite language.
      </h1>
      <p className="text-ink-700 mb-10 max-w-xl">
        Type a phrase in English, choose where it should land, and let the
        Top Google Translate API on RapidAPI do the carrying.
      </p>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="flex flex-col">
          <label htmlFor="source" className="text-sm font-medium text-ink-800 mb-2">
            English
          </label>
          <textarea
            id="source"
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            placeholder="e.g. Good morning, how are you today?"
            rows={7}
            className="w-full rounded-lg border border-ink-900/15 bg-white/70 p-4 font-body text-ink-950 placeholder:text-ink-700/40 focus:border-signal-500 focus:outline-none resize-none"
          />
        </div>

        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="target" className="text-sm font-medium text-ink-800">
              Translation
            </label>
            <select
              id="target"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className="text-sm font-mono bg-transparent border border-ink-900/15 rounded-md px-2 py-1 focus:border-signal-500 focus:outline-none"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
          <div className="w-full h-[calc(7*1.5rem+2rem)] rounded-lg border border-dashed border-ink-900/20 bg-parchment-100/60 p-4 text-ink-900 overflow-auto">
            {isLoading ? (
              <span className="font-mono text-sm text-ink-700 animate-pulse">
                translating…
              </span>
            ) : translatedText ? (
              translatedText
            ) : (
              <span className="text-ink-700/50">Your translation will appear here.</span>
            )}
          </div>
        </div>
      </div>

      {error && (
        <p className="mt-4 text-sm text-signal-600 font-medium" role="alert">
          {error}
        </p>
      )}

      <button
        onClick={handleTranslate}
        disabled={isLoading}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink-950 text-parchment-50 px-6 py-3 text-sm font-medium tracking-wide hover:bg-signal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Translating…" : "Translate"}
        <span aria-hidden>→</span>
      </button>
    </section>
  );
}