import React, { useMemo, useState } from 'react';
import { formatUsd } from '../utils/formatters.js';
import styles from './TransactionTable.module.css';

const STATUS_OPTIONS = ['All', 'Paid', 'Pending', 'Refunded'];

const STATUS_CLASS_MAP = {
  Paid: styles.statusPaid,
  Pending: styles.statusPending,
  Refunded: styles.statusRefunded,
};

export default function TransactionTable({
  transactions = [],
  isLoading = false,
}) {
  const [statusFilter, setStatusFilter] = useState('All');

  const sortedTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => {
      const dateCompare = String(b.date).localeCompare(String(a.date));
      if (dateCompare !== 0) {
        return dateCompare;
      }
      return String(b.id).localeCompare(String(a.id));
    });
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    if (statusFilter === 'All') {
      return sortedTransactions;
    }
    return sortedTransactions.filter((tx) => tx.status === statusFilter);
  }, [sortedTransactions, statusFilter]);

  const totalCount = sortedTransactions.length;
  const displayedCount = filteredTransactions.length;
  const countSummary =
    statusFilter === 'All'
      ? `Showing ${displayedCount} of ${totalCount} transactions`
      : `Showing ${displayedCount} of ${totalCount} transactions (${statusFilter})`;

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <h2 id="transactions-heading" className={styles.title}>
            Transactions
          </h2>
          {!isLoading && (
            <p className={styles.count} aria-live="polite">
              {countSummary}
            </p>
          )}
        </div>

        <div className={styles.filterControl}>
          <label htmlFor="status-filter" className={styles.filterLabel}>
            Status:
          </label>
          <select
            id="status-filter"
            className={styles.filterSelect}
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            disabled={isLoading}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className={styles.emptyState} role="status" aria-live="polite">
          <p className={styles.emptyText}>Loading transactions...</p>
        </div>
      ) : filteredTransactions.length === 0 ? (
        <div className={styles.emptyState} role="status" aria-live="polite">
          <p className={styles.emptyText}>
            No transactions match the selected status
            {statusFilter !== 'All' ? ` (${statusFilter})` : ''}.
          </p>
          {statusFilter !== 'All' && (
            <button
              type="button"
              className={styles.resetButton}
              onClick={() => setStatusFilter('All')}
            >
              Show all transactions
            </button>
          )}
        </div>
      ) : (
        <div
          className={styles.tableScroll}
          role="region"
          aria-label="Transactions table"
          tabIndex={0}
        >
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Order ID</th>
                <th scope="col">Date</th>
                <th scope="col">Customer</th>
                <th scope="col">Product</th>
                <th scope="col" className={styles.amountCol}>
                  Amount
                </th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => {
                const badgeClass =
                  STATUS_CLASS_MAP[tx.status] || styles.statusDefault;
                return (
                  <tr key={tx.id}>
                    <td className={styles.orderIdCell}>{tx.id}</td>
                    <td className={styles.dateCell}>{tx.date}</td>
                    <td>{tx.customer}</td>
                    <td>{tx.product}</td>
                    <td className={styles.amountCell}>
                      {formatUsd(tx.amount)}
                    </td>
                    <td>
                      <span className={`${styles.statusBadge} ${badgeClass}`}>
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
