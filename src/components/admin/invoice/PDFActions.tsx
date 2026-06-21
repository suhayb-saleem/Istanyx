"use client";

import { useState, useCallback } from "react";
import { pdf } from "@react-pdf/renderer";
import { Download, Printer, Loader2 } from "lucide-react";
import { InvoicePDF } from "./InvoicePDF";
import type { Invoice } from "@/lib/invoice/types";

interface PDFActionsProps {
  invoice: Invoice;
}

export function PDFActions({ invoice }: PDFActionsProps) {
  const [generating, setGenerating] = useState(false);

  const handleDownloadPDF = useCallback(async () => {
    setGenerating(true);
    try {
      const blob = await pdf(<InvoicePDF invoice={invoice} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${invoice.number || "invoice"}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (err) {
      console.error("PDF generation failed:", err);
    } finally {
      setGenerating(false);
    }
  }, [invoice]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleDownloadPDF}
        disabled={generating}
        className="inv-action-btn inv-action-btn-primary"
      >
        {generating ? (
          <Loader2 size={14} className="animate-spin" />
        ) : (
          <Download size={14} />
        )}
        {generating ? "Generating..." : "Download PDF"}
      </button>

      <button onClick={handlePrint} className="inv-action-btn">
        <Printer size={14} />
        Print
      </button>
    </div>
  );
}
