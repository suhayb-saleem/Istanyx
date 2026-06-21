// ═══════════════════════════════════════════
// Invoice Generator — Zod Validation Schemas
// ═══════════════════════════════════════════

import { z } from 'zod';

export const companyInfoSchema = z.object({
  name: z.string().min(1, 'Company name is required'),
  tagline: z.string(),
  address: z.string(),
  city: z.string(),
  country: z.string(),
  email: z.string(),
  phone: z.string(),
  website: z.string(),
  logoUrl: z.string(),
  signatureUrl: z.string(),
});

export const clientInfoSchema = z.object({
  id: z.string(),
  name: z.string(),
  company: z.string(),
  address: z.string(),
  city: z.string(),
  state: z.string(),
  country: z.string(),
  email: z.string(),
  phone: z.string(),
  notes: z.string(),
});

export const invoiceItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  quantity: z.number().min(0),
  unitPrice: z.number().min(0),
  total: z.number(),
});

export const invoiceFormSchema = z.object({
  number: z.string().min(1, 'Invoice number is required'),
  issueDate: z.string().min(1, 'Issue date is required'),
  dueDate: z.string().min(1, 'Due date is required'),
  currency: z.enum(['AUD', 'USD', 'GBP', 'EUR', 'PKR']),
  status: z.enum(['draft', 'pending', 'paid', 'partially_paid', 'due_upon_receipt', 'overdue']),
  watermark: z.enum(['paid', 'draft', 'overdue', 'none']),
  clientInfo: clientInfoSchema,
  items: z.array(invoiceItemSchema).min(1, 'At least one service is required'),
  discountAmount: z.number().min(0),
  discountPercent: z.number().min(0).max(100),
  taxEnabled: z.boolean(),
  taxRate: z.number().min(0).max(100),
  notes: z.string(),
  visibleFields: z.object({
    companyName: z.boolean(),
    companyTagline: z.boolean(),
    companyAddress: z.boolean(),
    companyEmail: z.boolean(),
    companyWebsite: z.boolean(),
    clientName: z.boolean(),
    clientCompany: z.boolean(),
    clientAddress: z.boolean(),
    clientEmail: z.boolean(),
    clientPhone: z.boolean(),
    number: z.boolean(),
    issueDate: z.boolean(),
    dueDate: z.boolean(),
    status: z.boolean(),
    notes: z.boolean(),
    signature: z.boolean(),
    footer: z.boolean(),
  }),
});

export type InvoiceFormData = z.infer<typeof invoiceFormSchema>;
export type CompanyInfoFormData = z.infer<typeof companyInfoSchema>;
