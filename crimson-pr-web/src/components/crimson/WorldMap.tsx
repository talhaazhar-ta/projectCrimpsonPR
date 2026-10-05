import { regions } from "@/data/crimson-media";

// A coarse dotted world map: 60 columns (6° of longitude each) by 28 rows (5° of latitude, from 82°N).
// Each entry is [row, first column, last column] of a run of land.
const LAND: [number, number, number][] = [
  [0, 15, 18], [0, 22, 26],
  [1, 12, 17], [1, 20, 27], [1, 33, 33], [1, 46, 48],
  [2, 10, 17], [2, 21, 26], [2, 33, 34], [2, 40, 55],
  [3, 3, 19], [3, 22, 25], [3, 27, 27], [3, 32, 58],
  [4, 3, 14], [4, 17, 19], [4, 23, 24], [4, 31, 57],
  [5, 7, 14], [5, 17, 19], [5, 29, 29], [5, 32, 56],
  [6, 9, 20], [6, 28, 29], [6, 31, 54],
  [7, 9, 20], [7, 30, 53],
  [8, 9, 18], [8, 28, 29], [8, 31, 52], [8, 53, 53],
  [9, 10, 17], [9, 29, 29], [9, 31, 31], [9, 34, 51], [9, 52, 53],
  [10, 10, 16], [10, 28, 50], [10, 52, 52],
  [11, 11, 13], [11, 16, 16], [11, 27, 35], [11, 36, 39], [11, 40, 50],
  [12, 12, 14], [12, 16, 17], [12, 27, 39], [12, 41, 48], [12, 50, 50],
  [13, 13, 15], [13, 18, 18], [13, 27, 38], [13, 42, 43], [13, 46, 48], [13, 50, 50],
  [14, 15, 16], [14, 27, 38], [14, 43, 43], [14, 46, 47], [14, 50, 51],
  [15, 16, 20], [15, 28, 38], [15, 43, 43], [15, 46, 47], [15, 51, 51],
  [16, 17, 21], [16, 31, 37], [16, 46, 49],
  [17, 16, 23], [17, 31, 36], [17, 47, 50], [17, 52, 54],
  [18, 17, 24], [18, 32, 36], [18, 47, 49], [18, 53, 54],
  [19, 17, 23], [19, 32, 36], [19, 38, 38], [19, 51, 53],
  [20, 18, 23], [20, 32, 35], [20, 37, 38], [20, 49, 54],
  [21, 18, 22], [21, 32, 35], [21, 37, 37], [21, 49, 55],
  [22, 18, 21], [22, 32, 35], [22, 49, 55],
  [23, 18, 20], [23, 33, 34], [23, 49, 50], [23, 52, 55],
  [24, 18, 20], [24, 54, 54], [24, 59, 59],
  [25, 18, 19], [25, 54, 54], [25, 58, 58],
  [26, 18, 19],
  [27, 18, 18],
];

const COLS = 60;
const ROWS = 28;
const STEP = 100 / COLS;

function regionOf(row: number, col: number) {
  if (col <= 26) return row >= 15 || (row >= 11 && col <= 18) ? "latin-america" : "north-america";
  if ((row >= 17 && col >= 52) || (row >= 19 && col >= 49)) return "australia";
  if (col <= 36 && row <= 8) return "europe";
  if (row >= 9 && row <= 13 && col >= (row <= 10 ? 35 : 36) && col <= 40) return "middle-east";
  if (col <= 38 && row >= 9) return "africa";
  return "asia";
}

const DOTS = LAND.flatMap(([row, from, to]) =>
  Array.from({ length: to - from + 1 }, (_, i) => {
    const col = from + i;
    return { key: `${row}-${col}`, cx: (col + 0.5) * STEP, cy: (row + 0.5) * STEP, region: regionOf(row, col) };
  }),
);

type Props = { active: string | null; onSelect?: (id: string) => void };

/** Decorative map. The region buttons next to it are the accessible control, so the SVG is hidden from assistive tech. */
export default function WorldMap({ active, onSelect }: Props) {
  return (
    <svg className="cr-map" viewBox={`0 0 100 ${ROWS * STEP}`} aria-hidden="true" focusable="false">
      {DOTS.map((d) => (
        <circle key={d.key} cx={d.cx} cy={d.cy} r={0.46} className={d.region === active ? "is-on" : undefined} />
      ))}
      {regions.map((r, i) => (
        <g
          key={r.id}
          className={`cr-map__pin${r.id === active ? " is-on" : ""}`}
          style={{ ["--i" as string]: i }}
          onClick={onSelect ? () => onSelect(r.id) : undefined}
        >
          <circle cx={r.x} cy={r.y} r={3.2} className="cr-map__hit" />
          <circle cx={r.x} cy={r.y} r={1.1} className="cr-map__pulse" />
          <circle cx={r.x} cy={r.y} r={1.1} className="cr-map__core" />
        </g>
      ))}
    </svg>
  );
}
