import { Citation } from './Citation';
import styles from './Methodology.module.css';

export function Methodology() {
  return (
    <section id="methodology" className={styles.section}>
      <h2 className={styles.title}>Methodology</h2>
      <div className={styles.content}>
        <h3>What we mean by “stolen labor”</h3>
        <p>
          We estimate candidate time extracted by hiring processes: <strong>live interview time</strong> (screens, panels, loops), <strong>prep and scheduling/admin</strong>, <strong>timed assessments</strong> (e.g. coding tests)<Citation num={5} />, and <strong>take-home or work sample</strong> assignments when used<Citation num={6} />. None of this is required to be paid under current law.
        </p>

        <h3>How we estimate NYC hires</h3>
        <p>
          For each sector we use <strong>employment (2023)</strong> from the NYC Comptroller<Citation num={1} /> and <strong>annual average hires rates (2024)</strong> from BLS JOLTS Table 18<Citation num={2} /> (national by industry). Annual hires = employment × (hires rate % / 100) × 12. JOLTS rates are national; applying them to NYC sector employment is the best public baseline without NYC-only microdata.
        </p>

        <h3>How we estimate candidate-hours per hire</h3>
        <p>
          We use four process profiles:
        </p>
        <ul>
          <li>
            <strong>Business / white-collar</strong> (finance, professional services, wholesale): Ashby system-level anchors for “interview hours per hire” and “applications interviewed per hire”<Citation num={3} />, plus modeled prep, assessments, and take-homes within cited bounds<Citation num={4} /><Citation num={5} /><Citation num={6} />.
          </li>
          <li>
            <strong>Technical / product / engineering</strong> (Information sector): Same Ashby anchors (higher interview intensity)<Citation num={3} />, with higher prevalence of timed assessments and take-homes (Codility 0.5–2h<Citation num={5} />; take-homes often 2–8h, rarely compensated<Citation num={6} />).
          </li>
          <li>
            <strong>Frontline</strong> (retail, leisure/hospitality, other services): No system-level dataset; we use a “rule of three” style minimum candidates per hire (3–6)<Citation num={8} />, 0.5–2h live per candidate<Citation num={4} />, and modest prep/assessment.
          </li>
          <li>
            <strong>Trades and public sector</strong>: Bounded structure (more rounds and checks), with assessment prevalence and duration within published ranges.
          </li>
        </ul>

        <h3>What’s empirical vs modeled</h3>
        <p>
          <strong>Hard data:</strong> NYC sector employment and wages (Comptroller)<Citation num={1} />; JOLTS hires rates<Citation num={2} />; Ashby “interview hours per hire” and “applications interviewed per hire” for white-collar/technical roles<Citation num={3} />; Indeed interview length/rounds<Citation num={4} />; Codility assessment duration (0.5–2h)<Citation num={5} />; interviewing.io take-home compensation (58% think they deserve pay, 4% ever received it)<Citation num={6} />; NYC minimum wage $17/hr (2026)<Citation num={7} />.
        </p>
        <p>
          <strong>Modeled:</strong> Prep/admin multipliers; prevalence of tests and take-homes by sector outside tech; NYC-specific hires rates (we use national-by-industry). Mandated disclosure of interview time and unpaid work on job postings would allow real measurement and enforcement.
        </p>
      </div>
    </section>
  );
}
