import { ReactNode } from 'react';
import d from './diagrams.module.css';
import s from './CycleConfidence.module.css';

/**
 * Fig. 2 — Two questions, answered separately.
 * Mirrors getEffectiveCycleLength (availability) and evaluateCycleConfidence (label).
 * The highlighted path is the worked example: gaps of 24, 32 and 28 days.
 */

function Question({ children, onPath }: { children: ReactNode; onPath?: boolean }) {
  return <div className={`${s.question} ${onPath ? s.onPath : ''}`}>{children}</div>;
}

function Outcome({
  kind,
  children,
  onPath,
}: {
  kind: 'use' | 'stop' | 'label' | 'strong';
  children: ReactNode;
  onPath?: boolean;
}) {
  return <div className={`${s.outcome} ${s[kind]} ${onPath ? s.onPath : ''}`}>{children}</div>;
}

function Branch({
  answer,
  children,
  onPath,
  through,
}: {
  answer: string;
  children: ReactNode;
  onPath?: boolean;
  /** The highlighted path passes this branch on its way to a later sibling */
  through?: boolean;
}) {
  const cls = [onPath ? s.branchOnPath : '', through ? s.through : ''].filter(Boolean).join(' ');
  return (
    <li className={cls || undefined}>
      <span className={s.answer}>{answer}</span>
      {children}
    </li>
  );
}

export function CycleConfidence() {
  return (
    <div className={s.diagram}>
      <div className={s.panels}>
        {/* ---------- A: availability ---------- */}
        <section className={s.panel} aria-labelledby="cc-a">
          <h4 id="cc-a" className={s.panelTitle}>
            <span className={s.letter}>A</span>
            Can we estimate at all?
          </h4>

          <Question onPath>Did they enter a cycle length?</Question>
          <ul className={s.tree}>
            <Branch answer="Yes" through>
              <Question>Is it between 14 and 60 days?</Question>
              <ul className={s.tree}>
                <Branch answer="Yes">
                  <Outcome kind="use">Use the provided length</Outcome>
                </Branch>
                <Branch answer="No">
                  <Outcome kind="stop">
                    Predictions off
                    <small>The value is still saved. No switch to a calculated length.</small>
                  </Outcome>
                </Branch>
              </ul>
            </Branch>
            <Branch answer="No" onPath>
              <Question onPath>
                At least 2 completed gaps between logged periods, averaging 14–60 days?
              </Question>
              <ul className={s.tree}>
                <Branch answer="Yes" onPath>
                  <Outcome kind="use" onPath>
                    Calculate the length
                  </Outcome>
                </Branch>
                <Branch answer="No">
                  <Outcome kind="stop">
                    No estimate
                    <small>No 28-day fallback. Today shows no phase.</small>
                  </Outcome>
                </Branch>
              </ul>
            </Branch>
          </ul>
        </section>

        <div className={s.handoff} aria-hidden="true">
          <span>if an estimate is available</span>
        </div>

        {/* ---------- B: confidence label ---------- */}
        <section className={s.panel} aria-labelledby="cc-b">
          <h4 id="cc-b" className={s.panelTitle}>
            <span className={s.letter}>B</span>
            How confident should it sound?
          </h4>

          <Question onPath>Where did the length come from?</Question>
          <ul className={s.tree}>
            <Branch answer="Provided" through>
              <Question>Any completed gaps logged?</Question>
              <ul className={s.tree}>
                <Branch answer="None">
                  <Outcome kind="label">Rough estimate</Outcome>
                </Branch>
                <Branch answer="1 or more">
                  <Outcome kind="label">Estimated</Outcome>
                </Branch>
              </ul>
              <p className={s.aside}>A provided length is never labelled Predicted.</p>
            </Branch>
            <Branch answer="Calculated" onPath>
              <Question onPath>
                3 or more gaps, varying by 3 days or less, and not marked irregular?
              </Question>
              <ul className={s.tree}>
                <Branch answer="Yes" through>
                  <Outcome kind="strong">Predicted</Outcome>
                </Branch>
                <Branch answer="No" onPath>
                  <Outcome kind="label" onPath>
                    Estimated
                    <small>with a plain-language reason</small>
                  </Outcome>
                </Branch>
              </ul>
            </Branch>
          </ul>
        </section>
      </div>

      {/* ---------- Worked example ---------- */}
      <div className={s.example}>
        <span className={d.kicker}>Highlighted path · an example</span>
        <ol className={s.exampleSteps}>
          <li>
            <span className={s.exLabel}>Logged</span>
            4 periods, with gaps of <strong>24, 32 and 28 days</strong>
          </li>
          <li>
            <span className={s.exLabel}>A</span>
            Calculated average of 28 days, so an estimate <strong>is available</strong>
          </li>
          <li>
            <span className={s.exLabel}>B</span>
            3 gaps, but they vary by <strong>4 days</strong>, over the limit of 3
          </li>
          <li className={s.exResult}>
            <span className={s.resultChip}>Estimated</span>
            <span className={s.reason}>“Your cycle length varies more than usual.”</span>
          </li>
        </ol>
      </div>

      <p className={s.footnote}>
        The thresholds are product heuristics, not medical facts. Variation is the sample standard
        deviation of the gaps.
      </p>
    </div>
  );
}
