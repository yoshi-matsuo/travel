"use client";

import { useGame } from "@/context/GameContext";
import Lobby from "./Lobby";
import PlayerStatus from "./PlayerStatus";
import WorldMap from "./WorldMap";
import CountryRoulette from "./CountryRoulette";
import PurposeSelect from "./PurposeSelect";
import CitySelect from "./CitySelect";
import QuizEvent from "./QuizEvent";
import ResultDisplay from "./ResultDisplay";
import NextMoveRoulette from "./NextMoveRoulette";
import ReturnToJapan from "./ReturnToJapan";
import GameOver from "./GameOver";

export default function GameBoard() {
  const { state } = useGame();

  if (state.phase === "lobby" || state.phase === "waiting") {
    return <Lobby />;
  }

  if (state.phase === "gameOver") {
    return <GameOver />;
  }

  const renderPhase = () => {
    switch (state.phase) {
      case "countryRoulette":
        return <CountryRoulette />;
      case "purposeSelect":
        return <PurposeSelect />;
      case "citySelect":
        return <CitySelect />;
      case "quiz":
        return <QuizEvent />;
      case "result":
        return <ResultDisplay />;
      case "nextMoveRoulette":
        return <NextMoveRoulette />;
      case "returnToJapan":
        return <ReturnToJapan />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen p-2 md:p-4 flex flex-col gap-2">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-xl md:text-2xl font-black text-yellow-300 text-shadow-glow">
          {"\u{2708}\u{FE0F}"} Global Biz-Tour English
        </h1>
      </div>

      {/* Player Status */}
      <PlayerStatus />

      {/* World Map */}
      <WorldMap />

      {/* Phase Content */}
      <div className="flex-1 flex flex-col items-center justify-center py-2">
        {renderPhase()}
      </div>
    </div>
  );
}
