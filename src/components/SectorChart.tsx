import type { SectorRow } from '../data/model';
import { formatHours } from '../utils/format';
import styles from './SectorChart.module.css';

interface SectorChartProps {
  sectors: SectorRow[];
  useHigh: boolean;
}

const MAX_BAR = 35; /* percent of max for scale */

export function SectorChart({ sectors, useHigh }: SectorChartProps) {
  const key = useHigh ? 'stolenHoursHigh' : 'stolenHoursLow';
  const max = Math.max(...sectors.map((s) => s[key]));

  return (
    <div className={styles.wrap}>
      <h3 className={styles.chartTitle}>Stolen hours per year by sector</h3>
      <p className={styles.chartNote}>{useHigh ? 'High estimate' : 'Low estimate'}</p>
      <div className={styles.bars}>
        {sectors.map((row) => {
          const val = row[key];
          const pct = max > 0 ? (val / max) * MAX_BAR : 0;
          return (
            <div key={row.sector} className={styles.row}>
              <span className={styles.label} title={row.sector}>
                {row.sector}
              </span>
              <div className={styles.barWrap}>
                <div
                  className={styles.bar}
                  style={{ width: `${pct}%` }}
                  title={formatHours(val, false)}
                />
                <span className={styles.barValue}>{formatHours(val)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
