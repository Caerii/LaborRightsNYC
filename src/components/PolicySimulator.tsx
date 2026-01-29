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
      <h2 className={styles.title}>The policy proposal</h2>

      <div className={styles.proposalBlock}>
        <p className={styles.proposalIntro}>
          We propose three elements. The exact numbers and implementation are <strong>subject to change</strong> as part of an ongoing discussion—but the current status quo is not acceptable. This framework could also be adopted by other cities.
        </p>
        <ol className={styles.proposalList}>
          <li>
            <strong>5-hour cap:</strong> No more than {CAP_HOURS} cumulative hours of interview or process time per candidate—including live interviews, prep, timed assessments, and take-home projects—unless the employer compensates the candidate.
          </li>
          <li>
            <strong>Compensation:</strong> Any time beyond {CAP_HOURS} hours must be paid at least at minimum wage (e.g. ${NYC_MIN_WAGE_2026}/hr in NYC<Citation num={7} />).
          </li>
          <li>
            <strong>Transparency:</strong> The compensation process hours should be legally shown alongside new job postings. After a grace period, employers would be required to disclose total estimated interview/process time and whether any of it is paid, so candidates know what they’re signing up for (similar to total compensation disclosure).
          </li>
        </ol>
        <p className={styles.ongoingNote}>
          This proposal is a working draft. We are still discussing what the cap, grace period, and enforcement should be. The goal is part of a broader labor reform: to stop unpaid labor extraction, put more balanced power back into people’s hands, and allow a more affordable work culture—in NYC and, where applicable, in other cities too.
        </p>
      </div>

      <h3 className={styles.subtitle}>5-hour cap: who exceeds it?</h3>
      <p className={styles.intro}>
        These are estimated hours per <em>interviewed</em> candidate by hiring profile<Citation num={3} />. Roles that often exceed 5 hours are where the cap would have the most impact.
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
