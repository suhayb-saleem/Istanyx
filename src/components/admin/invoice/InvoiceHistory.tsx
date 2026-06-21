"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Eye,
  Pencil,
  Copy,
  Download,
  Trash2,
  FileText,
  Filter,
  Loader2,
} from "lucide-react";
import { pdf } from "@react-pdf/renderer";
import { InvoicePDF } from "./InvoicePDF";
import {
  getInvoices,
  deleteInvoice,
  duplicateInvoice,
} from "@/lib/invoice/store";
import { formatCurrency, formatDate } from "@/lib/invoice/utils";
import type { Invoice, InvoiceStatus } from "@/lib/invoice/types";
import { STATUS_CONFIG } from "@/lib/invoice/types";

interface InvoiceHistoryProps {
  onEdit: (invoice: Invoice) => void;
  onView: (invoice: Invoice) => void;
}

export function InvoiceHistory({ onEdit, onView }: InvoiceHistoryProps) {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const loadInvoices = useCallback(() => {
    let list = getInvoices();

    if (statusFilter !== "all") {
      list = list.filter((inv) => inv.status === statusFilter);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (inv) =>
          inv.number.toLowerCase().includes(q) ||
          inv.clientInfo.name.toLowerCase().includes(q) ||
          inv.clientInfo.company.toLowerCase().includes(q)
      );
    }

    list.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    setInvoices(list);
  }, [search, statusFilter]);

  useEffect(() => {
    loadInvoices();
  }, [loadInvoices]);

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this invoice?")) {
      deleteInvoice(id);
      loadInvoices();
    }
  };

  const handleDuplicate = (id: string) => {
    duplicateInvoice(id);
    loadInvoices();
  };

  const handleDownload = async (invoice: Invoice) => {
    setDownloadingId(invoice.id);
    try {
      const blob = await pdf(<InvoicePDF invoice={invoice} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${invoice.number}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (err) {
      console.error("PDF download failed:", err);
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h2 className="text-xl font-heading font-bold text-frost-white/90 tracking-wide">
          Invoice History
        </h2>
        <p className="text-[12px] text-frost-white/40 mt-1">
          {invoices.length} invoice{invoices.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-frost-white/30"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by client, invoice number, or company..."
            className="inv-input !pl-9"
          />
        </div>

        <div className="relative">
          <Filter
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-frost-white/30"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="inv-input inv-select !pl-9 !w-auto !min-w-[160px]"
          >
            <option value="all">All Statuses</option>
            {(Object.keys(STATUS_CONFIG) as InvoiceStatus[]).map((s) => (
              <option key={s} value={s}>
                {STATUS_CONFIG[s].label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      {invoices.length > 0 ? (
        <div
          className="rounded-xl overflow-hidden border"
          style={{
            borderColor: "rgba(255,255,255,0.06)",
            background: "rgba(13, 15, 18, 0.5)",
          }}
        >
          {/* Header */}
          <div
            className="grid gap-4 px-5 py-3 text-[10px] font-medium tracking-[0.15em] uppercase text-frost-white/40"
            style={{
              gridTemplateColumns: "140px 1fr 100px 100px 120px 140px",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              background: "rgba(13, 15, 18, 0.8)",
            }}
          >
            <span>Invoice</span>
            <span>Client</span>
            <span>Date</span>
            <span>Status</span>
            <span className="text-right">Amount</span>
            <span className="text-right">Actions</span>
          </div>

          {/* Rows */}
          <AnimatePresence>
            {invoices.map((inv) => {
              const statusCfg = STATUS_CONFIG[inv.status];
              return (
                <motion.div
                  key={inv.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="grid gap-4 px-5 py-3 items-center transition-colors duration-200 hover:bg-white/[0.02] group"
                  style={{
                    gridTemplateColumns: "140px 1fr 100px 100px 120px 140px",
                    borderBottom: "1px solid rgba(255,255,255,0.04)",
                  }}
                >
                  {/* Invoice Number */}
                  <span className="text-[12px] font-medium text-frost-white/80 font-mono">
                    {inv.number}
                  </span>

                  {/* Client */}
                  <div>
                    <div className="text-[12px] text-frost-white/80">
                      {inv.clientInfo.name || "—"}
                    </div>
                    {inv.clientInfo.company && (
                      <div className="text-[10px] text-frost-white/30">
                        {inv.clientInfo.company}
                      </div>
                    )}
                  </div>

                  {/* Date */}
                  <span className="text-[11px] text-frost-white/50">
                    {formatDate(inv.issueDate)}
                  </span>

                  {/* Status */}
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium ${statusCfg.color} ${statusCfg.bg} w-fit`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${statusCfg.color.replace("text-", "bg-")}`}
                    />
                    {statusCfg.label}
                  </span>

                  {/* Amount */}
                  <span className="text-[12px] font-medium text-frost-white/90 text-right font-mono">
                    {formatCurrency(inv.grandTotal, inv.currency)}
                  </span>

                  {/* Actions */}
                  <div className="flex items-center gap-1 justify-end opacity-50 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={() => onView(inv)}
                      className="inv-icon-btn"
                      title="View"
                    >
                      <Eye size={13} />
                    </button>
                    <button
                      onClick={() => onEdit(inv)}
                      className="inv-icon-btn"
                      title="Edit"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      onClick={() => handleDuplicate(inv.id)}
                      className="inv-icon-btn"
                      title="Duplicate"
                    >
                      <Copy size={13} />
                    </button>
                    <button
                      onClick={() => handleDownload(inv)}
                      className="inv-icon-btn"
                      title="Download PDF"
                      disabled={downloadingId === inv.id}
                    >
                      {downloadingId === inv.id ? (
                        <Loader2 size={13} className="animate-spin" />
                      ) : (
                        <Download size={13} />
                      )}
                    </button>
                    <button
                      onClick={() => handleDelete(inv.id)}
                      className="inv-icon-btn hover:!text-red-400"
                      title="Delete"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-20">
          <FileText
            size={48}
            className="mx-auto mb-4 text-frost-white/10"
          />
          <h3 className="text-lg font-heading font-bold text-frost-white/30 mb-2">
            No invoices yet
          </h3>
          <p className="text-[12px] text-frost-white/20">
            Create your first invoice to see it here.
          </p>
        </div>
      )}
    </div>
  );
}
