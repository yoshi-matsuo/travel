"use client";

import { useState, useEffect } from "react";
import { useGame } from "@/context/GameContext";

export default function ResultDisplay() {
  const { state, dispatch, isMyTurn } = useGame();
  const [displayAmount, setDisplayAmount] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  const result = state.lastQuizResult;
  const currentPlayer = state.players[state.currentPlayerIndex];

  useEffect(() => {
    if (!result) return;

    setShowDetails(false);
    setDisplayAmount(0);

    const target = result.finalAmount;
    const duration = 1500;
    const steps = 30;
    const stepDuration = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current++;
      const progress = current / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayAmount(Math.round(target * eased));

      if (current >= steps) {
        clearInterval(timer);
        setDisplayAmount(target);
        setTimeout(() => setShowDetails(true), 300);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [result]);

  if (!result) return null;

  const isPositive = result.finalAmount >= 0;

  return (
    <div className="flex flex-col items-center gap-3 animate-slide-up">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-yellow-200 mb-1">
          {"\u{1F4CA}"} Profit & Loss
        </h2>
        <p className="text-blue-200">{result.cityName}</p>
      </div>

      <div className="card-gradient rounded-2xl p-8 w-full max-w-sm text-center">
        {/* Bingo/Wrong indicator */}
        <div
          className={`text-lg font-bold mb-4 ${
            result.bingo ? "text-green-400" : "text-red-400"
          }`}
        >
          {result.bingo ? "\u{2B50} Bingo!" : "\u{1F4A5} Wrong..."}
          {" | "}
          {result.purpose === "business" ? "\u{1F4BC} Business" : "\u{1F4F7} Tourism"}
        </div>

        {/* Amount animation */}
        <div className="my-6">
          <div
            className={`text-5xl md:text-6xl font-black ${
              isPositive ? "money-positive" : "money-negative"
            }`}
          >
            {isPositive ? "+" : ""}${Math.abs(displayAmount).toLocaleString()}
          </div>
        </div>

        {/* Details */}
        {showDetails && (
          <div className="animate-slide-up space-y-2 text-sm text-white/60">
            <div className="flex justify-between">
              <span>Base:</span>
              <span>
                {result.baseAmount >= 0 ? "+" : ""}$
                {Math.abs(result.baseAmount).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Multiplier:</span>
              <span>
                x
                {result.purpose === "business"
                  ? result.bingo
                    ? "1.2"
                    : "0.5"
                  : result.bingo
                    ? "0.8"
                    : "1.5"}
              </span>
            </div>
            {currentPlayer.tourismReturnCount > 0 && (
              <div className="flex justify-between text-emerald-300">
                <span>Tourism Buff:</span>
                <span>
                  x
                  {result.purpose === "business"
                    ? currentPlayer.earnBuff.toFixed(2)
                    : currentPlayer.spendBuff.toFixed(2)}
                </span>
              </div>
            )}
            <div className="border-t border-white/20 pt-2 flex justify-between font-bold text-white">
              <span>Balance:</span>
              <span className="text-yellow-300">
                ${currentPlayer.money.toLocaleString()}
              </span>
            </div>
          </div>
        )}
      </div>

      {showDetails && isMyTurn && (
        <button
          onClick={() => dispatch({ type: "ACKNOWLEDGE_RESULT" })}
          className="btn-primary text-lg px-8 animate-bounce-in"
        >
          {"\u{27A1}\u{FE0F}"} Next
        </button>
      )}
      {showDetails && !isMyTurn && (
        <p className="text-sm text-white/50">
          {"\u{1F440}"} Waiting for {currentPlayer.name}...
        </p>
      )}
    </div>
  );
}
