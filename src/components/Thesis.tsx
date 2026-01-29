import styles from './Thesis.module.css';

export function Thesis() {
  return (
    <section id="thesis" className={styles.section} aria-label="Main argument">
      <p className={styles.thesis}>
        We are part of a labor reform movement that aims to put more balanced power back into people’s hands and support a more affordable work culture. Employers in New York City extract millions of hours of unpaid labor from job seekers through long interview processes, including take-home work that is almost never compensated. We propose a 5-hour cap on unpaid interview time, with mandatory compensation at minimum wage beyond that, and that compensation process hours be legally shown alongside new job postings.
      </p>
    </section>
  );
}
