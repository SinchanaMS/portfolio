import shared from './ProjectVisual.module.css';
import s from './DataGridArt.module.css';

const COLS = [36, 96, 186, 256, 336]; // column boundaries (x)
const TOP = 36;
const HEADER = 28;
const ROW = 24;
const ROWS = 8;
// Deterministic "content" widths per cell, as fractions of the cell width.
const FILL = [0.55, 0.7, 0.4, 0.62, 0.35, 0.8, 0.5, 0.66, 0.45, 0.58, 0.72, 0.38];

/** Stylised virtualised grid: only a window of rows is rendered. */
export function DataGridArt() {
  const bodyTop = TOP + HEADER;
  const bottom = bodyTop + ROWS * ROW;

  return (
    <svg className={shared.svg} viewBox="0 0 400 300" focusable="false">
      {/* virtual rows outside the rendered window */}
      {[12, 22].map((y, i) => (
        <line key={`a${y}`} className={s.ghost} x1={COLS[0]} x2={COLS[4]} y1={y} y2={y} style={{ opacity: 0.35 + i * 0.3 }} />
      ))}
      {[bottom + 12, bottom + 22, bottom + 32].map((y, i) => (
        <line key={`b${y}`} className={s.ghost} x1={COLS[0]} x2={COLS[4]} y1={y} y2={y} style={{ opacity: 0.65 - i * 0.22 }} />
      ))}

      {/* table */}
      <rect className={s.card} x={COLS[0]} y={TOP} width={COLS[4] - COLS[0]} height={bottom - TOP} rx="8" />
      <path
        className={s.header}
        d={`M${COLS[0]} ${bodyTop} V${TOP + 8} Q${COLS[0]} ${TOP} ${COLS[0] + 8} ${TOP} H${COLS[4] - 8} Q${COLS[4]} ${TOP} ${COLS[4]} ${TOP + 8} V${bodyTop} Z`}
      />

      {Array.from({ length: ROWS }, (_, r) =>
        r % 2 === 1 ? (
          <rect key={`s${r}`} className={s.stripe} x={COLS[0] + 1} y={bodyTop + r * ROW} width={COLS[4] - COLS[0] - 2} height={ROW} />
        ) : null,
      )}

      {/* selection (moves down a row on hover) */}
      <g className={s.selection}>
        <rect x={COLS[1]} y={bodyTop + 2 * ROW} width={COLS[3] - COLS[1]} height={ROW * 2} rx="2" />
      </g>

      {/* grid lines */}
      {COLS.slice(1, 4).map((x) => (
        <line key={`c${x}`} className={s.gridLine} x1={x} x2={x} y1={TOP} y2={bottom} />
      ))}
      <line className={s.headerRule} x1={COLS[0]} x2={COLS[4]} y1={bodyTop} y2={bodyTop} />

      {/* header labels + sort cue */}
      {COLS.slice(0, 4).map((x, c) => (
        <rect key={`h${x}`} className={s.headerBar} x={x + 10} y={TOP + 12} width={(COLS[c + 1] - x) * 0.42} height="4" rx="2" />
      ))}
      <path className={s.sort} d={`M${COLS[2] - 16} ${TOP + 12} l4 5 l4 -5 z`} />

      {/* cell content */}
      {Array.from({ length: ROWS }, (_, r) =>
        COLS.slice(0, 4).map((x, c) => {
          const w = (COLS[c + 1] - x - 20) * FILL[(r * 4 + c) % FILL.length];
          return (
            <rect
              key={`${r}-${c}`}
              className={c === 0 ? s.cellKey : s.cell}
              x={x + 10}
              y={bodyTop + r * ROW + 10}
              width={w}
              height="4"
              rx="2"
            />
          );
        }),
      )}

      {/* scrollbar: a small thumb implies a much larger dataset */}
      <rect className={s.track} x="352" y={TOP} width="5" height={bottom - TOP} rx="2.5" />
      <g className={s.thumb}>
        <rect x="352" y={TOP + 22} width="5" height="22" rx="2.5" />
      </g>
      <text className={shared.label} transform={`translate(372 ${(TOP + bottom) / 2}) rotate(90)`} textAnchor="middle">
        rendered window
      </text>
    </svg>
  );
}
