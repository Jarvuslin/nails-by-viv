import styles from './Hero.module.css';

const TAGS = ['Gel & Acrylic', 'Press-on Sets', 'Nail Art', 'Custom Designs'];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <div className={`${styles.eyebrow} fade-up`}>
          <span className={styles.eyebrowDot} />
          Nail Artist · Brooklyn, NY
        </div>

        <h1 className={`${styles.name} fade-up delay-1`}>
          <em>Viv</em>
          <br />
          Nails
        </h1>

        <div className={`${styles.line} fade-up delay-2`} />

        <p className={`${styles.tagline} fade-up delay-2`}>
          Handcrafted nail art that blurs the line between beauty and fine art.
          Custom sets designed for the bold, the soft, and everyone in between.
        </p>

        <div className={`${styles.ctaRow} fade-up delay-3`}>
          <a href="#contact" className={`${styles.btn} ${styles.btnFill}`}>
            Book a Slot →
          </a>
          <a href="#portfolio" className={`${styles.btn} ${styles.btnOutline}`}>
            View Work
          </a>
        </div>

        <div className={`${styles.tags} fade-up delay-3`}>
          {TAGS.map((t) => (
            <span key={t} className={styles.tag}>
              <span className={styles.tagDot} />
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className={`${styles.visual} fade-up delay-2`}>
        <div className={styles.placeholder}>
          <div className={`${styles.ring} ${styles.ring1}`} />
          <div className={`${styles.ring} ${styles.ring2}`} />
          <div className={`${styles.crosshair} ${styles.crosshairH}`} />
          <div className={`${styles.crosshair} ${styles.crosshairV}`} />
          <div className={`${styles.tick} ${styles.tickTl}`} />
          <div className={`${styles.tick} ${styles.tickTr}`} />
          <div className={`${styles.tick} ${styles.tickBl}`} />
          <div className={`${styles.tick} ${styles.tickBr}`} />
          <div className={styles.center} />
          <span className={styles.placeholderLabel}>your photo here</span>
        </div>
      </div>
    </section>
  );
}
