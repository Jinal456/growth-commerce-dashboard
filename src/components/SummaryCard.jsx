import React from 'react';
import styles from './SummaryCard.module.css';

export default function SummaryCard({ title, value, icon }) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {icon && (
          <span className={styles.iconBox} aria-hidden="true">
            {icon}
          </span>
        )}
      </div>
      <p className={styles.value}>{value}</p>
    </article>
  );
}
