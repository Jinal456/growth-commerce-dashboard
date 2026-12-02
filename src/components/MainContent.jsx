import React from 'react';
import SummaryCard from './SummaryCard.jsx';
import SummaryIcon from './SummaryIcon.jsx';
import TransactionTable from './TransactionTable.jsx';
import { formatUsd } from '../utils/formatters.js';
import styles from './MainContent.module.css';

function calculateSummary(transactions) {
  let paidRevenue = 0;
  let pendingOrders = 0;
  let refundedOrders = 0;

  for (const tx of transactions) {
    if (tx.status === 'Paid') {
      paidRevenue += Number(tx.amount) || 0;
    } else if (tx.status === 'Pending') {
      pendingOrders += 1;
    } else if (tx.status === 'Refunded') {
      refundedOrders += 1;
    }
  }

  return {
    paidRevenue,
    totalOrders: transactions.length,
    pendingOrders,
    refundedOrders,
  };
}

export default function MainContent({
  transactions = [],
  isLoading = false,
  error = null,
  onRetry,
}) {
  const summary = calculateSummary(transactions);

  const summaryCards = [
    {
      title: 'Paid revenue',
      value: isLoading ? '—' : formatUsd(summary.paidRevenue),
      icon: <SummaryIcon type="revenue" />,
    },
    {
      title: 'Total orders',
      value: isLoading ? '—' : String(summary.totalOrders),
      icon: <SummaryIcon type="orders" />,
    },
    {
      title: 'Pending orders',
      value: isLoading ? '—' : String(summary.pendingOrders),
      icon: <SummaryIcon type="pending" />,
    },
    {
      title: 'Refunded orders',
      value: isLoading ? '—' : String(summary.refundedOrders),
      icon: <SummaryIcon type="refunded" />,
    },
  ];

  return (
    <main className={styles.main}>
      {isLoading && (
        <div className={styles.statusNotice} role="status" aria-live="polite">
          Loading dashboard transactions...
        </div>
      )}

      {error && (
        <div className={styles.errorBanner} role="alert">
          <p className={styles.errorText}>
            Unable to load transaction data: {error}
          </p>
          {onRetry && (
            <button
              type="button"
              className={styles.retryButton}
              onClick={onRetry}
            >
              Retry
            </button>
          )}
        </div>
      )}

      <section
        id="overview"
        aria-labelledby="overview-heading"
        className={styles.overviewSection}
      >
        <h2 id="overview-heading" className={styles.visuallyHidden}>
          Summary overview
        </h2>
        <div className={styles.summaryGrid}>
          {summaryCards.map((card) => (
            <SummaryCard
              key={card.title}
              title={card.title}
              value={card.value}
              icon={card.icon}
            />
          ))}
        </div>
      </section>

      <section
        id="transactions"
        aria-labelledby="transactions-heading"
        className={styles.transactionsPanel}
      >
        {error ? (
          <div className={styles.unavailableState}>
            <h2 id="transactions-heading" className={styles.panelTitle}>
              Transactions
            </h2>
            <p className={styles.unavailableText}>
              Transactions could not be loaded. Use Retry above to try again.
            </p>
          </div>
        ) : (
          <TransactionTable
            transactions={transactions}
            isLoading={isLoading}
          />
        )}
      </section>
    </main>
  );
}
