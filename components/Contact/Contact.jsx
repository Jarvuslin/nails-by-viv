import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section className={styles.section} id="contact">
      <div className={styles.label}>Let's Connect</div>
      <h2 className={styles.title}>
        Book your
        <br />
        <em>dream set</em>
      </h2>
      <p className={styles.sub}>
        DMs open for bookings, custom enquiries, and press. Slots fill up fast —
        secure yours before they're gone.
      </p>
      <div className={styles.links}>
        <a href="#" className={`${styles.btn} ${styles.btnPrimary}`}>
          Book a Slot
        </a>
        <a href="#" className={`${styles.btn} ${styles.btnGhost}`}>
          Instagram
        </a>
        <a href="#" className={`${styles.btn} ${styles.btnGhost}`}>
          TikTok
        </a>
      </div>
    </section>
  );
}
