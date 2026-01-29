import { useState } from 'react';
import styles from './Header.module.css';

const SECTIONS = [
  { id: 'thesis', label: 'Argument' },
  { id: 'message', label: 'The message' },
  { id: 'numbers', label: 'The numbers' },
  { id: 'sectors', label: 'By sector' },
  { id: 'policy', label: '5-hour cap' },
  { id: 'methodology', label: 'Methodology' },
  { id: 'sources', label: 'Sources' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={styles.header}>
      <a href="#" className={styles.logo} onClick={() => setOpen(false)}>
        Labor Rights NYC
      </a>
      <button type="button" className={styles.menuBtn} onClick={() => setOpen(!open)} aria-label="Menu">
        {open ? '✕' : '☰'}
      </button>
      <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
        {SECTIONS.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className={styles.navLink} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
