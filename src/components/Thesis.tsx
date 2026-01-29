import styles from './Thesis.module.css';

export function Thesis() {
  return (
    <section id="thesis" className={styles.section} aria-label="Main argument">
      <p className={styles.thesis}>
        Employers in New York City extract millions of hours of unpaid labor from job seekers through long interview processes, including take-home work that is almost never compensated. We propose a 5-hour cap on unpaid interview time, with mandatory compensation at minimum wage beyond that.
      </p>
    </section>
  );
}
