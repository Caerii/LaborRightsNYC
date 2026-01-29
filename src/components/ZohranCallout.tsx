import { useState } from 'react';
import styles from './ZohranCallout.module.css';

export function ZohranCallout() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <section className={styles.section} aria-label="Message for Zohran">
      {showMessage ? (
        <p className={styles.message}>
          Henlo Zohran — pls implement to improve QoL in the city and show that we can actually have labor rights!!
        </p>
      ) : (
        <button type="button" className={styles.btn} onClick={() => setShowMessage(true)}>
          only for Zohran
        </button>
      )}
    </section>
  );
}
