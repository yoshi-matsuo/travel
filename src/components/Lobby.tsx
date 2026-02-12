"use client";

import { useState } from "react";
import { useGame } from "@/context/GameContext";

type LobbyView = "menu" | "create" | "join";

export default function Lobby() {
  const { state, dispatch, isHost, createRoom, joinRoom } = useGame();
  const [view, setView] = useState<LobbyView>("menu");
  const [playerName, setPlayerName] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!playerName.trim()) return;
    setLoading(true);
    setError(null);
    await createRoom(playerName.trim());
    setLoading(false);
  };

  const handleJoin = async () => {
    if (!playerName.trim() || !roomCode.trim()) return;
    setLoading(true);
    setError(null);
    const err = await joinRoom(roomCode.trim(), playerName.trim());
    if (err) setError(err);
    setLoading(false);
  };

  const handleStartGame = () => {
    dispatch({ type: "START_GAME", playerNames: state.players.map((p) => p.name) });
  };

  // Waiting room (after create or join)
  if (state.phase === "waiting") {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <div className="text-center mb-8 animate-bounce-in">
          <h1 className="text-4xl md:text-6xl font-black mb-2 text-shadow-glow text-yellow-300">
            {"\u{2708}\u{FE0F}"} Global Biz-Tour English
          </h1>
        </div>

        <div className="card-gradient rounded-2xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-center mb-2 text-yellow-200">
            {"\u{1F3E0}"} Waiting Room
          </h2>

          <div className="text-center mb-6">
            <p className="text-sm text-white/60 mb-1">Room Code</p>
            <p className="text-4xl font-black text-yellow-300 tracking-widest">
              {state.roomCode}
            </p>
            <p className="text-xs text-white/40 mt-1">
              Share this code with other players
            </p>
          </div>

          <div className="space-y-3 mb-6">
            <p className="text-sm text-white/60">
              Players ({state.players.length}/3)
            </p>
            {state.players.map((p, i) => (
              <div
                key={p.playerId}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/10"
              >
                <span className="text-2xl">
                  {["\u{1F30D}", "\u{1F30E}", "\u{1F30F}"][i]}
                </span>
                <span className="font-bold flex-1">{p.name}</span>
                {i === 0 && (
                  <span className="text-xs bg-yellow-500/30 text-yellow-200 px-2 py-1 rounded-full">
                    Host
                  </span>
                )}
              </div>
            ))}
            {state.players.length < 3 && (
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-dashed border-white/20">
                <span className="text-2xl opacity-30">{"\u{1F464}"}</span>
                <span className="text-white/30">Waiting for player...</span>
              </div>
            )}
          </div>

          {isHost && state.players.length >= 2 ? (
            <button
              onClick={handleStartGame}
              className="w-full btn-primary text-xl py-4"
            >
              {"\u{1F680}"} Start Game!
            </button>
          ) : isHost ? (
            <p className="text-center text-sm text-white/50">
              Need at least 2 players to start
            </p>
          ) : (
            <p className="text-center text-sm text-white/50">
              Waiting for host to start the game...
            </p>
          )}
        </div>
      </div>
    );
  }

  // Main menu
  if (view === "menu") {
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
            {"\u{1F3AE}"} Online Match
          </h2>
          <div className="space-y-4">
            <button
              onClick={() => setView("create")}
              className="w-full py-4 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-lg font-black transition-all duration-200 hover:scale-105 shadow-lg"
            >
              {"\u{1F3E0}"} Create Room
            </button>
            <button
              onClick={() => setView("join")}
              className="w-full py-4 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-lg font-black transition-all duration-200 hover:scale-105 shadow-lg"
            >
              {"\u{1F517}"} Join Room
            </button>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-blue-300 max-w-md">
          <p>{"\u{1F4B0}"} Starting assets: $5,000</p>
          <p>{"\u{1F3C6}"} Game ends when someone goes broke!</p>
        </div>
      </div>
    );
  }

  // Create Room form
  if (view === "create") {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <div className="card-gradient rounded-2xl p-8 max-w-md w-full animate-slide-up">
          <h2 className="text-2xl font-bold text-center mb-6 text-yellow-200">
            {"\u{1F3E0}"} Create Room
          </h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-white/60 mb-1 block">
                Your Name
              </label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                placeholder="Enter your name"
                maxLength={20}
              />
            </div>
          </div>
          {error && (
            <p className="text-red-400 text-sm mt-3 text-center">{error}</p>
          )}
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => { setView("menu"); setError(null); }}
              className="flex-1 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
            >
              {"\u{2B05}\u{FE0F}"} Back
            </button>
            <button
              onClick={handleCreate}
              disabled={!playerName.trim() || loading}
              className={`flex-1 btn-primary text-lg ${
                !playerName.trim() || loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Creating..." : "\u{1F680} Create"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Join Room form
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="card-gradient rounded-2xl p-8 max-w-md w-full animate-slide-up">
        <h2 className="text-2xl font-bold text-center mb-6 text-yellow-200">
          {"\u{1F517}"} Join Room
        </h2>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-white/60 mb-1 block">
              Room Code
            </label>
            <input
              type="text"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-center text-2xl font-black tracking-widest placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
              placeholder="1234"
              maxLength={4}
            />
          </div>
          <div>
            <label className="text-sm text-white/60 mb-1 block">
              Your Name
            </label>
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
              placeholder="Enter your name"
              maxLength={20}
            />
          </div>
        </div>
        {error && (
          <p className="text-red-400 text-sm mt-3 text-center">{error}</p>
        )}
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => { setView("menu"); setError(null); }}
            className="flex-1 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
          >
            {"\u{2B05}\u{FE0F}"} Back
          </button>
          <button
            onClick={handleJoin}
            disabled={!playerName.trim() || !roomCode.trim() || loading}
            className={`flex-1 btn-primary text-lg ${
              !playerName.trim() || !roomCode.trim() || loading
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
          >
            {loading ? "Joining..." : "\u{1F517} Join"}
          </button>
        </div>
      </div>
    </div>
  );
}
