import shared from './ProjectVisual.module.css';
import s from './CalendarArt.module.css';

const LEFT = 52;
const TOP = 66;
const CELL = 30;
const STEP = 38;
const START = 2; // month begins on the third column
const DAYS = 31;
const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const RANGE = { row: 1, from: 2, to: 5 };
const TODAY = { row: 2, col: 1 }; // day 14, matches the featured card
const TRACKED = new Set([3, 5, 9, 10, 11, 12, 16, 19, 23, 26, 30]);

/** Calm, calendar-inspired composition: date cards and gentle tracking cues. */
export function CalendarArt() {
  const x = (c: number) => LEFT + c * STEP;
  const y = (r: number) => TOP + r * STEP;

  return (
    <svg className={shared.svg} viewBox="0 0 400 300" focusable="false">
      {WEEKDAYS.map((d, c) => (
        <text key={c} className={shared.label} x={x(c) + CELL / 2} y="54" textAnchor="middle">
          {d}
        </text>
      ))}

      {/* soft range behind a run of days */}
      <rect
        className={s.range}
        x={x(RANGE.from) - 4}
        y={y(RANGE.row) - 4}
        width={(RANGE.to - RANGE.from) * STEP + CELL + 8}
        height={CELL + 8}
        rx="11"
      />

      {Array.from({ length: 5 }, (_, r) =>
        Array.from({ length: 7 }, (_, c) => {
          const index = r * 7 + c;
          const day = index - START + 1;
          if (day < 1 || day > DAYS) {
            return <rect key={index} className={s.empty} x={x(c)} y={y(r)} width={CELL} height={CELL} rx="7" />;
          }
          const inRange = r === RANGE.row && c >= RANGE.from && c <= RANGE.to;
          return (
            <g key={index}>
              <rect className={inRange ? s.dayRange : s.day} x={x(c)} y={y(r)} width={CELL} height={CELL} rx="7" />
              <text className={s.dayNum} x={x(c) + 6} y={y(r) + 11}>
                {day}
              </text>
              {TRACKED.has(day) && <circle className={s.dot} cx={x(c) + CELL / 2} cy={y(r) + 22} r="2.4" />}
            </g>
          );
        }),
      )}

      <rect className={s.today} x={x(TODAY.col) - 2} y={y(TODAY.row) - 2} width={CELL + 4} height={CELL + 4} rx="9" />

      {/* featured date card */}
      <g className={s.feature}>
        <rect className={s.featureShadow} x="270" y="182" width="104" height="96" rx="12" />
        <rect className={s.featureCard} x="264" y="174" width="104" height="96" rx="12" />
        <text className={shared.label} x="280" y="196">
          today
        </text>
        <text className={s.featureNum} x="279" y="236">
          14
        </text>
        <rect className={s.pillSage} x="280" y="250" width="22" height="6" rx="3" />
        <rect className={s.pillMauve} x="306" y="250" width="14" height="6" rx="3" />
        <rect className={s.pillPlum} x="324" y="250" width="28" height="6" rx="3" />
      </g>
    </svg>
  );
}
