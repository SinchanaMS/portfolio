import d from './diagrams.module.css';
import s from './RealtimeDataFlow.module.css';

/** Fig: a browser voice session feeds two views with different purposes. */
export function RealtimeDataFlow() {
  return (
    <div className={s.diagram}>
      <ol className={s.pipeline}>
        <li className={s.step}>
          <div className={d.node}>
            <span className={d.kicker}>Editor</span>
            <span className={d.nodeLabel}>Agent configuration</span>
          </div>
        </li>
        <li className={s.step}>
          <div className={`${d.node} ${d.nodeAccent} ${s.connection}`}>
            <span className={d.kicker}>WebRTC</span>
            <span className={d.nodeLabel}>Browser voice session</span>
          </div>
        </li>
        <li className={s.step}>
          <div className={d.node}>
            <span className={d.kicker}>Browser</span>
            <span className={d.nodeLabel}>Live interaction</span>
            <span className={d.nodeSub}>speak · hear the agent</span>
          </div>
        </li>
      </ol>

      <svg
        className={s.fork}
        viewBox="0 0 100 32"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M85 0 V14 H25 V32 M75 14 V32" />
      </svg>

      <div className={s.outputs}>
        <section className={s.transcript} aria-labelledby="rt-transcript">
          <span className={`${d.kicker} ${s.outKicker}`}>For reading</span>
          <p id="rt-transcript" className={s.outTitle}>
            Conversation transcript
          </p>
          <div className={s.turns} aria-hidden="true">
            <span style={{ ['--w' as string]: '70%' }} />
            <span className={s.turnAgent} style={{ ['--w' as string]: '84%' }} />
            <span style={{ ['--w' as string]: '52%' }} />
          </div>
        </section>

        <section className={s.events} aria-labelledby="rt-events">
          <span className={`${d.kicker} ${s.outKicker}`}>For investigating</span>
          <p id="rt-events" className={s.outTitle}>
            Event activity
          </p>
          <div className={s.logRows} aria-hidden="true">
            <span style={{ ['--w' as string]: '72%' }} />
            <span style={{ ['--w' as string]: '48%' }} />
            <span style={{ ['--w' as string]: '86%' }} />
            <span style={{ ['--w' as string]: '60%' }} />
          </div>
        </section>
      </div>
    </div>
  );
}
