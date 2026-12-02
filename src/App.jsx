import React, { useCallback, useEffect, useRef, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import MainContent from './components/MainContent.jsx';
import styles from './App.module.css';

export default function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [period, setPeriod] = useState('17–28 Nov 2026');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);
  const menuButtonRef = useRef(null);

  const handleCloseMobile = useCallback((restoreFocus = false) => {
    setIsMobileMenuOpen(false);
    if (restoreFocus && menuButtonRef.current) {
      menuButtonRef.current.focus();
    }
  }, []);

  const handleToggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const handleRetry = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const dataUrl = `${import.meta.env.BASE_URL}data/transactions.json`;

    async function loadTransactions() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(dataUrl, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(
            `Failed to load transactions (HTTP ${response.status})`
          );
        }

        const payload = await response.json();
        if (!payload || !Array.isArray(payload.transactions)) {
          throw new Error('Transactions data format is invalid.');
        }

        setTransactions(payload.transactions);
        if (typeof payload.period === 'string' && payload.period.trim()) {
          setPeriod(payload.period);
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load transaction data.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadTransactions();
    return () => controller.abort();
  }, [reloadToken]);

  return (
    <div className={styles.shell}>
      <Sidebar
        activeSection={activeSection}
        onNavigate={setActiveSection}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={handleCloseMobile}
      />
      <div className={styles.workspace}>
        <Header
          title="Sales overview"
          period={period}
          isMobileMenuOpen={isMobileMenuOpen}
          onToggleMobileMenu={handleToggleMobileMenu}
          menuButtonRef={menuButtonRef}
        />
        <MainContent
          transactions={transactions}
          isLoading={isLoading}
          error={error}
          onRetry={handleRetry}
        />
      </div>
    </div>
  );
}
