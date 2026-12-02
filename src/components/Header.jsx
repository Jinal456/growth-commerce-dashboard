import React from 'react';
import logoUrl from '../assets/logo.svg';
import styles from './Header.module.css';

export default function Header({
  title = 'Sales overview',
  period = '17–28 Nov 2026',
  isMobileMenuOpen,
  onToggleMobileMenu,
  menuButtonRef,
}) {
  return (
    <header className={styles.header}>
      <div className={styles.mobileBar}>
        <div className={styles.mobileBrand}>
          <img
            src={logoUrl}
            alt=""
            width="28"
            height="28"
            className={styles.mobileLogo}
          />
          <span className={styles.mobileBrandName}>Growth Commerce</span>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          onClick={onToggleMobileMenu}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={
            isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
        >
          {isMobileMenuOpen ? (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          ) : (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      <div className={styles.titleBlock}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.period}>{period}</p>
      </div>
    </header>
  );
}
