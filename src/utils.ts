/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Formats a number into Indian style currency representation (Crores/Lakhs).
 * If the value is 1 Crore (10,000,000) or more, formats as 'Cr'.
 * If the value is 1 Lakh (100,000) or more, formats as 'Lakh'.
 * Otherwise, formats as standard Rupee amount in en-IN style.
 */
export function formatDollar(amount: number): string {
  if (amount >= 1000000) {
    const millions = amount / 1000000;
    return `$${millions % 1 === 0 ? millions : millions.toFixed(2)}M`;
  } else if (amount >= 1000) {
    const thousands = amount / 1000;
    return `$${thousands % 1 === 0 ? thousands : thousands.toFixed(0)}K`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
}

/**
 * Formats a number to en-US short scale for raw listing counts or stats
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}
