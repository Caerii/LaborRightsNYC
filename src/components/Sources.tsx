import { SOURCES } from '../data/sources';
import styles from './Sources.module.css';

export function Sources() {
  return (
    <section id="sources" className={styles.section}>
      <h2 className={styles.title}>Sources</h2>
      <p className={styles.intro}>
        All links verified Jan 2026. Citations in the text use [1]–[8] and refer to this list.
      </p>
      <ol className={styles.list}>
        {SOURCES.map((s) => (
          <li key={s.id} id={`source-${s.num}`} className={styles.item}>
            <span className={styles.num}>[{s.num}]</span>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
              {s.name}
            </a>
            <span className={styles.meta}> — {s.note} Verified {s.verified}.</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
