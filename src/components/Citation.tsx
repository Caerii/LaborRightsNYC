import { getSourceByNum } from '../data/sources';
import styles from './Citation.module.css';

interface CitationProps {
  /** Source number [1]–[8] */
  num: number;
  /** Optional: show as superscript only (no link to Sources) */
  supOnly?: boolean;
}

export function Citation({ num, supOnly }: CitationProps) {
  const source = getSourceByNum(num);
  if (!source) return null;

  const label = `[${num}]`;

  if (supOnly) {
    return (
      <sup className={styles.sup} title={source.name}>
        {label}
      </sup>
    );
  }

  return (
    <sup className={styles.sup}>
      <a href="#sources" className={styles.link} title={source.name}>
        {label}
      </a>
    </sup>
  );
}
