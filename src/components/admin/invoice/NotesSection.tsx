"use client";

import { useFormContext } from "react-hook-form";
import type { InvoiceFormData } from "@/lib/invoice/schemas";
import { Eye, EyeOff } from "lucide-react";

export function NotesSection() {
  const { register, watch, setValue } = useFormContext<InvoiceFormData>();
  const showNotes = watch("visibleFields.notes");
  const showSignature = watch("visibleFields.signature");
  const showFooter = watch("visibleFields.footer");
 
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
        <h3 className="text-[10px] font-semibold tracking-wider uppercase text-[#2baa7a] opacity-85">
          Notes & Signature
        </h3>
        <div className="flex items-center gap-4">
          {/* Notes Toggle */}
          <button
            type="button"
            onClick={() => setValue("visibleFields.notes", !showNotes)}
            className="flex items-center gap-1.5 text-[10px] text-frost-white/40 hover:text-frost-white transition-colors cursor-pointer"
            title={showNotes ? "Include notes in PDF" : "Exclude notes from PDF"}
          >
            {showNotes ? <Eye size={12} className="text-[#2baa7a]" /> : <EyeOff size={12} />}
            <span>Notes</span>
          </button>
          {/* Signature Toggle */}
          <button
            type="button"
            onClick={() => setValue("visibleFields.signature", !showSignature)}
            className="flex items-center gap-1.5 text-[10px] text-frost-white/40 hover:text-frost-white transition-colors cursor-pointer"
            title={showSignature ? "Include signature block in PDF" : "Exclude signature block from PDF"}
          >
            {showSignature ? <Eye size={12} className="text-[#2baa7a]" /> : <EyeOff size={12} />}
            <span>Signature</span>
          </button>
          {/* Footer Toggle */}
          <button
            type="button"
            onClick={() => setValue("visibleFields.footer", !showFooter)}
            className="flex items-center gap-1.5 text-[10px] text-frost-white/40 hover:text-frost-white transition-colors cursor-pointer"
            title={showFooter ? "Include footer in PDF" : "Exclude footer from PDF"}
          >
            {showFooter ? <Eye size={12} className="text-[#2baa7a]" /> : <EyeOff size={12} />}
            <span>Footer</span>
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <textarea
          {...register("notes")}
          className="inv-input !h-20 resize-none leading-relaxed"
          placeholder="Thank you for choosing Istanyx. It was a pleasure working with you."
          disabled={!showNotes}
        />
        <p className="text-[10px] text-frost-white/25 px-1">
          Spacing will adjust automatically in the final document when fields are toggled off.
        </p>
      </div>
    </div>
  );
}
