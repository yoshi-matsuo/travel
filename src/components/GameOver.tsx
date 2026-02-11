"use client";

import { useGame } from "@/context/GameContext";

const rankEmojis = ["\u{1F947}", "\u{1F948}", "\u{1F949}"];

export default function GameOver() {
  const { state, dispatch } = useGame();

  const sorted = [...state.players].sort((a, b) => b.money - a.money);

  return (
    <div className="flex flex-col items-center gap-6 animate-slide-up min-h-screen justify-center p-4">
      <div className="text-center animate-bounce-in">
        <h1 className="text-4xl md:text-5xl font-black text-yellow-300 text-shadow-glow mb-2">
          {"\u{1F3C6}"} GAME OVER
        </h1>
        <p className="text-xl text-blue-200">Settled at Turn {state.turnCount}!</p>
      </div>

      {/* Winner */}
      <div className="card-gradient rounded-2xl p-8 w-full max-w-md text-center animate-pulse-glow">
        <div className="text-6xl mb-4">{"\u{1F451}"}</div>
        <h2 className="text-3xl font-black text-yellow-300 mb-2">
          {state.winner?.name}
        </h2>
        <p className="text-xl text-white/80">Wins!</p>
        <p className="text-4xl font-black text-yellow-300 text-shadow-glow mt-4">
          ${state.winner?.money.toLocaleString()}
        </p>
      </div>

      {/* Rankings */}
      <div className="card-gradient rounded-2xl p-6 w-full max-w-md">
        <h3 className="text-lg font-bold text-center mb-4 text-yellow-200">
          {"\u{1F4CA}"} Final Rankings
        </h3>
        <div className="space-y-3">
          {sorted.map((player, i) => (
            <div
              key={player.id}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl ${
                i === 0
                  ? "bg-yellow-500/20 ring-1 ring-yellow-400"
                  : "bg-white/5"
              }`}
            >
              <span className="text-2xl">{rankEmojis[i] || ""}</span>
              <span className="font-bold flex-1">{player.name}</span>
              <span
                className={`font-black text-lg ${
                  player.money > 0 ? "text-yellow-300" : "text-red-400"
                }`}
              >
                ${player.money.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="card-gradient rounded-2xl p-6 w-full max-w-md">
        <h3 className="text-lg font-bold text-center mb-4 text-yellow-200">
          {"\u{1F4CB}"} Player Details
        </h3>
        <div className="space-y-3">
          {state.players.map((player) => (
            <div key={player.id} className="bg-white/5 rounded-xl p-3">
              <p className="font-bold">{player.name}</p>
              <div className="text-xs text-white/60 mt-1 space-y-0.5">
                <p>
                  Tourism Returns: {player.tourismReturnCount}
                </p>
                <p>
                  Earn Buff: x{player.earnBuff.toFixed(2)} / Spend Buff: x
                  {player.spendBuff.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => dispatch({ type: "RESET_GAME" })}
        className="btn-primary text-xl px-10"
      >
        {"\u{1F504}"} Play Again
      </button>
    </div>
  );
}
