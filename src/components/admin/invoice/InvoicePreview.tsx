"use client";

import { useFormContext } from "react-hook-form";
import type { InvoiceFormData } from "@/lib/invoice/schemas";
import type { Currency, WatermarkType } from "@/lib/invoice/types";
import { CURRENCY_CONFIG, STATUS_CONFIG } from "@/lib/invoice/types";
import { formatCurrency, formatDate, calculateTotals } from "@/lib/invoice/utils";
import { getCompanySettings } from "@/lib/invoice/store";
import { useEffect, useState } from "react";
import type { CompanyInfo } from "@/lib/invoice/types";
import { DEFAULT_COMPANY_INFO } from "@/lib/invoice/types";

const SCALE = 0.58;
const PW = 595;
const PH = 842;

export function InvoicePreview() {
  const { watch } = useFormContext<InvoiceFormData>();
  const formData = watch();
  const [company, setCompany] = useState<CompanyInfo>(DEFAULT_COMPANY_INFO);

  useEffect(() => {
    setCompany(getCompanySettings());
  }, []);

  const currency = formData.currency as Currency;
  const sym = CURRENCY_CONFIG[currency]?.symbol || "$";
  const items = formData.items || [];
  const totals = calculateTotals(
    items.map((i) => ({
      ...i,
      quantity: Number(i.quantity) || 0,
      unitPrice: Number(i.unitPrice) || 0,
      total: (Number(i.quantity) || 0) * (Number(i.unitPrice) || 0),
    })),
    Number(formData.discountAmount) || 0,
    Number(formData.discountPercent) || 0,
    formData.taxEnabled || false,
    Number(formData.taxRate) || 0,
    "amount"
  );

  const watermark = formData.watermark as WatermarkType;
  const statusCfg = STATUS_CONFIG[formData.status] || STATUS_CONFIG.draft;

  // Dynamic font scaling based on number of items
  const itemCount = items.filter((i) => i.name || i.unitPrice).length;
  const fontScale = itemCount > 5 ? 0.85 : itemCount > 4 ? 0.9 : 1;

  return (
    <div className="sticky top-20">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] text-frost-white/30 tracking-wider uppercase">
          Live Preview
        </span>
        <span className="text-[10px] text-frost-white/20">
          Updates as you type
        </span>
      </div>

      <div
        className="overflow-hidden rounded-lg"
        style={{
          width: `${Math.round(PW * SCALE)}px`,
          height: `${Math.round(PH * SCALE)}px`,
          boxShadow:
            "0 4px 40px rgba(0,0,0,0.4), 0 0 1px rgba(43, 170, 122, 0.15)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            width: `${PW}px`,
            height: `${PH}px`,
            transform: `scale(${SCALE})`,
            transformOrigin: "top left",
            background: "#fff",
            fontFamily: "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif",
            padding: "36px 40px",
            display: "flex",
            flexDirection: "column",
            position: "relative",
            overflow: "hidden",
            fontSize: `${fontScale * 100}%`,
          }}
        >
          {/* Emerald top bar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "3px",
              background:
                "linear-gradient(90deg, #081A17, #0F3D34, #2BAA7A, #0F3D34, #081A17)",
            }}
          />

          {/* Watermark */}
          {watermark !== "none" && (
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%) rotate(-35deg)",
                fontSize: "72px",
                fontWeight: 900,
                color:
                  watermark === "paid"
                    ? "rgba(43, 170, 122, 0.07)"
                    : watermark === "overdue"
                      ? "rgba(239, 68, 68, 0.07)"
                      : "rgba(156, 163, 175, 0.07)",
                letterSpacing: "0.15em",
                whiteSpace: "nowrap",
                pointerEvents: "none",
                userSelect: "none",
                textTransform: "uppercase",
              }}
            >
              {watermark}
            </div>
          )}

          {/* Faint INVOICE watermark */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              right: "15px",
              transform: "translateY(-50%) rotate(-28deg)",
              fontSize: "80px",
              fontWeight: 900,
              color: "rgba(15, 61, 52, 0.035)",
              letterSpacing: "0.1em",
              whiteSpace: "nowrap",
              pointerEvents: "none",
              userSelect: "none",
            }}
          >
            INVOICE
          </div>

          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "22px",
              paddingTop: "6px",
            }}
          >
            {/* Company */}
            <div>
              {formData.visibleFields?.companyName !== false && (
                <div
                  style={{
                    fontSize: "17px",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    color: "#0a0a14",
                  }}
                >
                  {company.name.toUpperCase() || "ISTANYX"}
                </div>
              )}
              {formData.visibleFields?.companyTagline !== false && company.tagline && (
                <div
                  style={{
                    fontSize: "6.5px",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "#2BAA7A",
                    marginTop: "1px",
                  }}
                >
                  {company.tagline}
                </div>
              )}
            </div>

            {/* Invoice Title */}
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontSize: "26px",
                  fontWeight: 300,
                  letterSpacing: "0.18em",
                  color: "#0F3D34",
                  textTransform: "uppercase",
                  lineHeight: 1,
                }}
              >
                Invoice
              </div>
              {formData.visibleFields?.number !== false && (
                <div
                  style={{
                    fontSize: "8px",
                    color: "#999",
                    letterSpacing: "0.08em",
                    marginTop: "2px",
                  }}
                >
                  {formData.number || "IST-2026-001"}
                </div>
              )}
            </div>
          </div>

          {/* Emerald divider */}
          <div
            style={{
              height: "0.7px",
              background:
                "linear-gradient(90deg, #0F3D34, rgba(15,61,52,0.1))",
              marginBottom: "16px",
            }}
          />

          {/* From / To / Details */}
          <div
            style={{
              display: "flex",
              gap: "16px",
              marginBottom: "16px",
            }}
          >
            {/* From */}
            {(formData.visibleFields?.companyName !== false ||
              formData.visibleFields?.companyAddress !== false ||
              formData.visibleFields?.companyEmail !== false ||
              formData.visibleFields?.companyWebsite !== false) && (
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: "6px",
                    letterSpacing: "0.32em",
                    textTransform: "uppercase",
                    color: "#0F3D34",
                    fontWeight: 600,
                    marginBottom: "4px",
                  }}
                >
                  From
                </div>
                {formData.visibleFields?.companyName !== false && (
                  <div
                    style={{
                      fontSize: "9.5px",
                      fontWeight: 600,
                      color: "#0a0a14",
                      marginBottom: "2px",
                    }}
                  >
                    {company.name || "Istanyx"}
                  </div>
                )}
                <div
                  style={{
                    fontSize: "7.5px",
                    color: "#666",
                    lineHeight: 1.6,
                  }}
                >
                  {formData.visibleFields?.companyAddress !== false && (
                    <>
                      {[company.address, company.city].filter(Boolean).join(", ")}
                      {(company.address || company.city) && <br />}
                      {company.country}
                      {company.country && <br />}
                    </>
                  )}
                  {formData.visibleFields?.companyEmail !== false && company.email && (
                    <>
                      {company.email}
                      <br />
                    </>
                  )}
                  {formData.visibleFields?.companyWebsite !== false && company.website && (
                    <>{company.website}</>
                  )}
                </div>
              </div>
            )}

            {/* Billed To */}
            {(formData.visibleFields?.clientName !== false ||
              formData.visibleFields?.clientCompany !== false ||
              formData.visibleFields?.clientAddress !== false ||
              formData.visibleFields?.clientEmail !== false ||
              formData.visibleFields?.clientPhone !== false) && (
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: "6px",
                    letterSpacing: "0.32em",
                    textTransform: "uppercase",
                    color: "#0F3D34",
                    fontWeight: 600,
                    marginBottom: "4px",
                  }}
                >
                  Billed To
                </div>
                {formData.visibleFields?.clientName !== false && formData.clientInfo?.name && (
                  <div
                    style={{
                      fontSize: "9.5px",
                      fontWeight: 600,
                      color: "#0a0a14",
                      marginBottom: "2px",
                    }}
                  >
                    {formData.clientInfo.name}
                  </div>
                )}
                <div style={{ fontSize: "7.5px", color: "#666", lineHeight: 1.6 }}>
                  {[
                    formData.visibleFields?.clientCompany !== false && formData.clientInfo?.company,
                    formData.visibleFields?.clientAddress !== false &&
                      [formData.clientInfo?.address, formData.clientInfo?.city, formData.clientInfo?.state]
                        .filter(Boolean)
                        .join(", "),
                    formData.visibleFields?.clientAddress !== false && formData.clientInfo?.country,
                    formData.visibleFields?.clientEmail !== false && formData.clientInfo?.email,
                    formData.visibleFields?.clientPhone !== false && formData.clientInfo?.phone,
                  ]
                    .filter(Boolean)
                    .map((line, i) => (
                      <span key={i}>
                        {line}
                        <br />
                      </span>
                    ))}
                  {!formData.clientInfo?.name && formData.visibleFields?.clientName !== false && (
                    <span style={{ color: "#ccc", fontStyle: "italic" }}>
                      Client details appear here
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Details */}
            {(formData.visibleFields?.number !== false ||
              formData.visibleFields?.issueDate !== false ||
              formData.visibleFields?.dueDate !== false ||
              formData.visibleFields?.status !== false) && (
              <div style={{ minWidth: "120px" }}>
                <div
                  style={{
                    fontSize: "6px",
                    letterSpacing: "0.32em",
                    textTransform: "uppercase",
                    color: "#0F3D34",
                    fontWeight: 600,
                    marginBottom: "4px",
                  }}
                >
                  Details
                </div>
                <table
                  style={{
                    fontSize: "7px",
                    color: "#666",
                    width: "100%",
                    borderCollapse: "collapse",
                  }}
                >
                  <tbody>
                    {[
                      formData.visibleFields?.number !== false && ["Invoice No", formData.number],
                      formData.visibleFields?.issueDate !== false && ["Issue Date", formatDate(formData.issueDate)],
                      formData.visibleFields?.dueDate !== false && ["Due Date", formatDate(formData.dueDate)],
                      formData.visibleFields?.status !== false && ["Status", statusCfg.label],
                    ]
                      .filter((x): x is [string, string] => !!x)
                      .map(([k, v]) => (
                        <tr key={k}>
                          <td style={{ padding: "1.5px 0", color: "#aaa" }}>{k}</td>
                          <td
                            style={{
                              padding: "1.5px 0",
                              textAlign: "right",
                              fontWeight: 500,
                              color: "#0a0a14",
                            }}
                          >
                            {v}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Divider */}
          <div
            style={{ height: "0.5px", background: "#e8e8e8", marginBottom: "12px" }}
          />

          {/* Services Table */}
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginBottom: "12px",
            }}
          >
            <thead>
              <tr style={{ background: "#0a0a14" }}>
                {[
                  ["Service", "left", "35%"],
                  ["Description", "left", "25%"],
                  ["Qty", "right", "10%"],
                  ["Unit Price", "right", "15%"],
                  ["Amount", "right", "15%"],
                ].map(([h, a, w]) => (
                  <th
                    key={h}
                    style={{
                      padding: "6px 8px",
                      fontSize: "6px",
                      fontWeight: 600,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#2BAA7A",
                      textAlign: a as "left" | "right",
                      width: w,
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items
                .filter((item) => item.name || item.unitPrice)
                .map((item, idx) => {
                  const qty = Number(item.quantity) || 1;
                  const price = Number(item.unitPrice) || 0;
                  const amt = qty * price;
                  return (
                    <tr
                      key={item.id || idx}
                      style={{
                        borderBottom: "0.5px solid #f0f0f0",
                        background: idx % 2 === 1 ? "#fafafa" : "#fff",
                      }}
                    >
                      <td
                        style={{
                          padding: "5px 8px",
                          fontSize: "8px",
                          color: "#0a0a14",
                          fontWeight: 500,
                        }}
                      >
                        {item.name || `Service ${idx + 1}`}
                      </td>
                      <td
                        style={{
                          padding: "5px 8px",
                          fontSize: "7px",
                          color: "#888",
                        }}
                      >
                        {item.description || ""}
                      </td>
                      <td
                        style={{
                          padding: "5px 8px",
                          fontSize: "8px",
                          color: "#666",
                          textAlign: "right",
                        }}
                      >
                        {qty}
                      </td>
                      <td
                        style={{
                          padding: "5px 8px",
                          fontSize: "8px",
                          color: "#666",
                          textAlign: "right",
                        }}
                      >
                        {formatCurrency(price, currency)}
                      </td>
                      <td
                        style={{
                          padding: "5px 8px",
                          fontSize: "8px",
                          color: "#0a0a14",
                          fontWeight: 600,
                          textAlign: "right",
                        }}
                      >
                        {formatCurrency(amt, currency)}
                      </td>
                    </tr>
                  );
                })}
              {items.filter((i) => i.name || i.unitPrice).length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    style={{
                      padding: "16px 8px",
                      fontSize: "8px",
                      color: "#ccc",
                      textAlign: "center",
                      fontStyle: "italic",
                    }}
                  >
                    Services will appear here
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Totals */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginBottom: "12px",
            }}
          >
            <div style={{ minWidth: "165px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "4px 0",
                  fontSize: "8px",
                  color: "#555",
                  borderBottom: "0.5px solid #f0f0f0",
                }}
              >
                <span>Subtotal</span>
                <span style={{ fontWeight: 500 }}>
                  {formatCurrency(totals.subtotal, currency)}
                </span>
              </div>

              {totals.discountAmount > 0 && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "4px 0",
                    fontSize: "8px",
                    color: "#2a7a4a",
                    borderBottom: "0.5px solid #f0f0f0",
                  }}
                >
                  <span>
                    Discount ({totals.discountPercent.toFixed(1)}%)
                  </span>
                  <span style={{ fontWeight: 500 }}>
                    −{formatCurrency(totals.discountAmount, currency)}
                  </span>
                </div>
              )}

              {formData.taxEnabled && totals.taxAmount > 0 && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "4px 0",
                    fontSize: "8px",
                    color: "#555",
                    borderBottom: "0.5px solid #f0f0f0",
                  }}
                >
                  <span>Tax ({formData.taxRate}%)</span>
                  <span style={{ fontWeight: 500 }}>
                    {formatCurrency(totals.taxAmount, currency)}
                  </span>
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "7px 10px",
                  marginTop: "4px",
                  fontSize: "10px",
                  fontWeight: 700,
                  background: "#0F3D34",
                  color: "#fff",
                }}
              >
                <span>TOTAL DUE</span>
                <span>{formatCurrency(totals.grandTotal, currency)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {formData.visibleFields?.notes !== false && formData.notes && (
            <div style={{ marginBottom: "10px" }}>
              <div
                style={{
                  fontSize: "6px",
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  color: "#0F3D34",
                  fontWeight: 600,
                  marginBottom: "4px",
                }}
              >
                Notes & Terms
              </div>
              <div
                style={{
                  fontSize: "7.5px",
                  color: "#555",
                  lineHeight: 1.55,
                  padding: "6px 8px",
                  borderLeft: "2px solid rgba(15, 61, 52, 0.35)",
                  background: "#f4fcf9",
                }}
              >
                {formData.notes}
              </div>
            </div>
          )}

          {/* Signature / Founder section */}
          {formData.visibleFields?.signature !== false && (
            <div
              style={{
                marginTop: "14px",
                paddingTop: "8px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                marginBottom: "10px",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "9px",
                    fontWeight: "bold",
                    color: "#0a0a14",
                    marginBottom: "1px",
                  }}
                >
                  Muhammad Eesa Khan
                </div>
                <div style={{ fontSize: "7px", color: "#999" }}>
                  Founder, {company.name || "Istanyx"}
                </div>
                <div style={{ fontSize: "6.5px", color: "#bbb", marginTop: "2px" }}>
                  Web Development • Branding • SEO
                </div>
              </div>
              {formData.visibleFields?.companyWebsite !== false && company.website && (
                <div style={{ fontSize: "7px", color: "#bbb" }}>
                  {company.website}
                </div>
              )}
            </div>
          )}

          {/* Footer */}
          {formData.visibleFields?.footer !== false && (
            <div
              style={{
                marginTop: "auto",
                paddingTop: "10px",
                borderTop: "0.5px solid #e8e8e8",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
              }}
            >
              <div style={{ fontSize: "7px", color: "#bbb", lineHeight: 1.6 }}>
                Thank you for your business.
                {formData.visibleFields?.dueDate !== false && (
                  <> Payment due by {formatDate(formData.dueDate)}.</>
                )}
                {((formData.visibleFields?.companyEmail !== false && company.email) ||
                  (formData.visibleFields?.companyWebsite !== false && company.website)) && (
                  <>
                    <br />
                    Questions? {[
                      formData.visibleFields?.companyEmail !== false && company.email,
                      formData.visibleFields?.companyWebsite !== false && company.website,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </>
                )}
              </div>
              <div style={{ textAlign: "right" }}>
                {formData.visibleFields?.companyName !== false && (
                  <div
                    style={{
                      fontSize: "8px",
                      fontWeight: 700,
                      letterSpacing: "0.2em",
                      color: "#0F3D34",
                    }}
                  >
                    {company.name?.toUpperCase() || "ISTANYX"}
                  </div>
                )}
                {formData.visibleFields?.number !== false && (
                  <div style={{ fontSize: "6.5px", color: "#bbb" }}>
                    {formData.number}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
