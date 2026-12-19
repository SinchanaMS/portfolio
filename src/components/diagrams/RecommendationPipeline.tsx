import d from './diagrams.module.css';
import s from './RecommendationPipeline.module.css';

/**
 * Fig. 4 — From what someone reports to what appears on Today.
 * The five suggestions, their order, scores and matched inputs are the output of
 * generateRecommendations() from the Within repository (catalog at a1a070f) for:
 *   phase: luteal, symptoms: [irritability 3, mood-changes 3], energy: 3, flow: not logged.
 * 15 entries were eligible; "Spend time in nature" (mental, score 10) was left out
 * by the two-per-category limit.
 * Re-run the engine and update this figure if the catalog changes.
 */

type Kind = 'symptom' | 'energy' | 'flow' | 'phase';

const CONTEXT: { kind: Kind; label: string; value: string; note: string; missing?: boolean }[] = [
  { kind: 'symptom', label: 'Irritability', value: '3/5', note: 'reported' },
  { kind: 'symptom', label: 'Mood changes', value: '3/5', note: 'reported' },
  { kind: 'energy', label: 'Energy', value: '3/5', note: 'reported' },
  { kind: 'flow', label: 'Flow', value: '—', note: 'not logged', missing: true },
  { kind: 'phase', label: 'Phase', value: 'Luteal', note: 'estimated' },
];

const WEIGHTS: { kind: Kind; label: string; value: number }[] = [
  { kind: 'symptom', label: 'Reported symptom', value: 10 },
  { kind: 'energy', label: 'Energy or flow', value: 6 },
  { kind: 'phase', label: 'Cycle phase', value: 3 },
];

const SHOWN: { title: string; kind: Kind; matched: string; score: number }[] = [
  { title: 'Get outside', kind: 'symptom', matched: 'mood changes', score: 10 },
  { title: 'Try journaling', kind: 'symptom', matched: 'mood changes', score: 10 },
  { title: 'Short meditation', kind: 'symptom', matched: 'irritability', score: 10 },
  { title: 'Modify your workout', kind: 'energy', matched: 'energy 3', score: 6 },
  { title: 'Plan for lower energy', kind: 'phase', matched: 'luteal', score: 3 },
];

export function RecommendationPipeline() {
  return (
    <ol className={`${d.flow} ${s.stages}`}>
      {/* ---------- 1. Context ---------- */}
      <li>
        <section className={s.stage} aria-labelledby="rp-1">
          <h4 id="rp-1" className={s.stageTitle}>
            <span className={s.stepNum}>1</span>
            Today’s context
          </h4>
          <ul className={s.context}>
            {CONTEXT.map((c) => (
              <li key={c.label} className={`${s.input} ${s[c.kind]} ${c.missing ? s.missing : ''}`}>
                <span className={s.inputLabel}>{c.label}</span>
                <span className={s.inputValue}>{c.value}</span>
                <span className={s.inputNote}>{c.note}</span>
              </li>
            ))}
          </ul>
        </section>
      </li>

      {/* ---------- 2. Weights ---------- */}
      <li>
        <section className={s.stage} aria-labelledby="rp-2">
          <h4 id="rp-2" className={s.stageTitle}>
            <span className={s.stepNum}>2</span>
            How suggestions are prioritised
          </h4>
          <ul className={s.weights}>
            {WEIGHTS.map((w) => (
              <li key={w.label}>
                <span className={s.weightLabel}>{w.label}</span>
                <span className={s.bar} aria-hidden="true">
                  <span className={s[w.kind]} style={{ width: `${w.value * 10}%` }} />
                </span>
                <span className={s.weightValue}>{w.value}</span>
              </li>
            ))}
          </ul>
          <p className={s.note}>
            Only inputs that match add to a suggestion’s score. Missing information, like the
            unlogged flow, never counts as a match. The phase still counts, just less.
          </p>
        </section>
      </li>

      {/* ---------- 3. Result ---------- */}
      <li>
        <section className={s.stage} aria-labelledby="rp-3">
          <h4 id="rp-3" className={s.stageTitle}>
            <span className={s.stepNum}>3</span>
            What appears on Today
          </h4>
          <ol className={s.shown}>
            {SHOWN.map((r, i) => (
              <li key={r.title} className={s.row}>
                <span className={s.rank} aria-hidden="true">
                  {i + 1}
                </span>
                <span className={s.title}>{r.title}</span>
                <span className={`${s.chip} ${s[r.kind]}`}>
                  <span className={s.srOnly}>matched </span>
                  {r.matched}
                </span>
                <span className={s.score}>
                  <span className={s.srOnly}>score </span>
                  {r.score}
                </span>
              </li>
            ))}
          </ol>
          <p className={s.omitted}>
            <span className={s.omittedTitle}>Spend time in nature</span>
            <span className={`${s.chip} ${s.symptom}`}>
              <span className={s.srOnly}>matched </span>mood changes
            </span>
            <span className={s.score}>
              <span className={s.srOnly}>score </span>10
            </span>
            <span className={s.omittedReason}>
              Left out: two mental suggestions were already shown.
            </span>
          </p>
          <p className={s.why}>
            <span className={s.whyLabel}>Why this? · Short meditation</span>
            “You reported irritability, and meditation may help.”
          </p>
        </section>
      </li>
    </ol>
  );
}
