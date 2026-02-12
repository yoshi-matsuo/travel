"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useRef,
  ReactNode,
} from "react";
import {
  GameState,
  Player,
  CountryId,
  PurposeType,
  City,
} from "@/types/game";
import { getBusinessBaseAmount, getTourismBaseAmount } from "@/data/cities";
import { supabase } from "@/lib/supabase";

// ---------- Player ID (persisted in localStorage) ----------
function getMyPlayerId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("playerId");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("playerId", id);
  }
  return id;
}

// ---------- Initial State ----------
const initialState: GameState = {
  players: [],
  currentPlayerIndex: 0,
  phase: "lobby",
  selectedCountry: null,
  selectedPurpose: null,
  selectedCity: null,
  visitedCitiesThisTrip: [],
  lastQuizResult: null,
  winner: null,
  turnCount: 0,
  roomCode: null,
  roomId: null,
};

// ---------- Actions ----------
export type GameAction =
  | { type: "SET_STATE"; state: GameState }
  | { type: "START_GAME"; playerNames: string[] }
  | { type: "SELECT_COUNTRY"; country: CountryId }
  | { type: "SELECT_PURPOSE"; purpose: PurposeType }
  | { type: "SELECT_CITY"; city: City }
  | { type: "SUBMIT_QUIZ"; bingo: boolean }
  | { type: "ACKNOWLEDGE_RESULT" }
  | { type: "NEXT_MOVE"; destination: "japan" | City }
  | { type: "ACKNOWLEDGE_RETURN" }
  | { type: "RESET_GAME" };

// ---------- Calculator ----------
function calculateAmount(
  city: City,
  purpose: PurposeType,
  bingo: boolean,
  player: Player
): { baseAmount: number; finalAmount: number } {
  if (purpose === "business") {
    const base = getBusinessBaseAmount(city.rank);
    const multiplier = bingo ? 1.2 : 0.5;
    return { baseAmount: base, finalAmount: Math.round(base * multiplier * player.earnBuff) };
  } else {
    const base = getTourismBaseAmount(city.rank);
    const multiplier = bingo ? 0.8 : 1.5;
    return { baseAmount: base, finalAmount: Math.round(base * multiplier * player.spendBuff) };
  }
}

function checkGameOver(players: Player[]): Player | null {
  const busted = players.some((p) => p.money <= 0);
  if (!busted) return null;
  return players.reduce((best, p) => (p.money > best.money ? p : best));
}

// ---------- Reducer ----------
function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "SET_STATE":
      return action.state;

    case "START_GAME": {
      // If players already exist (online lobby), keep them; otherwise create from names
      const players: Player[] = state.players.length > 0
        ? state.players
        : action.playerNames.map((name, i) => ({
            id: i,
            playerId: crypto.randomUUID(),
            name,
            money: 5000,
            location: "japan" as const,
            earnBuff: 1.0,
            spendBuff: 1.0,
            tourismReturnCount: 0,
          }));
      return {
        ...state,
        players,
        phase: "countryRoulette",
        turnCount: 1,
      };
    }

    case "SELECT_COUNTRY": {
      const players = state.players.map((p, i) =>
        i === state.currentPlayerIndex ? { ...p, location: action.country } : p
      );
      return { ...state, players, selectedCountry: action.country, phase: "purposeSelect", visitedCitiesThisTrip: [] };
    }

    case "SELECT_PURPOSE":
      return { ...state, selectedPurpose: action.purpose, phase: "citySelect" };

    case "SELECT_CITY": {
      const players = state.players.map((p, i) =>
        i === state.currentPlayerIndex ? { ...p, location: action.city.id } : p
      );
      return {
        ...state,
        players,
        selectedCity: action.city,
        visitedCitiesThisTrip: [...state.visitedCitiesThisTrip, action.city.id],
        phase: "quiz",
      };
    }

    case "SUBMIT_QUIZ": {
      const player = state.players[state.currentPlayerIndex];
      const city = state.selectedCity!;
      const purpose = state.selectedPurpose!;
      const { baseAmount, finalAmount } = calculateAmount(city, purpose, action.bingo, player);
      const newMoney = player.money + finalAmount;
      const players = state.players.map((p, i) =>
        i === state.currentPlayerIndex ? { ...p, money: newMoney } : p
      );
      const winner = checkGameOver(players);
      return {
        ...state,
        players,
        lastQuizResult: { bingo: action.bingo, baseAmount, finalAmount, purpose, cityName: city.nameEn },
        phase: winner ? "gameOver" : "result",
        winner,
      };
    }

    case "ACKNOWLEDGE_RESULT":
      return { ...state, phase: "nextMoveRoulette" };

    case "NEXT_MOVE": {
      if (action.destination === "japan") {
        const purpose = state.selectedPurpose;
        const players = state.players.map((p, i) => {
          if (i !== state.currentPlayerIndex) return p;
          if (purpose === "tourism") {
            return {
              ...p,
              location: "japan" as const,
              earnBuff: p.earnBuff * 1.3,
              spendBuff: p.spendBuff * 0.7,
              tourismReturnCount: p.tourismReturnCount + 1,
            };
          }
          return { ...p, location: "japan" as const };
        });
        return { ...state, players, phase: "returnToJapan" };
      } else {
        const city = action.destination;
        const players = state.players.map((p, i) =>
          i === state.currentPlayerIndex ? { ...p, location: city.id } : p
        );
        return {
          ...state,
          players,
          selectedCity: city,
          visitedCitiesThisTrip: [...state.visitedCitiesThisTrip, city.id],
          phase: "quiz",
        };
      }
    }

    case "ACKNOWLEDGE_RETURN": {
      const nextPlayerIndex = (state.currentPlayerIndex + 1) % state.players.length;
      return {
        ...state,
        currentPlayerIndex: nextPlayerIndex,
        selectedCountry: null,
        selectedPurpose: null,
        selectedCity: null,
        visitedCitiesThisTrip: [],
        lastQuizResult: null,
        phase: "countryRoulette",
        turnCount: state.turnCount + 1,
      };
    }

    case "RESET_GAME":
      return { ...initialState, roomCode: state.roomCode, roomId: state.roomId };

    default:
      return state;
  }
}

// ---------- Context ----------
interface GameContextType {
  state: GameState;
  dispatch: (action: GameAction) => void;
  myPlayerId: string;
  isMyTurn: boolean;
  isHost: boolean;
  createRoom: (playerName: string) => Promise<void>;
  joinRoom: (code: string, playerName: string) => Promise<string | null>;
}

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, localDispatch] = useReducer(gameReducer, initialState);
  const myPlayerId = useRef(getMyPlayerId());
  const subscriptionRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  // Derive isMyTurn & isHost
  const currentPlayer = state.players[state.currentPlayerIndex];
  const isMyTurn = currentPlayer?.playerId === myPlayerId.current;
  const isHost = state.players.length > 0 && state.players[0].playerId === myPlayerId.current;

  // Sync state to Supabase (called by active player after local dispatch)
  const syncToSupabase = useCallback(
    async (newState: GameState) => {
      if (!newState.roomId) return;
      const status = newState.phase === "gameOver" ? "finished" : "playing";
      await supabase
        .from("rooms")
        .update({ game_state: newState, status })
        .eq("id", newState.roomId);
    },
    []
  );

  // Online dispatch: update local + sync to Supabase
  const dispatch = useCallback(
    (action: GameAction) => {
      localDispatch(action);
      // We need the new state after dispatch, so we compute it
      // Use a microtask to read the updated state
    },
    []
  );

  // After state changes, sync to Supabase if we caused the change
  const lastActionByMe = useRef(false);

  const onlineDispatch = useCallback(
    (action: GameAction) => {
      if (action.type === "SET_STATE") {
        localDispatch(action);
        return;
      }
      lastActionByMe.current = true;
      localDispatch(action);
    },
    []
  );

  useEffect(() => {
    if (lastActionByMe.current && state.roomId) {
      lastActionByMe.current = false;
      syncToSupabase(state);
    }
  }, [state, syncToSupabase]);

  // Subscribe to room changes
  const subscribeToRoom = useCallback((roomId: string) => {
    if (subscriptionRef.current) {
      subscriptionRef.current.unsubscribe();
    }

    const channel = supabase
      .channel(`room-${roomId}`)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "rooms", filter: `id=eq.${roomId}` },
        (payload) => {
          const newGameState = payload.new.game_state as GameState;
          // Preserve roomId and roomCode
          newGameState.roomId = roomId;
          newGameState.roomCode = (payload.new as { code: string }).code;
          localDispatch({ type: "SET_STATE", state: newGameState });
        }
      )
      .subscribe();

    subscriptionRef.current = channel;
  }, []);

  // Create Room
  const createRoom = useCallback(
    async (playerName: string) => {
      const pid = myPlayerId.current;
      const code = String(Math.floor(1000 + Math.random() * 9000));
      const newPlayer: Player = {
        id: 0,
        playerId: pid,
        name: playerName,
        money: 5000,
        location: "japan",
        earnBuff: 1.0,
        spendBuff: 1.0,
        tourismReturnCount: 0,
      };
      const gameState: GameState = {
        ...initialState,
        players: [newPlayer],
        phase: "waiting",
        roomCode: code,
        roomId: null,
      };

      const { data, error } = await supabase
        .from("rooms")
        .insert({ code, host_id: pid, game_state: gameState, status: "waiting" })
        .select()
        .single();

      if (error || !data) {
        console.error("Failed to create room:", error);
        return;
      }

      gameState.roomId = data.id;
      localDispatch({ type: "SET_STATE", state: gameState });
      subscribeToRoom(data.id);
    },
    [subscribeToRoom]
  );

  // Join Room
  const joinRoom = useCallback(
    async (code: string, playerName: string): Promise<string | null> => {
      const pid = myPlayerId.current;

      const { data, error } = await supabase
        .from("rooms")
        .select("*")
        .eq("code", code)
        .eq("status", "waiting")
        .single();

      if (error || !data) return "Room not found";

      const currentState = data.game_state as GameState;

      if (currentState.players.length >= 3) return "Room is full";
      if (currentState.players.some((p) => p.playerId === pid)) return "Already in room";

      const newPlayer: Player = {
        id: currentState.players.length,
        playerId: pid,
        name: playerName,
        money: 5000,
        location: "japan",
        earnBuff: 1.0,
        spendBuff: 1.0,
        tourismReturnCount: 0,
      };

      const updatedState: GameState = {
        ...currentState,
        players: [...currentState.players, newPlayer],
        roomId: data.id,
        roomCode: code,
      };

      await supabase
        .from("rooms")
        .update({ game_state: updatedState })
        .eq("id", data.id);

      updatedState.roomId = data.id;
      localDispatch({ type: "SET_STATE", state: updatedState });
      subscribeToRoom(data.id);

      return null; // success
    },
    [subscribeToRoom]
  );

  // Cleanup subscription on unmount
  useEffect(() => {
    return () => {
      subscriptionRef.current?.unsubscribe();
    };
  }, []);

  return (
    <GameContext.Provider
      value={{ state, dispatch: onlineDispatch, myPlayerId: myPlayerId.current, isMyTurn, isHost, createRoom, joinRoom }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}
