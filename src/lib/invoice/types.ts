// ═══════════════════════════════════════════
// Invoice Generator — Type Definitions
// ═══════════════════════════════════════════

export type Currency = 'AUD' | 'USD' | 'GBP' | 'EUR' | 'PKR';

export type InvoiceStatus =
  | 'draft'
  | 'pending'
  | 'paid'
  | 'partially_paid'
  | 'due_upon_receipt'
  | 'overdue';

export type WatermarkType = 'paid' | 'draft' | 'overdue' | 'none';

export interface CompanyInfo {
  name: string;
  tagline: string;
  address: string;
  city: string;
  country: string;
  email: string;
  phone: string;
  website: string;
  logoUrl: string;
  signatureUrl: string;
}

export interface ClientInfo {
  id: string;
  name: string;
  company: string;
  address: string;
  city: string;
  state: string;
  country: string;
  email: string;
  phone: string;
  notes: string;
}

export interface InvoiceItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  number: string;
  issueDate: string;
  dueDate: string;
  currency: Currency;
  status: InvoiceStatus;
  watermark: WatermarkType;
  companyInfo: CompanyInfo;
  clientInfo: ClientInfo;
  items: InvoiceItem[];
  subtotal: number;
  discountAmount: number;
  discountPercent: number;
  taxEnabled: boolean;
  taxRate: number;
  taxAmount: number;
  grandTotal: number;
  notes: string;
  visibleFields?: {
    companyName: boolean;
    companyTagline: boolean;
    companyAddress: boolean;
    companyEmail: boolean;
    companyWebsite: boolean;
    clientName: boolean;
    clientCompany: boolean;
    clientAddress: boolean;
    clientEmail: boolean;
    clientPhone: boolean;
    number: boolean;
    issueDate: boolean;
    dueDate: boolean;
    status: boolean;
    notes: boolean;
    signature: boolean;
    footer: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

// Currency display configuration
export const CURRENCY_CONFIG: Record<Currency, { symbol: string; label: string }> = {
  AUD: { symbol: 'A$', label: 'AUD — Australian Dollar' },
  USD: { symbol: '$', label: 'USD — US Dollar' },
  GBP: { symbol: '£', label: 'GBP — British Pound' },
  EUR: { symbol: '€', label: 'EUR — Euro' },
  PKR: { symbol: '₨', label: 'PKR — Pakistani Rupee' },
};

export const STATUS_CONFIG: Record<InvoiceStatus, { label: string; color: string; bg: string }> = {
  draft: { label: 'Draft', color: 'text-gray-400', bg: 'bg-gray-400/10' },
  pending: { label: 'Pending', color: 'text-amber-400', bg: 'bg-amber-400/10' },
  paid: { label: 'Paid', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  partially_paid: { label: 'Partially Paid', color: 'text-blue-400', bg: 'bg-blue-400/10' },
  due_upon_receipt: { label: 'Due Upon Receipt', color: 'text-orange-400', bg: 'bg-orange-400/10' },
  overdue: { label: 'Overdue', color: 'text-red-400', bg: 'bg-red-400/10' },
};

export const DEFAULT_COMPANY_INFO: CompanyInfo = {
  name: 'Istanyx',
  tagline: 'Digital Solutions',
  address: 'Sector I-9',
  city: 'Islamabad',
  country: 'Pakistan',
  email: 'contact@istanyx.dev',
  phone: '',
  website: 'istanyx.dev',
  logoUrl: '',
  signatureUrl: '',
};
