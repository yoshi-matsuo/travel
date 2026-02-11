"use client";

import { useGame } from "@/context/GameContext";
import { getCitiesByCountry, getCountryById } from "@/data/cities";

const rankStars: Record<number, string> = {
  1: "\u{2B50}\u{2B50}\u{2B50}",
  2: "\u{2B50}\u{2B50}",
  3: "\u{2B50}",
};

const rankLabels: Record<number, string> = {
  1: "Famous City",
  2: "Notable City",
  3: "Hidden Gem",
};

export default function CitySelect() {
  const { state, dispatch, isMyTurn } = useGame();
  const country = state.selectedCountry
    ? getCountryById(state.selectedCountry)
    : null;
  const cities = state.selectedCountry
    ? getCitiesByCountry(state.selectedCountry)
    : [];
  const purpose = state.selectedPurpose;

  if (!country || !purpose) return null;

  return (
    <div className="flex flex-col items-center gap-3 animate-slide-up">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-yellow-200 mb-1">
          {"\u{1F3D9}\u{FE0F}"} Select a City
        </h2>
        <p className="text-blue-200">
          {country.emoji} Which city in {country.nameEn} will you visit?
        </p>
      </div>

      {!isMyTurn ? (
        <div className="text-center py-4">
          <p className="text-lg text-white/60">
            {"\u{1F440}"} Watching {state.players[state.currentPlayerIndex].name} choose...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 w-full max-w-lg">
          {cities.map((city) => {
            const visited = state.visitedCitiesThisTrip.includes(city.id);
            const desc =
              purpose === "business" ? city.businessDesc : city.tourismDesc;

            return (
              <button
                key={city.id}
                onClick={() => dispatch({ type: "SELECT_CITY", city })}
                disabled={visited}
                className={`card-gradient rounded-2xl p-5 text-left transition-all duration-200 ${
                  visited
                    ? "opacity-40 cursor-not-allowed"
                    : "hover:scale-[1.03] hover:ring-2 hover:ring-yellow-400"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold">
                    {city.nameEn}
                  </h3>
                  <div className="text-right">
                    <div className="text-sm">{rankStars[city.rank]}</div>
                    <div className="text-xs text-white/50">
                      {rankLabels[city.rank]}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">{desc}</p>
                {visited && (
                  <div className="text-xs text-yellow-400 mt-2">
                    {"\u{2714}\u{FE0F}"} Visited
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
