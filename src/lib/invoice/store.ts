// ═══════════════════════════════════════════
// Invoice Generator — localStorage Data Store
// ═══════════════════════════════════════════
// Abstracted behind a clean interface so Supabase
// can be swapped in later without UI changes.

import type { CompanyInfo, ClientInfo, Invoice } from './types';
import { DEFAULT_COMPANY_INFO } from './types';
import { generateInvoiceNumber } from './utils';

const KEYS = {
  COMPANY: 'istanyx_invoice_company',
  CLIENTS: 'istanyx_invoice_clients',
  INVOICES: 'istanyx_invoice_invoices',
  SEQUENCE: 'istanyx_invoice_sequence',
} as const;

// ── Helpers ──

function getItem<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
}

// ── Company Settings ──

export function getCompanySettings(): CompanyInfo {
  return getItem<CompanyInfo>(KEYS.COMPANY, DEFAULT_COMPANY_INFO);
}

export function saveCompanySettings(info: CompanyInfo): void {
  setItem(KEYS.COMPANY, info);
}

// ── Clients ──

export function getClients(): ClientInfo[] {
  return getItem<ClientInfo[]>(KEYS.CLIENTS, []);
}

export function saveClient(client: ClientInfo): void {
  const clients = getClients();
  const idx = clients.findIndex((c) => c.id === client.id);
  if (idx >= 0) {
    clients[idx] = client;
  } else {
    clients.push(client);
  }
  setItem(KEYS.CLIENTS, clients);
}

export function deleteClient(clientId: string): void {
  const clients = getClients().filter((c) => c.id !== clientId);
  setItem(KEYS.CLIENTS, clients);
}

// ── Invoices ──

export function getInvoices(): Invoice[] {
  return getItem<Invoice[]>(KEYS.INVOICES, []);
}

export function getInvoiceById(id: string): Invoice | undefined {
  return getInvoices().find((inv) => inv.id === id);
}

export function saveInvoice(invoice: Invoice): void {
  const invoices = getInvoices();
  const idx = invoices.findIndex((i) => i.id === invoice.id);
  if (idx >= 0) {
    invoices[idx] = { ...invoice, updatedAt: new Date().toISOString() };
  } else {
    invoices.push({
      ...invoice,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }
  setItem(KEYS.INVOICES, invoices);
}

export function deleteInvoice(id: string): void {
  const invoices = getInvoices().filter((i) => i.id !== id);
  setItem(KEYS.INVOICES, invoices);
}

export function duplicateInvoice(id: string): Invoice | null {
  const original = getInvoiceById(id);
  if (!original) return null;

  const newInvoice: Invoice = {
    ...original,
    id: crypto.randomUUID(),
    number: getNextInvoiceNumber(),
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  saveInvoice(newInvoice);
  return newInvoice;
}

// ── Invoice Number Sequence ──

export function getNextInvoiceNumber(): string {
  const year = new Date().getFullYear();
  const stored = getItem<{ year: number; seq: number }>(KEYS.SEQUENCE, {
    year,
    seq: 0,
  });

  // Reset sequence if year changed
  const currentSeq = stored.year === year ? stored.seq + 1 : 1;
  setItem(KEYS.SEQUENCE, { year, seq: currentSeq });

  return generateInvoiceNumber(year, currentSeq);
}

// ── Search & Filter ──

export function searchInvoices(
  query: string,
  statusFilter?: string
): Invoice[] {
  let invoices = getInvoices();

  if (statusFilter && statusFilter !== 'all') {
    invoices = invoices.filter((inv) => inv.status === statusFilter);
  }

  if (query.trim()) {
    const q = query.toLowerCase().trim();
    invoices = invoices.filter(
      (inv) =>
        inv.number.toLowerCase().includes(q) ||
        inv.clientInfo.name.toLowerCase().includes(q) ||
        inv.clientInfo.company.toLowerCase().includes(q) ||
        inv.status.toLowerCase().includes(q)
    );
  }

  // Sort by creation date, newest first
  return invoices.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}
