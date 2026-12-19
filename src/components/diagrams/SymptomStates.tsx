import d from './diagrams.module.css';
import s from './SymptomStates.module.css';

/**
 * Fig. 3 — Three versions of the same day.
 * Mirrors CheckInForm (two save paths), Today.tsx (what is shown) and
 * useRecommendations' buildContext (`checkIn?.symptoms ?? null`).
 */

interface DayState {
  key: string;
  mark: string;
  title: string;
  did: { text: string; on?: boolean }[];
  didNote: string;
  stored: string;
  conclude: string;
  today: string;
  later: string;
}

const STATES: DayState[] = [
  {
    key: 'unknown',
    mark: '?',
    title: 'Not reported',
    did: [{ text: 'Energy 2/5', on: true }, { text: 'Cramps' }, { text: 'Save', on: true }],
    didNote: 'Saved energy and skipped symptoms, or didn’t check in',
    stored: 'symptoms: undefined',
    conclude: 'Unknown. They may or may not have had symptoms.',
    today: '“Logged today” with no symptom line, or the check-in prompt. No symptom-based suggestions.',
    later: 'Leave the day out of symptom counts',
  },
  {
    key: 'none',
    mark: '0',
    title: 'Explicitly none',
    did: [{ text: 'Cramps' }, { text: 'No symptoms', on: true }],
    didNote: 'Chose “No symptoms”',
    stored: 'symptoms: []',
    conclude: 'They had no symptoms today.',
    today: '“No symptoms reported”. No symptom-based suggestions.',
    later: 'Count it as a day without symptoms',
  },
  {
    key: 'reported',
    mark: '3',
    title: 'Reported',
    did: [{ text: 'Cramps · 3/5', on: true }, { text: 'Save', on: true }],
    didNote: 'Picked cramps and a severity',
    stored: 'symptoms: [{ cramps, 3 }]',
    conclude: 'They had cramps, at severity 3 of 5.',
    today: '“Symptoms: Cramps”, plus suggestions for cramps such as heat therapy.',
    later: 'Count it as a day with cramps, and how severe',
  },
];

export function SymptomStates() {
  return (
    <div className={s.diagram}>
      <p className={s.takeaway}>
        Not reporting a symptom is not the same as reporting that it wasn’t there.
      </p>

      <ol className={s.cards}>
        {STATES.map((st) => (
          <li key={st.key} className={`${s.card} ${s[st.key]}`}>
            <header className={s.head}>
              <span className={s.mark} aria-hidden="true">
                {st.mark}
              </span>
              <h4 className={s.title}>{st.title}</h4>
            </header>

            <div className={s.did}>
              <span className={d.kicker}>What they did</span>
              <div className={s.sketch} aria-hidden="true">
                {st.did.map((b) => (
                  <span key={b.text} className={`${s.pill} ${b.on ? s.pillOn : ''}`}>
                    {b.text}
                  </span>
                ))}
              </div>
              <span className={s.didNote}>{st.didNote}</span>
            </div>

            <dl className={s.rows}>
              <div>
                <dt>Stored</dt>
                <dd>
                  <code className={s.code}>{st.stored}</code>
                </dd>
              </div>
              <div>
                <dt>What we can conclude</dt>
                <dd className={s.conclude}>{st.conclude}</dd>
              </div>
              <div>
                <dt>On Today</dt>
                <dd>{st.today}</dd>
              </div>
              <div>
                <dt>Future insights could</dt>
                <dd>{st.later}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>

      <p className={s.footer}>
        Energy and flow follow the same rule. A blank is unknown, never low, so a skipped energy rating
        can’t trigger a low-energy suggestion.
      </p>
    </div>
  );
}
