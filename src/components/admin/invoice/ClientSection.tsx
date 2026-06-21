"use client";

import { useFormContext } from "react-hook-form";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, UserPlus, X, Eye, EyeOff } from "lucide-react";
import type { InvoiceFormData } from "@/lib/invoice/schemas";
import { getClients, saveClient } from "@/lib/invoice/store";
import type { ClientInfo } from "@/lib/invoice/types";

export function ClientSection() {
  const { register, setValue, watch } = useFormContext<InvoiceFormData>();
  const [clients, setClients] = useState<ClientInfo[]>([]);
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const clientName = watch("clientInfo.name");

  const showClientName = watch("visibleFields.clientName");
  const showClientCompany = watch("visibleFields.clientCompany");
  const showClientEmail = watch("visibleFields.clientEmail");
  const showClientPhone = watch("visibleFields.clientPhone");
  const showClientAddress = watch("visibleFields.clientAddress");

  useEffect(() => {
    setClients(getClients());
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const filteredClients = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase())
  );

  const selectClient = (client: ClientInfo) => {
    setValue("clientInfo", client, { shouldDirty: true });
    setShowDropdown(false);
    setSearch("");
  };

  const clearClient = () => {
    setValue("clientInfo", {
      id: crypto.randomUUID(),
      name: "",
      company: "",
      address: "",
      city: "",
      state: "",
      country: "",
      email: "",
      phone: "",
      notes: "",
    }, { shouldDirty: true });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="inv-section-header !mb-0 !pb-0 !border-b-0">
          Client Information
        </h3>
        {clientName && (
          <button
            type="button"
            onClick={clearClient}
            className="text-[10px] tracking-wider uppercase text-frost-white/40 hover:text-red-400 transition-colors duration-200 flex items-center gap-1"
          >
            <X size={10} />
            Clear
          </button>
        )}
      </div>

      <div className="h-[0.5px] bg-white/[0.06] -mt-1" />

      {/* Client Search / Select */}
      <div className="relative" ref={dropdownRef}>
        <div className="relative">
          <Search
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-frost-white/30"
          />
          <input
            type="text"
            value={search || clientName || ""}
            onChange={(e) => {
              setSearch(e.target.value);
              setShowDropdown(true);
              if (!e.target.value) clearClient();
            }}
            onFocus={() => clients.length > 0 && setShowDropdown(true)}
            placeholder="Search existing or type new client..."
            className="inv-input !pl-9"
          />
        </div>

        <AnimatePresence>
          {showDropdown && filteredClients.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="absolute top-full left-0 right-0 mt-1 z-20 rounded-lg overflow-hidden border"
              style={{
                background: "rgba(13, 15, 18, 0.95)",
                borderColor: "rgba(43, 170, 122, 0.15)",
                backdropFilter: "blur(20px)",
              }}
            >
              {filteredClients.map((client) => (
                <button
                  key={client.id}
                  type="button"
                  onClick={() => selectClient(client)}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#2baa7a]/5 transition-colors duration-150 border-b border-white/[0.04] last:border-0"
                >
                  <div className="text-[12px] font-medium text-frost-white/90">
                    {client.name}
                  </div>
                  {client.company && (
                    <div className="text-[10px] text-frost-white/40">
                      {client.company}
                    </div>
                  )}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Client Fields */}
      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="inv-label !mb-0">
              Client Name <span className="text-red-400">*</span>
            </label>
            <button
              type="button"
              onClick={() => setValue("visibleFields.clientName", !showClientName)}
              className="text-frost-white/30 hover:text-frost-white transition-colors cursor-pointer"
              title={showClientName ? "Include Client Name in PDF" : "Exclude Client Name from PDF"}
            >
              {showClientName ? <Eye size={12} className="text-[#2baa7a]" /> : <EyeOff size={12} />}
            </button>
          </div>
          <input
            {...register("clientInfo.name")}
            className="inv-input"
            placeholder="John Smith"
            disabled={!showClientName}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="inv-label !mb-0">Company</label>
            <button
              type="button"
              onClick={() => setValue("visibleFields.clientCompany", !showClientCompany)}
              className="text-frost-white/30 hover:text-frost-white transition-colors cursor-pointer"
              title={showClientCompany ? "Include Company in PDF" : "Exclude Company from PDF"}
            >
              {showClientCompany ? <Eye size={12} className="text-[#2baa7a]" /> : <EyeOff size={12} />}
            </button>
          </div>
          <input
            {...register("clientInfo.company")}
            className="inv-input"
            placeholder="Acme Corp"
            disabled={!showClientCompany}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="inv-label !mb-0">Email</label>
              <button
                type="button"
                onClick={() => setValue("visibleFields.clientEmail", !showClientEmail)}
                className="text-frost-white/30 hover:text-frost-white transition-colors cursor-pointer"
                title={showClientEmail ? "Include Email in PDF" : "Exclude Email from PDF"}
              >
                {showClientEmail ? <Eye size={12} className="text-[#2baa7a]" /> : <EyeOff size={12} />}
              </button>
            </div>
            <input
              {...register("clientInfo.email")}
              type="email"
              className="inv-input"
              placeholder="client@company.com"
              disabled={!showClientEmail}
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="inv-label !mb-0">Phone</label>
              <button
                type="button"
                onClick={() => setValue("visibleFields.clientPhone", !showClientPhone)}
                className="text-frost-white/30 hover:text-frost-white transition-colors cursor-pointer"
                title={showClientPhone ? "Include Phone in PDF" : "Exclude Phone from PDF"}
              >
                {showClientPhone ? <Eye size={12} className="text-[#2baa7a]" /> : <EyeOff size={12} />}
              </button>
            </div>
            <input
              {...register("clientInfo.phone")}
              className="inv-input"
              placeholder="+1 234 567 8900"
              disabled={!showClientPhone}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="inv-label !mb-0">Address</label>
            <button
              type="button"
              onClick={() => setValue("visibleFields.clientAddress", !showClientAddress)}
              className="text-frost-white/30 hover:text-frost-white transition-colors cursor-pointer"
              title={showClientAddress ? "Include Address in PDF" : "Exclude Address from PDF"}
            >
              {showClientAddress ? <Eye size={12} className="text-[#2baa7a]" /> : <EyeOff size={12} />}
            </button>
          </div>
          <input
            {...register("clientInfo.address")}
            className="inv-input"
            placeholder="123 Business Ave"
            disabled={!showClientAddress}
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="inv-label">City</label>
            <input
              {...register("clientInfo.city")}
              className="inv-input"
              placeholder="Dubai"
              disabled={!showClientAddress}
            />
          </div>
          <div>
            <label className="inv-label">State</label>
            <input
              {...register("clientInfo.state")}
              className="inv-input"
              placeholder="Dubai"
              disabled={!showClientAddress}
            />
          </div>
          <div>
            <label className="inv-label">Country</label>
            <input
              {...register("clientInfo.country")}
              className="inv-input"
              placeholder="UAE"
              disabled={!showClientAddress}
            />
          </div>
        </div>

        <div>
          <label className="inv-label">Notes</label>
          <textarea
            {...register("clientInfo.notes")}
            className="inv-input !h-16 resize-none"
            placeholder="Additional notes about this client..."
          />
        </div>
      </div>
    </div>
  );
}
