import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>Viv Nails</div>
      <div>© 2026</div>
      <div>Brooklyn, NY</div>
    </footer>
  );
}
