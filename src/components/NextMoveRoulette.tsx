"use client";

import { useState, useCallback } from "react";
import { useGame } from "@/context/GameContext";
import { getCitiesByCountry, getCountryById } from "@/data/cities";
import { City } from "@/types/game";

type RouletteOption = { type: "city"; city: City } | { type: "japan" };

export default function NextMoveRoulette() {
  const { state, dispatch, isMyTurn } = useGame();
  const [spinning, setSpinning] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const [result, setResult] = useState<RouletteOption | null>(null);

  const country = state.selectedCountry
    ? getCountryById(state.selectedCountry)
    : null;

  const allCities = state.selectedCountry
    ? getCitiesByCountry(state.selectedCountry)
    : [];

  const remainingCities = allCities.filter(
    (c) => !state.visitedCitiesThisTrip.includes(c.id)
  );

  // Interleave: city, japan, city, japan, city...
  const cityOptions: RouletteOption[] = remainingCities.map((city) => ({ type: "city" as const, city }));
  const options: RouletteOption[] = [];
  let ci = 0;
  for (let slot = 0; ci < cityOptions.length; slot++) {
    if (slot % 2 === 0) {
      options.push(cityOptions[ci]);
      ci++;
    } else {
      options.push({ type: "japan" as const });
    }
  }
  // Ensure at least 2 japan entries
  if (options.filter((o) => o.type === "japan").length < 2) {
    options.push({ type: "japan" as const });
  }
  if (options.filter((o) => o.type === "japan").length < 2) {
    options.push({ type: "japan" as const });
  }

  // If no remaining cities, auto-return to Japan
  if (remainingCities.length === 0 && !result) {
    return (
      <div className="flex flex-col items-center gap-3 animate-slide-up">
        <div className="text-center">
          <h2 className="text-xl font-bold text-yellow-200 leading-tight">
            {"\u{1F3E0}"} All Cities Visited!
          </h2>
          <p className="text-blue-200">Returning to Japan</p>
        </div>
        {isMyTurn ? (
          <button
            onClick={() => dispatch({ type: "NEXT_MOVE", destination: "japan" })}
            className="btn-primary text-lg px-8"
          >
            {"\u{1F1EF}\u{1F1F5}"} Return to Japan
          </button>
        ) : (
          <p className="text-sm text-white/50">
            {"\u{1F440}"} Watching {state.players[state.currentPlayerIndex].name}...
          </p>
        )}
      </div>
    );
  }

  const spin = useCallback(() => {
    setSpinning(true);
    setResult(null);

    const target = Math.floor(Math.random() * options.length);
    let tick = 0;
    const totalTicks = 15 + Math.floor(Math.random() * 10);

    const interval = setInterval(() => {
      setHighlightIndex(tick % options.length);
      tick++;

      if (tick >= totalTicks) {
        clearInterval(interval);
        setHighlightIndex(target);
        setResult(options[target]);
        setSpinning(false);
      }
    }, 80 + tick * 10);
  }, [options]);

  const confirm = () => {
    if (!result) return;
    if (result.type === "japan") {
      dispatch({ type: "NEXT_MOVE", destination: "japan" });
    } else {
      dispatch({ type: "NEXT_MOVE", destination: result.city });
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 animate-slide-up">
      <div className="text-center">
        <h2 className="text-xl font-bold text-yellow-200 leading-tight">
          {"\u{1F3B2}"} Next Destination Roulette
        </h2>
        <p className="text-blue-200 text-sm">
          {country?.emoji} Action in {country?.nameEn}
        </p>
      </div>

      <div className="card-gradient rounded-2xl p-4 w-full max-w-sm">
        <div className="space-y-2">
          {options.map((opt, i) => (
            <div
              key={opt.type === "city" ? opt.city.id : `japan-${i}`}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-100 ${
                highlightIndex === i
                  ? "roulette-active"
                  : result &&
                      ((result.type === "city" &&
                        opt.type === "city" &&
                        result.city.id === opt.city.id) ||
                        (result.type === "japan" && opt.type === "japan"))
                    ? "bg-yellow-500/30 ring-2 ring-yellow-400"
                    : "bg-white/5"
              }`}
            >
              <span className="text-2xl">
                {opt.type === "japan"
                  ? "\u{1F1EF}\u{1F1F5}"
                  : "\u{1F3D9}\u{FE0F}"}
              </span>
              <span className="font-bold">
                {opt.type === "japan"
                  ? "Return to Japan"
                  : opt.city.nameEn}
              </span>
            </div>
          ))}
        </div>
      </div>

      {!isMyTurn ? (
        <div className="text-center py-4">
          <p className="text-lg text-white/60">
            {"\u{1F440}"} Watching {state.players[state.currentPlayerIndex].name}...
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
            {result.type === "japan"
              ? "\u{1F1EF}\u{1F1F5} Return to Japan!"
              : `\u{1F3D9}\u{FE0F} Go to ${result.city.nameEn}!`}
          </p>
          <button onClick={confirm} className="btn-primary text-lg px-8">
            {result.type === "japan"
              ? "\u{2708}\u{FE0F} Return Home"
              : "\u{1F6EB} Depart!"}
          </button>
        </div>
      )}
    </div>
  );
}
