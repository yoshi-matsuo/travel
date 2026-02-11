"use client";

import { useState, useEffect, useCallback } from "react";
import { useGame } from "@/context/GameContext";
import { countries } from "@/data/cities";
import { CountryId } from "@/types/game";

export default function CountryRoulette() {
  const { state, dispatch, isMyTurn } = useGame();
  const [spinning, setSpinning] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const [result, setResult] = useState<CountryId | null>(null);

  const currentPlayer = state.players[state.currentPlayerIndex];

  const spin = useCallback(() => {
    setSpinning(true);
    setResult(null);

    const target = Math.floor(Math.random() * countries.length);
    let tick = 0;
    const totalTicks = 20 + Math.floor(Math.random() * 10);

    const interval = setInterval(() => {
      setHighlightIndex(tick % countries.length);
      tick++;

      if (tick >= totalTicks) {
        clearInterval(interval);
        setHighlightIndex(target);
        setResult(countries[target].id);
        setSpinning(false);
      }
    }, 80 + tick * 8);
  }, []);

  const confirm = () => {
    if (result) {
      dispatch({ type: "SELECT_COUNTRY", country: result });
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 animate-slide-up">
      <div className="text-center">
        <h2 className="text-xl font-bold text-yellow-200 leading-tight">
          {"\u{2708}\u{FE0F}"} Destination Roulette
        </h2>
        <p className="text-blue-200 text-sm">
          {currentPlayer.name}&apos;s Turn! (Turn {state.turnCount})
        </p>
      </div>

      <div className="card-gradient rounded-2xl p-4 w-full max-w-sm">
        <div className="space-y-2">
          {countries.map((c, i) => (
            <div
              key={c.id}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-100 ${
                highlightIndex === i
                  ? "roulette-active"
                  : result && countries.findIndex((cc) => cc.id === result) === i
                    ? "bg-yellow-500/30 ring-2 ring-yellow-400"
                    : "bg-white/5"
              }`}
            >
              <span className="text-2xl">{c.emoji}</span>
              <span className="font-bold">{c.nameEn}</span>
            </div>
          ))}
        </div>
      </div>

      {!isMyTurn ? (
        <div className="text-center py-4">
          <p className="text-lg text-white/60">
            {"\u{1F440}"} {currentPlayer.name}&apos;s turn - Watching...
          </p>
        </div>
      ) : !result ? (
        <button
          onClick={spin}
          disabled={spinning}
          className={`btn-primary text-xl px-10 ${spinning ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {spinning ? "\u{1F3B0} Spinning..." : "\u{1F3B2} Roulette!"}
        </button>
      ) : (
        <div className="text-center animate-bounce-in">
          <p className="text-xl font-bold text-yellow-300 mb-3">
            {countries.find((c) => c.id === result)?.emoji}{" "}
            {countries.find((c) => c.id === result)?.nameEn} Selected!
          </p>
          <button onClick={confirm} className="btn-primary text-lg px-8">
            {"\u{1F6EB}"} Depart!
          </button>
        </div>
      )}
    </div>
  );
}
