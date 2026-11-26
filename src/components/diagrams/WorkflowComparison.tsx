import d from './diagrams.module.css';
import s from './WorkflowComparison.module.css';

/** Fig: before vs. after, conceptually: a process split across separate tools vs. one platform. */
export function WorkflowComparison() {
  return (
    <div className={s.compare}>
      <div className={s.row}>
        <div className={s.rowLabel}>
          <span className={d.kicker}>Before</span>
          <span className={s.rowTitle}>Fragmented across tools</span>
        </div>

        <div className={s.track}>
          <div className={`${d.node} ${d.nodeMuted} ${s.tool}`}>
            <span className={d.nodeLabel}>Configure</span>
          </div>
          <div className={s.handoff}>
            <span className={s.handoffLabel}>manual</span>
          </div>
          <div className={`${d.node} ${d.nodeMuted} ${s.tool}`}>
            <span className={d.nodeLabel}>Test</span>
          </div>
          <div className={s.handoff}>
            <span className={s.handoffLabel}>manual</span>
          </div>
          <div className={`${d.node} ${d.nodeMuted} ${s.tool}`}>
            <span className={d.nodeLabel}>Release</span>
          </div>
        </div>
      </div>

      <div className={s.row}>
        <div className={s.rowLabel}>
          <span className={d.kicker}>After</span>
          <span className={s.rowTitle}>One platform, end to end</span>
        </div>

        <div className={s.track}>
          <div className={`${s.zone} ${s.zoneAccent}`}>
            <span className={s.zoneLabel}>The platform</span>
            <ol className={`${d.flow} ${d.flowRow}`}>
              <li>
                <div className={`${d.node} ${d.nodeAccent}`}>
                  <span className={d.nodeLabel}>Configure</span>
                  <span className={d.nodeSub}>structured editor</span>
                </div>
              </li>
              <li>
                <div className={`${d.node} ${d.nodeAccent}`}>
                  <span className={d.nodeLabel}>Test</span>
                  <span className={d.nodeSub}>chat + live voice</span>
                </div>
              </li>
              <li>
                <div className={`${d.node} ${d.nodeAccent}`}>
                  <span className={d.nodeLabel}>Version</span>
                  <span className={d.nodeSub}>save · review</span>
                </div>
              </li>
              <li>
                <div className={`${d.node} ${d.nodeAccent}`}>
                  <span className={d.nodeLabel}>Promote</span>
                  <span className={d.nodeSub}>go live</span>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
