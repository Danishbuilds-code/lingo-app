import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Translator from "./pages/Translator";
import RandomString from "./pages/RandomString";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 w-full max-w-4xl mx-auto px-5 sm:px-8 pb-24">
          <Routes>
            <Route path="/" element={<Translator />} />
            <Route path="/random-string" element={<RandomString />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer className="border-t border-ink-900/10 py-6 text-center text-xs font-mono text-ink-700/70">
          built with react &middot; tailwind &middot; react-router-dom
        </footer>
      </div>
    </BrowserRouter>
  );
}
