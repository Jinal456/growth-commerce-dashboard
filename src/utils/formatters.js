const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Format a numeric amount in USD with two decimal places.
 */
export function formatUsd(amount) {
  return usdFormatter.format(Number(amount) || 0);
}
