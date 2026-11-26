import d from './diagrams.module.css';
import s from './TestingEvolution.module.css';

interface Stage {
  name: string;
  medium: string;
  gains: string[];
  gap?: string;
}

const STAGES: Stage[] = [
  {
    name: 'Text chat',
    medium: 'text',
    gains: ['Fast to iterate'],
    gap: 'Can’t show how the agent sounds',
  },
  {
    name: 'Phone calls',
    medium: 'phone',
    gains: ['Real voice'],
    gap: 'Slower feedback loop',
  },
  {
    name: 'Browser voice testing',
    medium: 'real time',
    gains: ['Real voice, instantly', 'Started from the browser'],
  },
];

/** Fig: why each testing iteration was introduced. */
export function TestingEvolution() {
  return (
    <ol className={s.stages}>
      {STAGES.map((stage, i) => {
        const isCurrent = !stage.gap;
        return (
          <li key={stage.name} className={`${s.stage} ${isCurrent ? s.current : ''}`}>
            <div className={s.head}>
              <span className={s.index}>{String(i + 1).padStart(2, '0')}</span>
              <span className={d.kicker}>{stage.medium}</span>
            </div>
            <p className={s.name}>{stage.name}</p>
            <ul className={s.points}>
              {stage.gains.map((gain) => (
                <li key={gain} className={s.gain}>
                  <span className={s.mark} aria-hidden="true">+</span>
                  {gain}
                </li>
              ))}
              {stage.gap && (
                <li className={s.gap}>
                  <span className={s.mark} aria-hidden="true">−</span>
                  <span className={s.srOnly}>Limitation: </span>
                  {stage.gap}
                </li>
              )}
            </ul>
            {isCurrent && <span className={s.badge}>built from scratch</span>}
          </li>
        );
      })}
    </ol>
  );
}
