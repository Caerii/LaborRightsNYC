import { useState } from 'react';
import { Header } from './components/Header';
import { Thesis } from './components/Thesis';
import { ZohranCallout } from './components/ZohranCallout';
import { Message } from './components/Message';
import { KPICards } from './components/KPICards';
import { SectorTable } from './components/SectorTable';
import { SectorChart } from './components/SectorChart';
import { PolicySimulator } from './components/PolicySimulator';
import { Methodology } from './components/Methodology';
import { Sources } from './components/Sources';
import { SECTORS } from './data/model';
import styles from './App.module.css';

type ValueMode = 'minwage' | 'sector';

function App() {
  const [valueMode, setValueMode] = useState<ValueMode>('minwage');
  const [chartHigh, setChartHigh] = useState(true);

  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <Thesis />
        <ZohranCallout />
        <Message />
        <KPICards valueMode={valueMode} />

        <div className={styles.toolbar}>
          <div className={styles.toggleGroup}>
            <span className={styles.toggleLabel}>Value shown:</span>
            <button
              type="button"
              className={valueMode === 'minwage' ? styles.toggleActive : styles.toggleBtn}
              onClick={() => setValueMode('minwage')}
            >
              @ $17/hr min wage
            </button>
            <button
              type="button"
              className={valueMode === 'sector' ? styles.toggleActive : styles.toggleBtn}
              onClick={() => setValueMode('sector')}
            >
              @ sector avg wage
            </button>
          </div>
          <div className={styles.toggleGroup}>
            <span className={styles.toggleLabel}>Chart:</span>
            <button
              type="button"
              className={chartHigh ? styles.toggleActive : styles.toggleBtn}
              onClick={() => setChartHigh(true)}
            >
              High estimate
            </button>
            <button
              type="button"
              className={!chartHigh ? styles.toggleActive : styles.toggleBtn}
              onClick={() => setChartHigh(false)}
            >
              Low estimate
            </button>
          </div>
        </div>

        <SectorChart sectors={SECTORS} useHigh={chartHigh} />
        <SectorTable sectors={SECTORS} valueMode={valueMode} />
        <PolicySimulator />
        <Methodology />
        <Sources />
      </main>
      <footer className={styles.footer}>
        <p>Labor Rights NYC — Evidence and data for reforming interview labor extraction.</p>
        <p className={styles.footerAttribution}>
          Compiled by Alif Jakir, Eloise Yalovitser, Sylas Horowitz during a discussion about labor rights.{' '}
          <a href="https://github.com/Caerii/LaborRightsNYC" target="_blank" rel="noopener noreferrer">Source on GitHub</a> · MIT Licensed
        </p>
      </footer>
    </div>
  );
}

export default App;
