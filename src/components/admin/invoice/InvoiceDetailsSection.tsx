"use client";

import { useFormContext } from "react-hook-form";
import type { InvoiceFormData } from "@/lib/invoice/schemas";
import { CURRENCY_CONFIG, STATUS_CONFIG } from "@/lib/invoice/types";
import type { Currency, InvoiceStatus } from "@/lib/invoice/types";
import { Eye, EyeOff } from "lucide-react";

export function InvoiceDetailsSection() {
  const { register, watch, setValue } = useFormContext<InvoiceFormData>();
  const status = watch("status");
  const statusConfig = STATUS_CONFIG[status];

  const showNumber = watch("visibleFields.number");
  const showIssueDate = watch("visibleFields.issueDate");
  const showDueDate = watch("visibleFields.dueDate");
  const showStatus = watch("visibleFields.status");

  return (
    <div className="space-y-4">
      <h3 className="inv-section-header">Invoice Details</h3>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="inv-label !mb-0">Invoice Number</label>
            <button
              type="button"
              onClick={() => setValue("visibleFields.number", !showNumber)}
              className="text-frost-white/30 hover:text-frost-white transition-colors cursor-pointer"
              title={showNumber ? "Include Invoice Number in PDF" : "Exclude Invoice Number from PDF"}
            >
              {showNumber ? <Eye size={12} className="text-[#2baa7a]" /> : <EyeOff size={12} />}
            </button>
          </div>
          <input
            {...register("number")}
            className="inv-input"
            placeholder="IST-2026-001"
            disabled={!showNumber}
          />
        </div>
        <div>
          <label className="inv-label">Currency</label>
          <select {...register("currency")} className="inv-input inv-select">
            {(Object.keys(CURRENCY_CONFIG) as Currency[]).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="inv-label !mb-0">Issue Date</label>
            <button
              type="button"
              onClick={() => setValue("visibleFields.issueDate", !showIssueDate)}
              className="text-frost-white/30 hover:text-frost-white transition-colors cursor-pointer"
              title={showIssueDate ? "Include Issue Date in final PDF" : "Exclude Issue Date from final PDF"}
            >
              {showIssueDate ? <Eye size={12} className="text-[#2baa7a]" /> : <EyeOff size={12} />}
            </button>
          </div>
          <input
            type="date"
            {...register("issueDate")}
            className="inv-input"
            disabled={!showIssueDate}
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="inv-label !mb-0">Due Date</label>
            <button
              type="button"
              onClick={() => setValue("visibleFields.dueDate", !showDueDate)}
              className="text-frost-white/30 hover:text-frost-white transition-colors cursor-pointer"
              title={showDueDate ? "Include Due Date in final PDF" : "Exclude Due Date from final PDF"}
            >
              {showDueDate ? <Eye size={12} className="text-[#2baa7a]" /> : <EyeOff size={12} />}
            </button>
          </div>
          <input type="date" {...register("dueDate")} className="inv-input" disabled={!showDueDate} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="inv-label !mb-0">Status</label>
            <button
              type="button"
              onClick={() => setValue("visibleFields.status", !showStatus)}
              className="text-frost-white/30 hover:text-frost-white transition-colors cursor-pointer"
              title={showStatus ? "Include Status badge in final PDF" : "Exclude Status badge from final PDF"}
            >
              {showStatus ? <Eye size={12} className="text-[#2baa7a]" /> : <EyeOff size={12} />}
            </button>
          </div>
          <div className="relative">
            <select
              {...register("status")}
              className="inv-input inv-select"
              disabled={!showStatus}
            >
              {(Object.keys(STATUS_CONFIG) as InvoiceStatus[]).map((s) => (
                <option key={s} value={s}>
                  {STATUS_CONFIG[s].label}
                </option>
              ))}
            </select>
            <span
              className={`absolute right-8 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${statusConfig.color.replace("text-", "bg-")}`}
            />
          </div>
        </div>
        <div>
          <label className="inv-label">Watermark</label>
          <select
            {...register("watermark")}
            className="inv-input inv-select"
          >
            <option value="none">None</option>
            <option value="paid">PAID</option>
            <option value="draft">DRAFT</option>
            <option value="overdue">OVERDUE</option>
          </select>
        </div>
      </div>

      {/* Company Info Display Toggles */}
      <div className="pt-4 border-t border-white/[0.06] space-y-2">
        <label className="inv-label">Company Profile Visibilities</label>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
          {/* Company Name */}
          <label className="flex items-center gap-2 cursor-pointer text-[11px] text-frost-white/40 hover:text-frost-white transition-colors">
            <input
              type="checkbox"
              {...register("visibleFields.companyName")}
              className="rounded border-white/10 bg-white/5 text-[#2baa7a] focus:ring-0 focus:ring-offset-0 cursor-pointer"
            />
            <span>Show Company Name</span>
          </label>
          {/* Tagline */}
          <label className="flex items-center gap-2 cursor-pointer text-[11px] text-frost-white/40 hover:text-frost-white transition-colors">
            <input
              type="checkbox"
              {...register("visibleFields.companyTagline")}
              className="rounded border-white/10 bg-white/5 text-[#2baa7a] focus:ring-0 focus:ring-offset-0 cursor-pointer"
            />
            <span>Show Tagline</span>
          </label>
          {/* Address */}
          <label className="flex items-center gap-2 cursor-pointer text-[11px] text-frost-white/40 hover:text-frost-white transition-colors">
            <input
              type="checkbox"
              {...register("visibleFields.companyAddress")}
              className="rounded border-white/10 bg-white/5 text-[#2baa7a] focus:ring-0 focus:ring-offset-0 cursor-pointer"
            />
            <span>Show Address</span>
          </label>
          {/* Email */}
          <label className="flex items-center gap-2 cursor-pointer text-[11px] text-frost-white/40 hover:text-frost-white transition-colors">
            <input
              type="checkbox"
              {...register("visibleFields.companyEmail")}
              className="rounded border-white/10 bg-white/5 text-[#2baa7a] focus:ring-0 focus:ring-offset-0 cursor-pointer"
            />
            <span>Show Email</span>
          </label>
          {/* Website */}
          <label className="flex items-center gap-2 cursor-pointer text-[11px] text-frost-white/40 hover:text-frost-white transition-colors">
            <input
              type="checkbox"
              {...register("visibleFields.companyWebsite")}
              className="rounded border-white/10 bg-white/5 text-[#2baa7a] focus:ring-0 focus:ring-offset-0 cursor-pointer"
            />
            <span>Show Website</span>
          </label>
        </div>
      </div>
    </div>
  );
}
