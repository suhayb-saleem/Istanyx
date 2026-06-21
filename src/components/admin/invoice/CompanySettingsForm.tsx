"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Save, Check, Upload } from "lucide-react";
import type { CompanyInfo } from "@/lib/invoice/types";
import { DEFAULT_COMPANY_INFO } from "@/lib/invoice/types";
import { getCompanySettings, saveCompanySettings } from "@/lib/invoice/store";

export function CompanySettingsForm() {
  const [settings, setSettings] = useState<CompanyInfo>(DEFAULT_COMPANY_INFO);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(getCompanySettings());
  }, []);

  const handleChange = (field: keyof CompanyInfo, value: string) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    saveCompanySettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleFileUpload = (
    field: "logoUrl" | "signatureUrl",
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      handleChange(field, reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h2 className="text-xl font-heading font-bold text-frost-white/90 tracking-wide">
          Company Settings
        </h2>
        <p className="text-[12px] text-frost-white/40 mt-1">
          These details will be automatically used on every invoice you create.
        </p>
      </div>

      <div className="space-y-6">
        {/* Basic Info */}
        <div className="inv-settings-card">
          <h3 className="inv-section-header">Business Information</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="inv-label">Company Name</label>
                <input
                  value={settings.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="inv-input"
                  placeholder="Istanyx"
                />
              </div>
              <div>
                <label className="inv-label">Business Tagline</label>
                <input
                  value={settings.tagline}
                  onChange={(e) => handleChange("tagline", e.target.value)}
                  className="inv-input"
                  placeholder="Digital Solutions"
                />
              </div>
            </div>

            <div>
              <label className="inv-label">Address</label>
              <input
                value={settings.address}
                onChange={(e) => handleChange("address", e.target.value)}
                className="inv-input"
                placeholder="Sector I-9"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="inv-label">City</label>
                <input
                  value={settings.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                  className="inv-input"
                  placeholder="Islamabad"
                />
              </div>
              <div>
                <label className="inv-label">Country</label>
                <input
                  value={settings.country}
                  onChange={(e) => handleChange("country", e.target.value)}
                  className="inv-input"
                  placeholder="Pakistan"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="inv-settings-card">
          <h3 className="inv-section-header">Contact Details</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="inv-label">Email</label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="inv-input"
                  placeholder="hello@istanyx.com"
                />
              </div>
              <div>
                <label className="inv-label">Phone</label>
                <input
                  value={settings.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="inv-input"
                  placeholder="+92 XXX XXXXXXX"
                />
              </div>
            </div>

            <div>
              <label className="inv-label">Website</label>
              <input
                value={settings.website}
                onChange={(e) => handleChange("website", e.target.value)}
                className="inv-input"
                placeholder="istanyx.vercel.app"
              />
            </div>
          </div>
        </div>

        {/* Branding */}
        <div className="inv-settings-card">
          <h3 className="inv-section-header">Branding</h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="inv-label">Company Logo</label>
              <div className="relative">
                {settings.logoUrl ? (
                  <div className="relative group">
                    <img
                      src={settings.logoUrl}
                      alt="Logo"
                      className="h-16 w-auto rounded-lg border border-white/10"
                    />
                    <button
                      type="button"
                      onClick={() => handleChange("logoUrl", "")}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-500/80 rounded-full flex items-center justify-center text-white text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center gap-2 px-4 py-3 rounded-lg border border-dashed border-white/15 text-frost-white/40 text-[11px] cursor-pointer hover:border-[#2baa7a]/30 hover:text-frost-white/60 transition-colors duration-200">
                    <Upload size={14} />
                    Upload Logo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload("logoUrl", e)}
                    />
                  </label>
                )}
              </div>
            </div>

            <div>
              <label className="inv-label">Signature Image</label>
              <div className="relative">
                {settings.signatureUrl ? (
                  <div className="relative group">
                    <img
                      src={settings.signatureUrl}
                      alt="Signature"
                      className="h-16 w-auto rounded-lg border border-white/10"
                    />
                    <button
                      type="button"
                      onClick={() => handleChange("signatureUrl", "")}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-500/80 rounded-full flex items-center justify-center text-white text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center gap-2 px-4 py-3 rounded-lg border border-dashed border-white/15 text-frost-white/40 text-[11px] cursor-pointer hover:border-[#2baa7a]/30 hover:text-frost-white/60 transition-colors duration-200">
                    <Upload size={14} />
                    Upload Signature
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload("signatureUrl", e)}
                    />
                  </label>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          className="w-full py-3 rounded-xl font-heading font-bold text-sm tracking-[0.15em] uppercase transition-all duration-500 flex items-center justify-center gap-2 border"
          style={{
            background: saved
              ? "rgba(43, 170, 122, 0.2)"
              : "linear-gradient(135deg, rgba(15, 61, 52, 0.8), rgba(43, 170, 122, 0.4))",
            borderColor: saved
              ? "rgba(43, 170, 122, 0.4)"
              : "rgba(15, 61, 52, 0.5)",
            color: saved ? "#2BAA7A" : "#F5F1E8",
          }}
        >
          {saved ? (
            <>
              <Check size={16} /> Saved
            </>
          ) : (
            <>
              <Save size={16} /> Save Settings
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
