"use client";

import { useState } from "react";
import { useGame } from "@/context/GameContext";
import { getCountryById } from "@/data/cities";

export default function QuizEvent() {
  const { state, dispatch, isMyTurn } = useGame();
  const [showAnswer, setShowAnswer] = useState(false);

  const city = state.selectedCity;
  const purpose = state.selectedPurpose;
  const country = city ? getCountryById(city.country) : null;
  const currentPlayer = state.players[state.currentPlayerIndex];

  if (!city || !purpose || !country) return null;

  const quiz =
    purpose === "business" ? city.businessQuiz : city.tourismQuiz;

  const handleReveal = () => {
    setShowAnswer(true);
  };

  const handleAnswer = (isBingo: boolean) => {
    dispatch({ type: "SUBMIT_QUIZ", bingo: isBingo });
  };

  // Split answer into lines for readable display
  const answerLines = quiz.answer.split("\n").filter((l) => l.trim());

  return (
    <div className="flex flex-col items-center gap-3 animate-slide-up">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-yellow-200 mb-1">
          {purpose === "business" ? "\u{1F4BC}" : "\u{1F4F7}"}{" "}
          {city.nameEn}
        </h2>
        <p className="text-blue-200">
          {country.emoji} {country.nameEn} |{" "}
          {purpose === "business" ? "Business" : "Tourism"}
        </p>
      </div>

      {/* City description */}
      <div className="card-gradient rounded-2xl p-5 w-full max-w-lg">
        <p className="text-base text-white/70 leading-relaxed">
          {purpose === "business" ? city.businessDesc : city.tourismDesc}
        </p>
      </div>

      {/* Quiz */}
      <div className="card-gradient rounded-2xl p-6 w-full max-w-lg">
        <div className="text-center mb-4">
          <span className="text-xs bg-yellow-500/30 text-yellow-200 px-3 py-1 rounded-full">
            {"\u{1F4DD}"} English Quiz
          </span>
        </div>
        <h3 className="text-xl font-bold text-center leading-relaxed mb-6">
          {quiz.question}
        </h3>

        <p className="text-center text-sm text-white/50 mb-4">
          {currentPlayer.name}, say your answer out loud!
        </p>

        {!isMyTurn ? (
          <div className="text-center py-4">
            <p className="text-lg text-white/60">
              {"\u{1F440}"} Watching {currentPlayer.name} answer...
            </p>
          </div>
        ) : !showAnswer ? (
          <div className="flex justify-center">
            <button
              onClick={handleReveal}
              className="px-10 py-4 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 font-black text-xl transition-all duration-200 hover:scale-105 shadow-lg"
            >
              {"\u{1F4A1}"} Answer
            </button>
          </div>
        ) : (
          <div className="animate-bounce-in">
            <div className="bg-white/10 rounded-xl p-4 mb-4">
              <p className="text-sm text-white/60 mb-2">Answer:</p>
              {answerLines.map((line, i) => (
                <p key={i} className="text-lg font-bold text-yellow-300 leading-relaxed">
                  {line}
                </p>
              ))}
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={() => handleAnswer(true)}
                className="flex-1 max-w-[160px] py-4 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 font-black text-xl transition-all duration-200 hover:scale-105 shadow-lg"
              >
                {"\u{2B50}"} Bingo!
              </button>
              <button
                onClick={() => handleAnswer(false)}
                className="flex-1 max-w-[160px] py-4 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 hover:from-red-400 hover:to-rose-500 font-black text-xl transition-all duration-200 hover:scale-105 shadow-lg"
              >
                {"\u{1F4A5}"} Wrong...
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
