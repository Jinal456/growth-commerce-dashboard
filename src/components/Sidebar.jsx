import React, { useEffect, useRef } from 'react';
import logoUrl from '../assets/logo.svg';
import styles from './Sidebar.module.css';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'transactions', label: 'Transactions', href: '#transactions' },
];

export default function Sidebar({
  activeSection,
  onNavigate,
  isMobileOpen,
  onCloseMobile,
}) {
  const firstNavLinkRef = useRef(null);

  useEffect(() => {
    if (!isMobileOpen) {
      return undefined;
    }

    if (firstNavLinkRef.current) {
      firstNavLinkRef.current.focus();
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onCloseMobile(true);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileOpen, onCloseMobile]);

  function handleLinkClick(sectionId) {
    onNavigate(sectionId);
    if (isMobileOpen) {
      onCloseMobile(false);
    }
  }

  return (
    <>
      {isMobileOpen && (
        <div
          className={styles.backdrop}
          aria-hidden="true"
          onClick={() => onCloseMobile(false)}
        />
      )}

      <aside
        id="mobile-navigation"
        className={`${styles.sidebar} ${isMobileOpen ? styles.sidebarOpen : ''}`}
        aria-label="Sidebar navigation"
      >
        <div className={styles.brand}>
          <img
            src={logoUrl}
            alt=""
            width="28"
            height="28"
            className={styles.logo}
          />
          <span className={styles.brandName}>Growth Commerce</span>
        </div>

        <nav aria-label="Primary navigation" className={styles.nav}>
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item, index) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    ref={index === 0 ? firstNavLinkRef : undefined}
                    href={item.href}
                    className={`${styles.navLink} ${
                      isActive ? styles.navLinkActive : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleLinkClick(item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.footer}>
          <span className={styles.workspaceLabel}>Admin workspace</span>
        </div>
      </aside>
    </>
  );
}
