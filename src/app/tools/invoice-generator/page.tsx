"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams, useRouter } from "next/navigation";
import { FileText, History, Settings, Save, Plus } from "lucide-react";
import dynamic from "next/dynamic";

import { invoiceFormSchema, type InvoiceFormData } from "@/lib/invoice/schemas";
import type { Invoice, Currency } from "@/lib/invoice/types";
import { getCompanySettings, saveInvoice, saveClient, getNextInvoiceNumber } from "@/lib/invoice/store";
import { todayString, dueDateString, calculateTotals, createEmptyItem } from "@/lib/invoice/utils";
import { InvoiceDetailsSection } from "@/components/admin/invoice/InvoiceDetailsSection";
import { ClientSection } from "@/components/admin/invoice/ClientSection";
import { ServicesSection } from "@/components/admin/invoice/ServicesSection";
import { CalculationsSection } from "@/components/admin/invoice/CalculationsSection";
import { NotesSection } from "@/components/admin/invoice/NotesSection";
import { InvoicePreview } from "@/components/admin/invoice/InvoicePreview";
import { CompanySettingsForm } from "@/components/admin/invoice/CompanySettingsForm";
import { InvoiceHistory } from "@/components/admin/invoice/InvoiceHistory";

// Dynamic import for PDF actions (uses @react-pdf/renderer which needs client-only)
const PDFActions = dynamic(
  () => import("@/components/admin/invoice/PDFActions").then((m) => m.PDFActions),
  { ssr: false, loading: () => <div className="h-9" /> }
);

type Tab = "new" | "history" | "settings";

function InvoiceGeneratorContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tabParam = searchParams.get("tab") as Tab | null;
  const [activeTab, setActiveTab] = useState<Tab>(tabParam || "new");
  const [saved, setSaved] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Initialize form
  const methods = useForm<InvoiceFormData>({
    resolver: zodResolver(invoiceFormSchema),
    defaultValues: {
      number: "",
      issueDate: todayString(),
      dueDate: dueDateString(),
      currency: "AUD",
      status: "draft",
      watermark: "none",
      clientInfo: {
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
      },
      items: [createEmptyItem()],
      discountAmount: 0,
      discountPercent: 0,
      taxEnabled: false,
      taxRate: 0,
      notes: "Thank you for choosing Istanyx. It was a pleasure working with you.",
      visibleFields: {
        companyName: true,
        companyTagline: true,
        companyAddress: true,
        companyEmail: true,
        companyWebsite: true,
        clientName: true,
        clientCompany: true,
        clientAddress: true,
        clientEmail: true,
        clientPhone: true,
        number: true,
        issueDate: true,
        dueDate: true,
        status: true,
        notes: true,
        signature: true,
        footer: true,
      },
    },
  });

  // Initialize invoice number from localStorage on mount
  useEffect(() => {
    if (!editingId) {
      methods.setValue("number", getNextInvoiceNumber());
    }
  }, [editingId, methods]);

  // Sync tab with URL
  useEffect(() => {
    if (tabParam && tabParam !== activeTab) {
      setActiveTab(tabParam);
    }
  }, [tabParam, activeTab]);

  const switchTab = (tab: Tab) => {
    setActiveTab(tab);
    if (tab === "new") {
      router.push("/tools/invoice-generator");
    } else {
      router.push(`/tools/invoice-generator?tab=${tab}`);
    }
  };

  // Build Invoice object from form data
  const buildInvoice = useCallback(
    (data: InvoiceFormData): Invoice => {
      const company = getCompanySettings();
      const items = data.items.map((item) => ({
        ...item,
        quantity: Number(item.quantity) || 0,
        unitPrice: Number(item.unitPrice) || 0,
        total: (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0),
      }));

      const totals = calculateTotals(
        items,
        Number(data.discountAmount) || 0,
        Number(data.discountPercent) || 0,
        data.taxEnabled,
        Number(data.taxRate) || 0,
        "amount"
      );

      return {
        id: editingId || crypto.randomUUID(),
        number: data.number,
        issueDate: data.issueDate,
        dueDate: data.dueDate,
        currency: data.currency as Currency,
        status: data.status,
        watermark: data.watermark,
        companyInfo: company,
        clientInfo: data.clientInfo,
        items,
        subtotal: totals.subtotal,
        discountAmount: totals.discountAmount,
        discountPercent: totals.discountPercent,
        taxEnabled: data.taxEnabled,
        taxRate: Number(data.taxRate) || 0,
        taxAmount: totals.taxAmount,
        grandTotal: totals.grandTotal,
        notes: data.notes,
        visibleFields: data.visibleFields,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    },
    [editingId]
  );

  const handleSave = useCallback(() => {
    const data = methods.getValues();
    const invoice = buildInvoice(data);
    saveInvoice(invoice);

    // Save client if they have a name
    if (data.clientInfo.name) {
      saveClient(data.clientInfo);
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }, [methods, buildInvoice]);

  const handleEdit = useCallback(
    (invoice: Invoice) => {
      setEditingId(invoice.id);
      methods.reset({
        number: invoice.number,
        issueDate: invoice.issueDate,
        dueDate: invoice.dueDate,
        currency: invoice.currency,
        status: invoice.status,
        watermark: invoice.watermark,
        clientInfo: invoice.clientInfo,
        items: invoice.items,
        discountAmount: invoice.discountAmount,
        discountPercent: invoice.discountPercent,
        taxEnabled: invoice.taxEnabled,
        taxRate: invoice.taxRate,
        notes: invoice.notes,
        visibleFields: invoice.visibleFields || {
          companyName: true,
          companyTagline: true,
          companyAddress: true,
          companyEmail: true,
          companyWebsite: true,
          clientName: true,
          clientCompany: true,
          clientAddress: true,
          clientEmail: true,
          clientPhone: true,
          number: true,
          issueDate: true,
          dueDate: true,
          status: true,
          notes: true,
          signature: true,
          footer: true,
        },
      });
      switchTab("new");
    },
    [methods]
  );

  const handleNewInvoice = useCallback(() => {
    setEditingId(null);
    methods.reset({
      number: getNextInvoiceNumber(),
      issueDate: todayString(),
      dueDate: dueDateString(),
      currency: "AUD",
      status: "draft",
      watermark: "none",
      clientInfo: {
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
      },
      items: [createEmptyItem()],
      discountAmount: 0,
      discountPercent: 0,
      taxEnabled: false,
      taxRate: 0,
      notes: "Thank you for choosing Istanyx. It was a pleasure working with you.",
      visibleFields: {
        companyName: true,
        companyTagline: true,
        companyAddress: true,
        companyEmail: true,
        companyWebsite: true,
        clientName: true,
        clientCompany: true,
        clientAddress: true,
        clientEmail: true,
        clientPhone: true,
        number: true,
        issueDate: true,
        dueDate: true,
        status: true,
        notes: true,
        signature: true,
        footer: true,
      },
    });
  }, [methods]);

  // Watch for live preview
  const formValues = methods.watch();
  const currentInvoice = buildInvoice(formValues);

  const tabs = [
    { id: "new" as Tab, label: "New Invoice", icon: FileText },
    { id: "history" as Tab, label: "History", icon: History },
    { id: "settings" as Tab, label: "Settings", icon: Settings },
  ];

  return (
    <main className="relative min-h-screen bg-obsidian pt-28 pb-20 overflow-x-hidden">
      <div className="px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
        {/* Tab Bar */}
        <div className="flex items-center gap-1 mb-8 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06] max-w-md">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-[11px] font-medium tracking-[0.1em] uppercase transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-[#2baa7a]/10 text-[#2baa7a] border border-[#2baa7a]/20"
                  : "text-frost-white/40 border border-transparent"
              }`}
            >
              <tab.icon size={13} />
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "new" && (
            <motion.div
              key="new"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {/* Top Actions */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <h1 className="text-lg font-heading font-bold text-frost-white/90 tracking-wide">
                    {editingId ? "Edit Invoice" : "New Invoice"}
                  </h1>
                  {editingId && (
                    <button
                      onClick={handleNewInvoice}
                      className="flex items-center gap-1.5 text-[10px] text-[#2baa7a]/60 hover:text-[#2baa7a] tracking-wider uppercase transition-colors duration-200"
                    >
                      <Plus size={12} />
                      New
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <PDFActions invoice={currentInvoice} />
                  <button
                    onClick={handleSave}
                    className="inv-action-btn inv-action-btn-save"
                  >
                    {saved ? (
                      <>
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="text-emerald-400"
                        >
                          ✓
                        </motion.span>
                        Saved
                      </>
                    ) : (
                      <>
                        <Save size={14} />
                        Save
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Main Grid: Form + Preview */}
              <FormProvider {...methods}>
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
                  {/* Left: Form */}
                  <div className="space-y-5">
                    <div className="inv-form-card">
                      <InvoiceDetailsSection />
                    </div>

                    <div className="inv-form-card">
                      <ClientSection />
                    </div>

                    <div className="inv-form-card">
                      <ServicesSection />
                    </div>

                    <div className="inv-form-card">
                      <CalculationsSection />
                    </div>

                    <div className="inv-form-card">
                      <NotesSection />
                    </div>
                  </div>

                  {/* Right: Preview */}
                  <div className="hidden lg:block">
                    <InvoicePreview />
                  </div>
                </div>
              </FormProvider>
            </motion.div>
          )}

          {activeTab === "history" && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <InvoiceHistory
                onEdit={handleEdit}
                onView={(inv) => {
                  handleEdit(inv);
                }}
              />
            </motion.div>
          )}

          {activeTab === "settings" && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <CompanySettingsForm />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

export default function InvoiceGeneratorPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-frost-white/30 text-sm tracking-wider">
            Loading...
          </div>
        </div>
      }
    >
      <InvoiceGeneratorContent />
    </Suspense>
  );
}
