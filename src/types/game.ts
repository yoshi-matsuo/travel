export type CountryId = "china" | "india" | "germany" | "usa" | "brazil";

export interface CityQuiz {
  question: string;
  answer: string;
  translation: string;
}

export interface City {
  id: string;
  name: string;
  nameEn: string;
  country: CountryId;
  rank: 1 | 2 | 3;
  businessDesc: string;
  tourismDesc: string;
  businessQuiz: CityQuiz;
  tourismQuiz: CityQuiz;
}

export interface CountryInfo {
  id: CountryId;
  name: string;
  nameEn: string;
  emoji: string;
  color: string;
  cities: City[];
}

export type PurposeType = "business" | "tourism";

export interface Player {
  id: number;
  playerId: string; // UUID for online identification
  name: string;
  money: number;
  location: "japan" | string; // "japan" or city id
  earnBuff: number;   // starts 1.0, ×1.3 each tourism return
  spendBuff: number;  // starts 1.0, ×0.7 each tourism return
  tourismReturnCount: number;
}

export type GamePhase =
  | "lobby"
  | "waiting"
  | "countryRoulette"
  | "purposeSelect"
  | "citySelect"
  | "quiz"
  | "result"
  | "nextMoveRoulette"
  | "returnToJapan"
  | "gameOver";

export interface QuizResult {
  bingo: boolean;
  baseAmount: number;
  finalAmount: number;
  purpose: PurposeType;
  cityName: string;
}

export interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  phase: GamePhase;
  selectedCountry: CountryId | null;
  selectedPurpose: PurposeType | null;
  selectedCity: City | null;
  visitedCitiesThisTrip: string[];
  lastQuizResult: QuizResult | null;
  winner: Player | null;
  turnCount: number;
  roomCode: string | null;
  roomId: string | null;
}
