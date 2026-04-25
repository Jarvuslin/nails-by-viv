'use client';

import { useState } from 'react';
import NailCard from './NailCard';
import styles from './Portfolio.module.css';

const NAIL_THEMES = [
  { bg: '#ede8e2', stripe: '#e0d9d0', label: 'Ombre Nude',     tag: 'Gel · Ombre' },
  { bg: '#e8e4ef', stripe: '#dbd5e8', label: 'Soft Lavender',  tag: 'Gel · Minimalist' },
  { bg: '#f0e8e4', stripe: '#e4d8d2', label: 'Blush Pink',     tag: 'Gel · Nail Art' },
  { bg: '#e2e8e4', stripe: '#d4e0d8', label: 'Sage Green',     tag: 'Gel · Minimalist' },
  { bg: '#ede4de', stripe: '#e2d5cc', label: 'Terracotta',     tag: 'Acrylic · Classic' },
  { bg: '#e8eaf0', stripe: '#d8dcea', label: 'Periwinkle',     tag: 'Gel · Nail Art' },
  { bg: '#f0ece4', stripe: '#e4ddd0', label: 'Nude Glitter',   tag: 'Gel · Glitter' },
  { bg: '#e4eeec', stripe: '#d4e4e0', label: 'Aqua French',    tag: 'Gel · French' },
  { bg: '#ece8f0', stripe: '#e0d8ea', label: 'Mauve',          tag: 'Gel · Soft' },
  { bg: '#f0e8e2', stripe: '#e4d8ce', label: 'Coral Nude',     tag: 'Gel · Gel-X' },
  { bg: '#e8eeee', stripe: '#d8e4e4', label: 'Seafoam',        tag: 'Gel · Abstract' },
  { bg: '#eeeae4', stripe: '#e4dcd2', label: 'Linen White',    tag: 'Gel · Classic' },
];

const LAYOUTS = [
  'hero', 'tall', 'sm', 'sm',
  'wide', 'sq',
  'med', 'sm', 'sm',
  'strip', 'accent', 'accent',
];

const FILTERS = [
  { label: 'All',      val: 'all' },
  { label: 'Gel',      val: 'gel' },
  { label: 'Acrylic',  val: 'acrylic' },
  { label: 'Press-on', val: 'press' },
  { label: 'Nail Art', val: 'nail art' },
];

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const filtered =
    filter === 'all'
      ? NAIL_THEMES
      : NAIL_THEMES.filter((t) => t.tag.toLowerCase().includes(filter));

  return (
    <section className={styles.section} id="portfolio">
      <div className={styles.header}>
        <div>
          <div className={styles.sectionLabel}>Selected Work</div>
          <h2 className={styles.title}>
            The <em>Collection</em>
          </h2>
        </div>
        <div className={styles.filterTabs} role="group" aria-label="Filter by nail type">
          {FILTERS.map((f) => (
            <button
              key={f.val}
              className={`${styles.filterTab} ${filter === f.val ? styles.active : ''}`}
              onClick={() => setFilter(f.val)}
              aria-pressed={filter === f.val}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        {filtered.slice(0, 12).map((theme, i) => (
          <NailCard
            key={theme.label}
            theme={theme}
            layout={LAYOUTS[i % LAYOUTS.length]}
          />
        ))}
      </div>
    </section>
  );
}
