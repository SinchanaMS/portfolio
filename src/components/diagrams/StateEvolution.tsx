import d from './diagrams.module.css';
import s from './StateEvolution.module.css';

type Kind = 'server' | 'client';

function Chip({ kind, children }: { kind: Kind; children: string }) {
  return (
    <li className={`${s.chip} ${kind === 'server' ? s.server : s.client}`}>
      <span className={s.srOnly}>{kind === 'server' ? 'Server state: ' : 'Client state: '}</span>
      {children}
    </li>
  );
}

/** Fig: one store holding everything → server and client state separated. */
export function StateEvolution() {
  return (
    <div className={s.compare}>
      <section className={s.panel} aria-labelledby="state-before">
        <span id="state-before" className={d.kicker}>Initially</span>
        <div className={s.store}>
          <span className={s.storeName}>Zustand</span>
          <ul className={s.chips}>
            <Chip kind="server">fetched data</Chip>
            <Chip kind="client">UI state</Chip>
            <Chip kind="server">fetched data (copy)</Chip>
            <Chip kind="server">request status</Chip>
            <Chip kind="client">client-only state</Chip>
          </ul>
        </div>
        <ul className={s.issues} aria-label="Problems as the app grew">
          <li>Duplicate API calls</li>
          <li>Duplicated server data</li>
          <li>No caching</li>
          <li>Growing sync logic</li>
        </ul>
      </section>

      <div className={s.transition} aria-hidden="true">
        <span className={s.transitionLine} />
        <span className={s.transitionLabel}>
          incremental migration
          <br />
          validated manually
        </span>
      </div>

      <section className={s.panel} aria-labelledby="state-after">
        <span id="state-after" className={d.kicker}>After migration</span>
        <div className={`${s.store} ${s.storeServer}`}>
          <span className={s.storeName}>React Query</span>
          <ul className={s.chips}>
            <Chip kind="server">fetched data</Chip>
            <Chip kind="server">request status</Chip>
          </ul>
          <span className={s.storeRole}>server state · cached, shared across components</span>
        </div>
        <div className={s.store}>
          <span className={s.storeName}>Zustand</span>
          <ul className={s.chips}>
            <Chip kind="client">UI state</Chip>
            <Chip kind="client">client-only state</Chip>
          </ul>
          <span className={s.storeRole}>client state</span>
        </div>
      </section>

      <ul className={s.key} aria-hidden="true">
        <li><i className={s.server} />server state</li>
        <li><i className={s.client} />client state</li>
      </ul>
    </div>
  );
}
