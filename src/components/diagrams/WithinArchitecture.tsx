import d from './diagrams.module.css';
import s from './WithinArchitecture.module.css';

/**
 * Fig. 1 — What happens when you save a check-in.
 * A swimlane sequence: each numbered step sits in the lane responsible for it.
 * Lane order puts the pure rules between screens and storage so that the two
 * "calls into the rules" steps (validation, ranking) sit next to their caller.
 */

type Lane = 'ui' | 'rules' | 'data';

const LANE_NAME: Record<Lane, string> = {
  ui: 'Screens & hooks',
  rules: 'Domain rules',
  data: 'Data',
};

interface StepNode {
  lane: Lane;
  label: string;
  sub: string;
  accent?: boolean;
  badge?: string;
  /** Draw a call connector from the node on its left */
  called?: boolean;
}

const STEPS: StepNode[][] = [
  [{ lane: 'ui', label: 'You save a check-in', sub: 'symptoms, energy or flow, on the check-in screen' }],
  [
    {
      lane: 'data',
      label: 'Repository validates first',
      sub: 'nothing is written if a rule fails',
      called: true,
    },
    { lane: 'rules', label: 'Rules check the record', sub: 'validateCheckIn(): plain TypeScript' },
  ],
  [
    {
      lane: 'data',
      label: 'Complete record saved to IndexedDB',
      sub: 'one check-in per day',
      accent: true,
      badge: 'Source of truth',
    },
  ],
  [{ lane: 'ui', label: 'useLiveQuery re-reads', sub: 'its query depends on check-ins, so it runs again' }],
  [
    { lane: 'ui', label: 'Hook builds a fresh context', sub: 'phase + today’s check-in + dismissals' },
    { lane: 'rules', label: 'Engine ranks suggestions', sub: 'same input, same list', called: true },
  ],
  [{ lane: 'ui', label: 'Today updates', sub: 'new check-in summary and suggestions' }],
];

export function WithinArchitecture() {
  return (
    <div className={s.diagram}>
      <div className={s.grid}>
        {(['ui', 'rules', 'data'] as Lane[]).map((lane) => (
          <div key={lane} className={`${s.lane} ${s[lane]}`} aria-hidden="true">
            <span className={d.kicker}>{LANE_NAME[lane]}</span>
          </div>
        ))}

        <ol className={s.steps} aria-label="Steps after saving a check-in">
          {STEPS.map((nodes, i) => (
            <li key={i} className={s.step}>
              <span className={s.num} aria-hidden="true">
                {i + 1}
              </span>
              {nodes.map((n) => (
                <div
                  key={n.label}
                  className={[
                    d.node,
                    s.node,
                    s[`at_${n.lane}`],
                    n.accent ? d.nodeAccent : '',
                    n.called ? s.called : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <span className={s.laneTag}>{LANE_NAME[n.lane]}</span>
                  <span className={d.nodeLabel}>{n.label}</span>
                  <span className={d.nodeSub}>{n.sub}</span>
                  {n.badge && <span className={s.badge}>{n.badge}</span>}
                </div>
              ))}
            </li>
          ))}
        </ol>
      </div>

      <div className={s.notes}>
        <p>
          <span className={d.kicker}>No second copy</span>
          Hooks read straight from IndexedDB. There’s no global store, so nothing can fall out of
          step with what’s saved.
        </p>
        <p>
          <span className={d.kicker}>Why it fits today</span>
          One person, one device, no server. If sync is added later, this is the part that would
          need server-state caching.
        </p>
      </div>
    </div>
  );
}
