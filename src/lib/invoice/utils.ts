// ═══════════════════════════════════════════
// Invoice Generator — Utility Functions
// ═══════════════════════════════════════════

import { format, parseISO } from 'date-fns';
import type { Currency, InvoiceItem, InvoiceStatus } from './types';
import { CURRENCY_CONFIG, STATUS_CONFIG } from './types';

/**
 * Format a number as currency with the proper symbol.
 */
export function formatCurrency(amount: number, currency: Currency): string {
  const { symbol } = CURRENCY_CONFIG[currency];
  const formatted = Math.abs(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${symbol}${formatted}`;
}

/**
 * Format a date string (YYYY-MM-DD) to a human-readable format.
 */
export function formatDate(dateStr: string): string {
  if (!dateStr) return '—';
  try {
    return format(parseISO(dateStr), 'MMM dd, yyyy');
  } catch {
    return '—';
  }
}

/**
 * Get today's date as YYYY-MM-DD.
 */
export function todayString(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

/**
 * Get a date 30 days from now as YYYY-MM-DD.
 */
export function dueDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return format(d, 'yyyy-MM-dd');
}

/**
 * Calculate totals for an invoice given items, discount, and tax.
 */
export function calculateTotals(
  items: InvoiceItem[],
  discountAmount: number,
  discountPercent: number,
  taxEnabled: boolean,
  taxRate: number,
  syncMode: 'amount' | 'percent' | 'none' = 'none'
): {
  subtotal: number;
  discountAmount: number;
  discountPercent: number;
  taxAmount: number;
  grandTotal: number;
} {
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

  let finalDiscAmt = discountAmount;
  let finalDiscPct = discountPercent;

  if (syncMode === 'amount' && subtotal > 0) {
    finalDiscAmt = Math.min(discountAmount, subtotal);
    finalDiscPct = (finalDiscAmt / subtotal) * 100;
  } else if (syncMode === 'percent' && subtotal > 0) {
    finalDiscPct = Math.min(discountPercent, 100);
    finalDiscAmt = (finalDiscPct / 100) * subtotal;
  }

  const afterDiscount = Math.max(subtotal - finalDiscAmt, 0);
  const taxAmount = taxEnabled ? afterDiscount * (taxRate / 100) : 0;
  const grandTotal = afterDiscount + taxAmount;

  return {
    subtotal,
    discountAmount: finalDiscAmt,
    discountPercent: finalDiscPct,
    taxAmount,
    grandTotal,
  };
}

/**
 * Generate an invoice number in IST-YYYY-NNN format.
 */
export function generateInvoiceNumber(year: number, sequence: number): string {
  return `IST-${year}-${String(sequence).padStart(3, '0')}`;
}

/**
 * Get status display configuration.
 */
export function getStatusConfig(status: InvoiceStatus) {
  return STATUS_CONFIG[status];
}

/**
 * Create a new empty invoice item.
 */
export function createEmptyItem(): InvoiceItem {
  return {
    id: crypto.randomUUID(),
    name: '',
    description: '',
    quantity: 1,
    unitPrice: 0,
    total: 0,
  };
}
