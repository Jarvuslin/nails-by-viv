import styles from './About.module.css';

const STATS = [
  { val: '4', suffix: '+', label: 'Years Experience' },
  { val: '1.2', suffix: 'k', label: 'Sets Created' },
  { val: '98', suffix: '%', label: 'Client Return Rate' },
];

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.photo} aria-label="Artist photo placeholder">
        <div className={styles.photoPlaceholder}>
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="8" y="6" width="24" height="28" rx="12" stroke="#b8b0a4" strokeWidth="1.5" fill="none" />
            <circle cx="20" cy="14" r="4" stroke="#b8b0a4" strokeWidth="1.5" fill="none" />
          </svg>
          <div className={styles.photoLabel}>
            artist photo
            <br />
            drop here
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.eyebrow}>About the Artist</div>
        <h2 className={styles.heading}>
          Art on a
          <br />
          <em>tiny canvas</em>
        </h2>
        <p className={styles.body}>
          I'm Viv — a nail artist based in Brooklyn with a passion for turning nails into
          wearable art. From delicate minimalism to bold abstracts, every set is
          hand-designed and tailored to you. No two sets are ever the same.
        </p>
        <div className={styles.stats}>
          {STATS.map((s) => (
            <div key={s.label}>
              <div className={styles.statVal}>
                {s.val}
                <span>{s.suffix}</span>
              </div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
