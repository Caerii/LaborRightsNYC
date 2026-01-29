import { Citation } from './Citation';
import styles from './Message.module.css';

export function Message() {
  return (
    <section id="message" className={styles.section}>
      <h2 className={styles.title}>The message</h2>
      <div className={styles.card}>
        <p className={styles.lead}>
          Using NYC’s 2023 employment-by-sector totals and wages<Citation num={1} />, and BLS national 2024 hires-rate benchmarks applied to NYC sectors<Citation num={2} />, we estimate ~1.83 million hires per year in NYC.
        </p>
        <p>
          If hiring processes were kept lean, NYC jobseekers would still collectively spend about <strong>~14 million hours per year</strong> in interview-related labor (interviews + basic prep)<Citation num={3} /><Citation num={4} />, worth <strong>~$238M/year</strong> even at NYC minimum wage ($17/hr)<Citation num={7} />. Under a high-intensity scenario (common in white-collar/technical hiring with multiple rounds plus assessments and take-homes)<Citation num={5} /><Citation num={6} />, the extracted time rises to <strong>~103 million hours per year</strong>, worth <strong>~$1.75B/year at minimum wage</strong>, or <strong>~$6.8B/year</strong> valued at sector average wages.
        </p>
        <p>
          That’s unpaid labor at city scale—and it falls hardest on people who can’t afford weeks of uncompensated work. We’re interested in labor reform that puts more balanced power back into people and allows a more affordable work culture. Our proposed policy: <strong>no more than 5 cumulative hours</strong> of interview or process time (including discussions and take-home projects) unless compensated at minimum wage, and <strong>compensation process hours must be legally shown alongside new job postings</strong> so candidates know what they’re signing up for.
        </p>
      </div>
    </section>
  );
}
