import { TOTALS, NYC_MIN_WAGE_2026 } from '../data/model';
import { formatMoney, formatHours, formatNumber } from '../utils/format';
import { Citation } from './Citation';
import styles from './KPICards.module.css';

type ValueMode = 'minwage' | 'sector';

interface KPICardsProps {
  valueMode: ValueMode;
}

export function KPICards({ valueMode }: KPICardsProps) {
  const valueLow = valueMode === 'minwage' ? TOTALS.valueLowMinWage : TOTALS.valueLowSectorWage;
  const valueHigh = valueMode === 'minwage' ? TOTALS.valueHighMinWage : TOTALS.valueHighSectorWage;
  return (
    <section id="numbers" className={styles.section}>
      <h2 className={styles.title}>
        NYC-wide totals (annual) <Citation num={1} /><Citation num={2} />
      </h2>
      <div className={styles.grid}>
        <div className={styles.card}>
          <span className={styles.label}>Estimated hires per year</span>
          <span className={styles.value}>{formatNumber(TOTALS.annualHires)}</span>
        </div>
        <div className={styles.card}>
          <span className={styles.label}>Candidate hours extracted (low–high)</span>
          <span className={styles.value}>
            {formatHours(TOTALS.stolenHoursLow)} – {formatHours(TOTALS.stolenHoursHigh)}
          </span>
        </div>
        <div className={styles.card}>
          <span className={styles.label}>
            Value of unpaid labor {valueMode === 'minwage' ? `@ $${NYC_MIN_WAGE_2026}/hr min wage` : '@ sector avg wages'}{' '}
            <Citation num={7} />
          </span>
          <span className={styles.valueHighlight}>
            {formatMoney(valueLow)} – {formatMoney(valueHigh)}
          </span>
        </div>
      </div>
    </section>
  );
}
