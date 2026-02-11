"use client";

import { useGame } from "@/context/GameContext";

export default function ReturnToJapan() {
  const { state, dispatch, isMyTurn } = useGame();
  const currentPlayer = state.players[state.currentPlayerIndex];
  const wasTourism = state.selectedPurpose === "tourism";

  return (
    <div className="flex flex-col items-center gap-3 animate-slide-up">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-yellow-200 mb-2">
          {"\u{1F1EF}\u{1F1F5}"} Returned to Japan!
        </h2>
        <p className="text-blue-200">{currentPlayer.name}&apos;s Turn Complete</p>
      </div>

      <div className="card-gradient rounded-2xl p-6 w-full max-w-sm text-center">
        <div className="text-4xl mb-4">{"\u{1F3E0}"}</div>
        <p className="text-lg font-bold text-yellow-300 mb-4">
          Welcome Home, {currentPlayer.name}!
        </p>

        <div className="bg-white/10 rounded-xl p-4 mb-4">
          <p className="text-sm text-white/60 mb-1">Current Balance</p>
          <p className="text-3xl font-black text-yellow-300 text-shadow-glow">
            ${currentPlayer.money.toLocaleString()}
          </p>
        </div>

        {wasTourism && (
          <div className="bg-emerald-500/20 rounded-xl p-4 mb-4 animate-bounce-in">
            <p className="text-emerald-300 font-bold mb-2">
              {"\u{2728}"} Tourism Buff Enhanced!
            </p>
            <div className="text-sm space-y-1">
              <p className="text-green-400">
                {"\u{2B06}\u{FE0F}"} Earning Power: x{currentPlayer.earnBuff.toFixed(2)}
              </p>
              <p className="text-blue-400">
                {"\u{2B07}\u{FE0F}"} Spending Power: x{currentPlayer.spendBuff.toFixed(2)}
              </p>
            </div>
            <p className="text-xs text-white/50 mt-2">
              Tourism Return #{currentPlayer.tourismReturnCount}
            </p>
          </div>
        )}
      </div>

      {isMyTurn ? (
        <button
          onClick={() => dispatch({ type: "ACKNOWLEDGE_RETURN" })}
          className="btn-primary text-lg px-8"
        >
          {"\u{27A1}\u{FE0F}"} Next Player
        </button>
      ) : (
        <p className="text-sm text-white/50">
          {"\u{1F440}"} Waiting for {currentPlayer.name}...
        </p>
      )}
    </div>
  );
}
