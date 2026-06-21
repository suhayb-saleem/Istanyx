"use client";

import { useFormContext, useFieldArray } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, GripVertical } from "lucide-react";
import type { InvoiceFormData } from "@/lib/invoice/schemas";
import { CURRENCY_CONFIG } from "@/lib/invoice/types";
import type { Currency } from "@/lib/invoice/types";
import { formatCurrency } from "@/lib/invoice/utils";

export function ServicesSection() {
  const { register, watch, control } = useFormContext<InvoiceFormData>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const currency = watch("currency") as Currency;
  const items = watch("items");

  const addItem = () => {
    append({
      id: crypto.randomUUID(),
      name: "",
      description: "",
      quantity: 1,
      unitPrice: 0,
      total: 0,
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="inv-section-header !mb-0 !pb-0 !border-b-0">
          Services
        </h3>
        <span className="text-[10px] text-frost-white/30 tracking-wider">
          {fields.length} {fields.length === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="h-[0.5px] bg-white/[0.06] -mt-1" />

      <AnimatePresence initial={false}>
        {fields.map((field, index) => {
          const qty = Number(items?.[index]?.quantity) || 0;
          const price = Number(items?.[index]?.unitPrice) || 0;
          const lineTotal = qty * price;

          return (
            <motion.div
              key={field.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="inv-service-card"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <GripVertical
                    size={12}
                    className="text-frost-white/20 cursor-grab"
                  />
                  <span className="text-[10px] font-medium text-[#2baa7a]/70 tracking-wider uppercase">
                    Service {index + 1}
                  </span>
                </div>
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="text-frost-white/30 hover:text-red-400 transition-colors duration-200 p-1"
                  >
                    <Trash2 size={12} />
                  </button>
                )}
              </div>

              <div className="space-y-2">
                <div>
                  <input
                    {...register(`items.${index}.name`)}
                    className="inv-input"
                    placeholder="e.g. Custom Website Design & Development"
                  />
                </div>

                <div>
                  <input
                    {...register(`items.${index}.description`)}
                    className="inv-input !text-[11px] !text-frost-white/50"
                    placeholder="Brief description (optional)"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="inv-label">Qty</label>
                    <input
                      {...register(`items.${index}.quantity`, {
                        valueAsNumber: true,
                      })}
                      type="number"
                      min="0.01"
                      step="0.01"
                      className="inv-input"
                      placeholder="1"
                    />
                  </div>
                  <div>
                    <label className="inv-label">
                      Unit Price ({CURRENCY_CONFIG[currency].symbol})
                    </label>
                    <input
                      {...register(`items.${index}.unitPrice`, {
                        valueAsNumber: true,
                      })}
                      type="number"
                      min="0"
                      step="0.01"
                      className="inv-input"
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <label className="inv-label">Total</label>
                    <div className="inv-input !bg-transparent !border-transparent text-right font-medium text-[#2baa7a]/90">
                      {lineTotal > 0
                        ? formatCurrency(lineTotal, currency)
                        : "—"}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      <button
        type="button"
        onClick={addItem}
        className="inv-add-btn"
      >
        <Plus size={14} />
        Add Service
      </button>
    </div>
  );
}
