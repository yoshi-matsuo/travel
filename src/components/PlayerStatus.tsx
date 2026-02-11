"use client";

import { useGame } from "@/context/GameContext";
import { getCityById, getCountryById } from "@/data/cities";

const playerColors = [
  "from-blue-500 to-blue-700",
  "from-rose-500 to-rose-700",
  "from-emerald-500 to-emerald-700",
];

const playerEmojis = ["\u{1F30D}", "\u{1F30E}", "\u{1F30F}"];

export default function PlayerStatus() {
  const { state, myPlayerId } = useGame();

  return (
    <div className="flex flex-wrap gap-2 justify-center w-full max-w-4xl mx-auto">
      {state.players.map((player, i) => {
        const isActive = i === state.currentPlayerIndex;
        const city =
          player.location !== "japan"
            ? getCityById(player.location)
            : null;
        const country = city ? getCountryById(city.country) : null;

        const locationText =
          player.location === "japan"
            ? "\u{1F1EF}\u{1F1F5} Japan"
            : country
              ? `${country.emoji} ${city!.nameEn}`
              : player.location;

        return (
          <div
            key={player.id}
            className={`flex-1 min-w-[180px] rounded-xl px-3 py-2 transition-all duration-300 ${
              isActive
                ? `bg-gradient-to-br ${playerColors[i]} ring-2 ring-yellow-400 animate-pulse-glow scale-105`
                : "bg-white/10"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">{playerEmojis[i]}</span>
              <span className="font-bold text-sm truncate">
                {player.name}
                {player.playerId === myPlayerId && (
                  <span className="text-xs text-yellow-200 ml-1">(You)</span>
                )}
              </span>
              {isActive && (
                <span className="ml-auto text-xs bg-yellow-400 text-black px-2 py-0.5 rounded-full font-bold">
                  NOW
                </span>
              )}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-black text-yellow-300 text-shadow-glow">
                ${player.money.toLocaleString()}
              </span>
              <span className="text-xs text-white/70 truncate">
                {locationText}
              </span>
            </div>
            {player.tourismReturnCount > 0 && (
              <div className="text-xs text-emerald-300">
                {"\u{2728}"} Buff: x{player.earnBuff.toFixed(2)} earn / x
                {player.spendBuff.toFixed(2)} spend
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
