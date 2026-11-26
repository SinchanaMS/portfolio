import d from './diagrams.module.css';
import s from './VersioningLifecycle.module.css';

/**
 * Fig: the normal lifecycle, with the two safeguards attached to it rather
 * than drawn as extra stages.
 */
export function VersioningLifecycle() {
  return (
    <ol className={s.track}>
      <li className={s.stop}>
        <div className={s.above}>
          <div className={s.decision} role="group" aria-label="Safeguard: unsaved changes">
            <span className={d.kicker}>Safeguard</span>
            <p className={s.attachTitle}>Unsaved changes</p>
            <p className={s.attachText}>Unsaved work isn’t silently lost.</p>
          </div>
        </div>
        <div className={s.station}>
          <span className={s.dot} aria-hidden="true" />
          <span className={s.label}>Edit</span>
        </div>
      </li>

      <li className={s.stop}>
        <div className={s.station}>
          <span className={s.dot} aria-hidden="true" />
          <span className={s.label}>Save version</span>
        </div>
        <div className={s.below}>
          <div className={s.safeguard} role="group" aria-label="Safeguard: conflicting saves">
            <span className={d.kicker}>Safeguard</span>
            <p className={s.attachTitle}>Conflicting saves</p>
            <p className={s.attachText}>Handled rather than slipping through.</p>
          </div>
        </div>
      </li>

      <li className={s.stop}>
        <div className={s.station}>
          <span className={s.dot} aria-hidden="true" />
          <span className={s.label}>Review changes</span>
        </div>
        <p className={s.note}>compare versions</p>
      </li>

      <li className={`${s.stop} ${s.final}`}>
        <div className={s.station}>
          <span className={s.dot} aria-hidden="true" />
          <span className={s.label}>Promote</span>
        </div>
        <p className={s.note}>becomes the active version</p>
      </li>
    </ol>
  );
}
