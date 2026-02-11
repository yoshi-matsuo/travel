"use client";

import { useState } from "react";
import { useGame } from "@/context/GameContext";

const defaultNames = ["Player 1", "Player 2", "Player 3"];
const playerEmojis = ["\u{1F30D}", "\u{1F30E}", "\u{1F30F}"];

export default function PlayerSetup() {
  const { dispatch } = useGame();
  const [playerCount, setPlayerCount] = useState(0);
  const [names, setNames] = useState(defaultNames);

  const handleStart = () => {
    dispatch({
      type: "START_GAME",
      playerNames: names.slice(0, playerCount),
    });
  };

  if (playerCount === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <div className="text-center mb-12 animate-bounce-in">
          <h1 className="text-4xl md:text-6xl font-black mb-2 text-shadow-glow text-yellow-300">
            {"\u{2708}\u{FE0F}"} Global Biz-Tour English
          </h1>
          <p className="text-lg md:text-xl text-blue-200 mt-4">
            Travel the world, learn English, and grow your wealth!
          </p>
        </div>

        <div className="card-gradient rounded-2xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-center mb-6 text-yellow-200">
            {"\u{1F3AE}"} Select Number of Players
          </h2>
          <div className="flex gap-4 justify-center">
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                onClick={() => setPlayerCount(n)}
                className="w-28 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-lg font-black transition-all duration-200 hover:scale-110 shadow-lg hover:shadow-xl"
              >
                {n === 1 ? "1 Player" : `${n} Players`}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-blue-300 max-w-md">
          <p>{"\u{1F4B0}"} 初期資産: $5,000</p>
          <p>{"\u{1F3C6}"} 誰かの資産が$0以下になったら終了!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="card-gradient rounded-2xl p-8 max-w-md w-full animate-slide-up">
        <h2 className="text-2xl font-bold text-center mb-6 text-yellow-200">
          {"\u{1F464}"} Enter Player Names
        </h2>
        <div className="space-y-4">
          {Array.from({ length: playerCount }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-2xl">{playerEmojis[i]}</span>
              <input
                type="text"
                value={names[i]}
                onChange={(e) => {
                  const newNames = [...names];
                  newNames[i] = e.target.value;
                  setNames(newNames);
                }}
                className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                placeholder={`Player ${i + 1}`}
              />
            </div>
          ))}
        </div>
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => setPlayerCount(0)}
            className="flex-1 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
          >
            {"\u{2B05}\u{FE0F}"} Back
          </button>
          <button
            onClick={handleStart}
            className="flex-1 btn-primary text-lg"
          >
            {"\u{1F680}"} Start Game!
          </button>
        </div>
      </div>
    </div>
  );
}
