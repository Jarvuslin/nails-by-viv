'use client';

import { useEffect, useRef } from 'react';
import styles from './Cursor.module.css';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    let rx = 0, ry = 0, cx = 0, cy = 0;
    let frame;

    const onMove = (e) => {
      cx = e.clientX;
      cy = e.clientY;
      dot.style.left = cx + 'px';
      dot.style.top = cy + 'px';
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    };

    const tick = () => {
      rx += (cx - rx) * 0.12;
      ry += (cy - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      frame = requestAnimationFrame(tick);
    };

    const onCardEnter = () => {
      dot.classList.add(styles.expanded);
      ring.classList.add(styles.hidden);
    };
    const onCardLeave = () => {
      dot.classList.remove(styles.expanded);
      ring.classList.remove(styles.hidden);
    };

    const attachCardListeners = () => {
      document.querySelectorAll('[data-nail-card]').forEach((card) => {
        card.addEventListener('mouseenter', onCardEnter);
        card.addEventListener('mouseleave', onCardLeave);
      });
    };

    // Use a MutationObserver to catch dynamically rendered cards
    const observer = new MutationObserver(attachCardListeners);
    observer.observe(document.body, { childList: true, subtree: true });
    attachCardListeners();

    frame = requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMove);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className={styles.dot} aria-hidden="true" />
      <div ref={ringRef} className={styles.ring} aria-hidden="true" />
    </>
  );
}
