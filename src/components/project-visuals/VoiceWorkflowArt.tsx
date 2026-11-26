import shared from './ProjectVisual.module.css';
import s from './VoiceWorkflowArt.module.css';

const WAVE = [10, 22, 30, 18, 8];
const FLOW = ['M116 150 C150 150 148 112 166 112', 'M234 112 C268 112 284 150 318 150'];

/** Conceptual: configure → test → version, with an iteration loop back. */
export function VoiceWorkflowArt() {
  return (
    <svg className={shared.svg} viewBox="0 0 400 300" focusable="false">
      {/* connectors */}
      <g className={s.line}>
        {FLOW.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <path className={s.loop} d="M330 214 C330 262 70 262 70 184" />
      <g className={s.flow}>
        {FLOW.map((d) => (
          <path key={d} d={d} pathLength={1} />
        ))}
      </g>
      <g className={s.arrow}>
        <path d="M160 107 L166 112 L160 117" />
        <path d="M312 145 L318 150 L312 155" />
      </g>
      <path className={s.loopArrow} d="M65 190 L70 184 L75 190" />

      {/* configure */}
      <rect className={s.node} x="26" y="118" width="90" height="64" rx="10" />
      <rect className={s.barPlum} x="40" y="134" width="46" height="5" rx="2.5" />
      <rect className={s.barSoft} x="40" y="146" width="60" height="5" rx="2.5" />
      <rect className={s.barSage} x="40" y="158" width="34" height="5" rx="2.5" />
      <text className={shared.label} x="71" y="108" textAnchor="middle">
        configure
      </text>

      {/* test */}
      <circle className={s.ring} cx="200" cy="112" r="34" />
      <circle className={s.node} cx="200" cy="112" r="34" />
      {WAVE.map((h, i) => (
        <rect
          key={i}
          className={s.wave}
          x={182 + i * 8}
          y={112 - h / 2}
          width="4"
          height={h}
          rx="2"
        />
      ))}
      <text className={shared.label} x="200" y="164" textAnchor="middle">
        test
      </text>

      {/* version */}
      <line className={s.track} x1="330" y1="84" x2="330" y2="214" />
      <circle className={s.versionPast} cx="330" cy="96" r="6" />
      <circle className={s.versionHalo} cx="330" cy="150" r="11" />
      <circle className={s.versionActive} cx="330" cy="150" r="7" />
      <circle className={s.versionDraft} cx="330" cy="204" r="6" />
      <text className={shared.label} x="344" y="99">v1</text>
      <text className={shared.label} x="344" y="153">v2</text>
      <text className={shared.label} x="344" y="207">v3</text>
      <text className={shared.label} x="330" y="70" textAnchor="middle">
        version
      </text>

      <text className={`${shared.label} ${s.loopLabel}`} x="200" y="254" textAnchor="middle">
        iterate
      </text>
    </svg>
  );
}
