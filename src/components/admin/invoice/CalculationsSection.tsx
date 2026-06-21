"use client";

import { useFormContext } from "react-hook-form";
import { useCallback, useEffect, useRef } from "react";
import { Tag, Percent } from "lucide-react";
import type { InvoiceFormData } from "@/lib/invoice/schemas";
import { CURRENCY_CONFIG } from "@/lib/invoice/types";
import type { Currency } from "@/lib/invoice/types";
import { formatCurrency, calculateTotals } from "@/lib/invoice/utils";

export function CalculationsSection() {
  const { register, watch, setValue } = useFormContext<InvoiceFormData>();
  const currency = watch("currency") as Currency;
  const items = watch("items");
  const discountAmount = watch("discountAmount") || 0;
  const discountPercent = watch("discountPercent") || 0;
  const taxEnabled = watch("taxEnabled");
  const taxRate = watch("taxRate") || 0;
  const lastEditRef = useRef<"amount" | "percent" | null>(null);

  const sym = CURRENCY_CONFIG[currency].symbol;

  // Calculate totals
  const totals = calculateTotals(
    items,
    discountAmount,
    discountPercent,
    taxEnabled,
    taxRate,
    lastEditRef.current || "none"
  );

  // Sync discount amount ↔ percent
  const handleDiscountAmountChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = Number(e.target.value) || 0;
      lastEditRef.current = "amount";
      setValue("discountAmount", val);
      if (totals.subtotal > 0) {
        setValue(
          "discountPercent",
          Number(((Math.min(val, totals.subtotal) / totals.subtotal) * 100).toFixed(2))
        );
      }
    },
    [totals.subtotal, setValue]
  );

  const handleDiscountPercentChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = Math.min(Number(e.target.value) || 0, 100);
      lastEditRef.current = "percent";
      setValue("discountPercent", val);
      if (totals.subtotal > 0) {
        setValue(
          "discountAmount",
          Number(((val / 100) * totals.subtotal).toFixed(2))
        );
      }
    },
    [totals.subtotal, setValue]
  );

  return (
    <div className="space-y-4">
      <h3 className="inv-section-header">Discount & Tax</h3>

      {/* Discount */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="inv-label flex items-center gap-1.5">
            <Tag size={10} className="text-[#2baa7a]/50" />
            Discount ({sym})
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={discountAmount || ""}
            onChange={handleDiscountAmountChange}
            className="inv-input"
            placeholder="0.00"
          />
        </div>
        <div>
          <label className="inv-label flex items-center gap-1.5">
            <Percent size={10} className="text-[#2baa7a]/50" />
            Discount (%)
          </label>
          <input
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={discountPercent || ""}
            onChange={handleDiscountPercentChange}
            className="inv-input"
            placeholder="0"
          />
        </div>
      </div>

      {totals.discountAmount > 0 && (
        <div className="text-[11px] text-emerald-400/80 flex items-center gap-1.5 px-1">
          <Tag size={11} />
          {totals.discountPercent.toFixed(1)}% off — saves client{" "}
          {formatCurrency(totals.discountAmount, currency)}
        </div>
      )}

      {/* Tax */}
      <div className="flex items-center gap-3">
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            {...register("taxEnabled")}
            className="sr-only peer"
          />
          <div className="w-8 h-[18px] bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-[14px] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-frost-white/60 after:rounded-full after:h-[14px] after:w-[14px] after:transition-all peer-checked:bg-[#2baa7a]/30 peer-checked:after:bg-[#2baa7a]" />
        </label>
        <span className="text-[11px] text-frost-white/50 tracking-wider uppercase">
          Enable Tax
        </span>
      </div>

      {taxEnabled && (
        <div>
          <label className="inv-label">Tax Rate (%)</label>
          <input
            type="number"
            {...register("taxRate", { valueAsNumber: true })}
            min="0"
            max="100"
            step="0.1"
            className="inv-input"
            placeholder="0"
          />
          {totals.taxAmount > 0 && (
            <div className="text-[11px] text-frost-white/40 mt-1.5 px-1">
              = {formatCurrency(totals.taxAmount, currency)} tax on{" "}
              {formatCurrency(totals.subtotal - totals.discountAmount, currency)}
            </div>
          )}
        </div>
      )}

      {/* Summary Card */}
      <div className="inv-summary-card">
        <div className="inv-summary-row">
          <span className="text-frost-white/50">Subtotal</span>
          <span>{formatCurrency(totals.subtotal, currency)}</span>
        </div>

        {totals.discountAmount > 0 && (
          <div className="inv-summary-row !text-emerald-400/80">
            <span>Discount ({totals.discountPercent.toFixed(1)}%)</span>
            <span>−{formatCurrency(totals.discountAmount, currency)}</span>
          </div>
        )}

        {taxEnabled && totals.taxAmount > 0 && (
          <div className="inv-summary-row">
            <span className="text-frost-white/50">Tax ({taxRate}%)</span>
            <span>{formatCurrency(totals.taxAmount, currency)}</span>
          </div>
        )}

        <div className="inv-summary-total">
          <span>Grand Total</span>
          <span>{formatCurrency(totals.grandTotal, currency)}</span>
        </div>
      </div>
    </div>
  );
}
