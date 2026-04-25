import styles from './Nav.module.css';

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>Viv</div>
      <div className={styles.links}>
        <a href="#portfolio" className={styles.link}>Work</a>
        <a href="#about" className={styles.link}>About</a>
        <a href="#contact" className={styles.link}>Contact</a>
      </div>
      <a href="#contact" className={styles.cta}>Book Now</a>
    </nav>
  );
}
