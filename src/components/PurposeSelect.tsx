"use client";

import { useGame } from "@/context/GameContext";
import { getCountryById } from "@/data/cities";

export default function PurposeSelect() {
  const { state, dispatch, isMyTurn } = useGame();
  const country = state.selectedCountry
    ? getCountryById(state.selectedCountry)
    : null;
  const currentPlayer = state.players[state.currentPlayerIndex];

  if (!country) return null;

  return (
    <div className="flex flex-col items-center gap-3 animate-slide-up">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-yellow-200 mb-1">
          {country.emoji} Arrived in {country.nameEn}!
        </h2>
        <p className="text-blue-200">
          {currentPlayer.name}, choose your purpose
        </p>
      </div>

      {!isMyTurn ? (
        <div className="text-center py-4">
          <p className="text-lg text-white/60">
            {"\u{1F440}"} {currentPlayer.name}&apos;s turn - Watching...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
          {/* Business */}
          <button
            onClick={() => dispatch({ type: "SELECT_PURPOSE", purpose: "business" })}
            className="card-gradient rounded-2xl p-6 text-left hover:scale-105 transition-all duration-200 hover:ring-2 hover:ring-blue-400 group"
          >
            <div className="text-4xl mb-3">{"\u{1F4BC}"}</div>
            <h3 className="text-xl font-bold text-blue-300 group-hover:text-blue-200">
              Type A: Business
            </h3>
            <p className="text-sm text-white/60 mt-2">
              A chance to earn money through deals and inspections!
            </p>
          </button>

          {/* Tourism */}
          <button
            onClick={() => dispatch({ type: "SELECT_PURPOSE", purpose: "tourism" })}
            className="card-gradient rounded-2xl p-6 text-left hover:scale-105 transition-all duration-200 hover:ring-2 hover:ring-pink-400 group"
          >
            <div className="text-4xl mb-3">{"\u{1F4F7}"}</div>
            <h3 className="text-xl font-bold text-pink-300 group-hover:text-pink-200">
              Type B: Tourism
            </h3>
            <p className="text-sm text-white/60 mt-2">
              Spend some money, but boost your future earning power!
            </p>
          </button>
        </div>
      )}
    </div>
  );
}
