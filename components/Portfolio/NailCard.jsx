'use client';

import { useState } from 'react';
import styles from './NailCard.module.css';

export default function NailCard({ theme, layout }) {
  const [hovered, setHovered] = useState(false);
  const patternId = `stripe-${theme.label.replace(/\s/g, '')}`;

  return (
    <article
      className={`${styles.card} ${styles[layout]}`}
      data-nail-card
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ background: theme.bg }}
    >
      <div className={styles.inner}>
        <svg
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={styles.pattern}
        >
          <defs>
            <pattern
              id={patternId}
              x="0"
              y="0"
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="6" height="12" fill={theme.stripe} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} opacity="0.45" />
        </svg>
        <span className={styles.placeholderLabel}>{theme.label}</span>
      </div>

      <div className={`${styles.overlay} ${hovered ? styles.overlayVisible : ''}`}>
        <div className={styles.overlayTitle}>{theme.label}</div>
        <div className={styles.overlayTag}>{theme.tag}</div>
      </div>
    </article>
  );
}
