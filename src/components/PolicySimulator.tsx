import { PER_CANDIDATE_HOURS, PROFILE_LABELS, NYC_MIN_WAGE_2026 } from '../data/model';
import type { Profile } from '../data/model';
import { Citation } from './Citation';
import styles from './PolicySimulator.module.css';

const CAP_HOURS = 5;

export function PolicySimulator() {
  const profiles = (Object.entries(PER_CANDIDATE_HOURS) as [Profile, { low: number; high: number }][])
    .map(([profile, hours]) => ({
      profile,
      label: PROFILE_LABELS[profile],
      low: hours.low,
      high: hours.high,
      exceedsLow: hours.low > CAP_HOURS,
      exceedsHigh: hours.high > CAP_HOURS,
    }));

  return (
    <section id="policy" className={styles.section}>
      <h2 className={styles.title}>5-hour cap: who exceeds it?</h2>
      <p className={styles.intro}>
        Under our proposed policy, interview processes are limited to <strong>{CAP_HOURS} cumulative hours</strong> unless employers compensate candidates at minimum wage (${NYC_MIN_WAGE_2026}/hr in NYC<Citation num={7} />). These are estimated hours per <em>interviewed</em> candidate by hiring profile<Citation num={3} />.
      </p>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Profile</th>
              <th>Hours per candidate (low)</th>
              <th>Hours per candidate (high)</th>
              <th>Exceeds 5h (low)</th>
              <th>Exceeds 5h (high)</th>
            </tr>
          </thead>
          <tbody>
            {profiles.map(({ profile, label, low, high, exceedsLow, exceedsHigh }) => (
              <tr key={profile}>
                <td className={styles.cellLabel}>{label}</td>
                <td>{low.toFixed(2)}</td>
                <td>{high.toFixed(2)}</td>
                <td>
                  {exceedsLow ? (
                    <span className={styles.badgeYes}>Yes</span>
                  ) : (
                    <span className={styles.badgeNo}>No</span>
                  )}
                </td>
                <td>
                  {exceedsHigh ? (
                    <span className={styles.badgeYes}>Yes</span>
                  ) : (
                    <span className={styles.badgeNo}>No</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.takeaway}>
        Technical, public-sector, and some business roles frequently exceed 5 hours per candidate. The cap targets the most extractive processes while leaving lean processes unchanged.
      </p>
    </section>
  );
}
