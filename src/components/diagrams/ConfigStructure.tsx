import d from './diagrams.module.css';
import s from './ConfigStructure.module.css';

/* Indent levels for the abstract "nested configuration" lines (no real content). */
const NESTED_LINES = [0, 1, 2, 2, 3, 3, 2, 1, 2, 3, 3, 1, 2, 2];

/**
 * Fig: purely conceptual. A large nested configuration on the left is
 * organised into focused sections on the right. No schema, field names or
 * structure from the real product are shown.
 */
export function ConfigStructure() {
  return (
    <div className={s.compare}>
      <div className={s.side}>
        <span className={d.kicker}>Nested configuration</span>
        <div className={s.nested} aria-hidden="true">
          {NESTED_LINES.map((level, i) => (
            <span key={i} style={{ ['--level' as string]: level }} />
          ))}
        </div>
      </div>

      <span className={s.arrow} aria-hidden="true" />

      <div className={s.side}>
        <span className={d.kicker}>Structured editor</span>
        <ul className={s.sections} aria-label="Focused sections">
          {[3, 2, 3].map((fields, i) => (
            <li key={i} className={s.section}>
              <span className={s.sectionHead} />
              {Array.from({ length: fields }, (_, j) => (
                <span key={j} className={s.field} />
              ))}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
