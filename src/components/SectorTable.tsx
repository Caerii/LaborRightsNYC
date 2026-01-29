import { useMemo, useState } from 'react';
import type { SectorRow } from '../data/model';
import { PROFILE_LABELS } from '../data/model';
import { formatMoney, formatHours, formatNumber } from '../utils/format';
import styles from './SectorTable.module.css';

type SortKey = 'sector' | 'annualHiresEst' | 'stolenHoursHigh' | 'valueHighMinWage' | 'valueHighSectorWage';
type ValueMode = 'minwage' | 'sector';

interface SectorTableProps {
  sectors: SectorRow[];
  valueMode: ValueMode;
}

export function SectorTable({ sectors, valueMode }: SectorTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('stolenHoursHigh');
  const sortKeyToProp: Record<SortKey, keyof SectorRow> = {
    sector: 'sector',
    annualHiresEst: 'annualHiresEst',
    stolenHoursHigh: 'stolenHoursHigh',
    valueHighMinWage: 'valueHighMinWage',
    valueHighSectorWage: 'valueHighSectorWage',
  };
  const [asc, setAsc] = useState(false);

  const sorted = useMemo(() => {
    const list = [...sectors];
    const key = sortKeyToProp[sortKey];
    list.sort((a, b) => {
      const va = a[key];
      const vb = b[key];
      if (typeof va === 'string') return asc ? (va as string).localeCompare(vb as string) : (vb as string).localeCompare(va as string);
      const v = (va as number) - (vb as number);
      return asc ? v : -v;
    });
    return list;
  }, [sectors, sortKey, asc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setAsc((a) => !a);
    else {
      setSortKey(key);
      setAsc(false);
    }
  };

  const valueHighKey = valueMode === 'minwage' ? 'valueHighMinWage' : 'valueHighSectorWage';
  const valueLowKey = valueMode === 'minwage' ? 'valueLowMinWage' : 'valueLowSectorWage';

  return (
    <section id="sectors" className={styles.section}>
      <h2 className={styles.title}>By sector</h2>
      <div className={styles.wrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>
                <button type="button" className={styles.thBtn} onClick={() => handleSort('sector')}>
                  Sector {sortKey === 'sector' && (asc ? '↑' : '↓')}
                </button>
              </th>
              <th>
                <button type="button" className={styles.thBtn} onClick={() => handleSort('annualHiresEst')}>
                  Est. hires {sortKey === 'annualHiresEst' && (asc ? '↑' : '↓')}
                </button>
              </th>
              <th>Profile</th>
              <th>
                <button type="button" className={styles.thBtn} onClick={() => handleSort('stolenHoursHigh')}>
                  Hours/hire (L–H) {sortKey === 'stolenHoursHigh' && (asc ? '↑' : '↓')}
                </button>
              </th>
              <th>Hours/year (L–H)</th>
              <th>
                <button type="button" className={styles.thBtn} onClick={() => handleSort(valueHighKey as SortKey)}>
                  Value (L–H) {sortKey === valueHighKey && (asc ? '↑' : '↓')}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => (
              <tr key={row.sector}>
                <td className={styles.cellSector}>{row.sector}</td>
                <td>{formatNumber(Math.round(row.annualHiresEst))}</td>
                <td>
                  <span className={styles.profileBadge} data-profile={row.profile}>
                    {PROFILE_LABELS[row.profile]}
                  </span>
                </td>
                <td>
                  {row.candHoursPerHireLow.toFixed(1)} – {row.candHoursPerHireHigh.toFixed(1)}
                </td>
                <td>
                  {formatHours(row.stolenHoursLow)} – {formatHours(row.stolenHoursHigh)}
                </td>
                <td>
                  {formatMoney(row[valueLowKey])} – {formatMoney(row[valueHighKey])}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
