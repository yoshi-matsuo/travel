"use client";

import { useGame } from "@/context/GameContext";
import { countries, getCityById } from "@/data/cities";

const countryPositions: Record<string, { x: number; y: number }> = {
  japan: { x: 82, y: 32 },
  china: { x: 70, y: 32 },
  india: { x: 62, y: 41 },
  germany: { x: 44, y: 25 },
  usa: { x: 16, y: 32 },
  brazil: { x: 28, y: 45.6 },
};

// Per-country offsets for circle and label relative to base position
const countryOffsets: Record<string, { circle?: { dx: number; dy: number }; label?: { dx: number; dy: number } }> = {
  china:  { label: { dx: -2.6, dy: 0.6 } },
  india:  { circle: { dx: 1.2, dy: -1.8 }, label: { dx: -2.4, dy: -1.8 } },
};

const playerOffsets = [
  { dx: -3, dy: -3 },
  { dx: 3, dy: -3 },
  { dx: 0, dy: 3 },
];

export default function WorldMap() {
  const { state } = useGame();

  return (
    <div className="card-gradient rounded-xl p-2 w-full max-w-4xl mx-auto">
      <div className="relative w-full" style={{ paddingBottom: "50%" }}>
        <svg
          viewBox="0 0 100 50"
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background map image */}
          <image
            href="/wmap.png"
            x="0"
            y="0"
            width="100"
            height="50"
            preserveAspectRatio="xMidYMid slice"
            opacity="0.35"
          />

          {/* Country markers */}
          {/* Japan (home) */}
          <circle
            cx={countryPositions.japan.x}
            cy={countryPositions.japan.y}
            r="3"
            fill="rgba(236,72,153,0.3)"
            stroke="#ec4899"
            strokeWidth="0.3"
          />
          {/* Japan flag above text */}
          <text
            x={countryPositions.japan.x}
            y={countryPositions.japan.y - 8}
            textAnchor="middle"
            fill="white"
            fontSize="3.6"
          >
            {"\u{1F1EF}\u{1F1F5}"}
          </text>
          {/* Japan text */}
          <text
            x={countryPositions.japan.x}
            y={countryPositions.japan.y - 4.5}
            textAnchor="middle"
            fill="white"
            fontSize="3.6"
            fontWeight="bold"
          >
            Japan
          </text>

          {countries.map((c) => {
            const pos = countryPositions[c.id];
            const offsets = countryOffsets[c.id];
            const isSelected = state.selectedCountry === c.id;

            const circleX = pos.x + (offsets?.circle?.dx ?? 0);
            const circleY = pos.y + (offsets?.circle?.dy ?? 0);
            const labelX = pos.x + (offsets?.label?.dx ?? 0);
            const labelY = pos.y - 5 + (offsets?.label?.dy ?? 0);

            return (
              <g key={c.id}>
                <circle
                  cx={circleX}
                  cy={circleY}
                  r={isSelected ? "3.5" : "2.5"}
                  fill={
                    isSelected
                      ? `${c.color}66`
                      : `${c.color}33`
                  }
                  stroke={c.color}
                  strokeWidth={isSelected ? "0.4" : "0.2"}
                />
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor="middle"
                  fill="white"
                  fontSize="3.6"
                  fontWeight="bold"
                >
                  {c.emoji} {c.nameEn}
                </text>
              </g>
            );
          })}

          {/* Player positions */}
          {state.players.map((player, i) => {
            let pos;
            if (player.location === "japan") {
              pos = countryPositions.japan;
            } else {
              const city = getCityById(player.location);
              if (city) {
                pos = countryPositions[city.country];
              } else {
                pos = countryPositions[player.location] || countryPositions.japan;
              }
            }

            const offset = playerOffsets[i];
            const colors = ["#3b82f6", "#f43f5e", "#10b981"];

            return (
              <g key={player.id}>
                <circle
                  cx={pos.x + offset.dx}
                  cy={pos.y + offset.dy}
                  r="1.5"
                  fill={colors[i]}
                  stroke="white"
                  strokeWidth="0.3"
                  className={
                    i === state.currentPlayerIndex
                      ? "animate-pulse"
                      : ""
                  }
                />
                <text
                  x={pos.x + offset.dx}
                  y={pos.y + offset.dy + 0.5}
                  textAnchor="middle"
                  fill="white"
                  fontSize="1.2"
                  fontWeight="bold"
                >
                  {i + 1}
                </text>
              </g>
            );
          })}

          {/* Flight path */}
          {state.selectedCountry && (
            <line
              x1={countryPositions.japan.x}
              y1={countryPositions.japan.y}
              x2={countryPositions[state.selectedCountry].x}
              y2={countryPositions[state.selectedCountry].y}
              stroke="rgba(255,215,0,0.4)"
              strokeWidth="0.2"
              strokeDasharray="1,0.5"
            />
          )}
        </svg>
      </div>
    </div>
  );
}
