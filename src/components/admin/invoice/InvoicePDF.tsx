"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";
import type { Invoice } from "@/lib/invoice/types";
import { CURRENCY_CONFIG, STATUS_CONFIG } from "@/lib/invoice/types";
import { formatCurrency, formatDate } from "@/lib/invoice/utils";

// ── Styles ──
const brandGreen = "#0F3D34";
const brightGreen = "#2BAA7A";
const dark = "#0a0a14";

const s = StyleSheet.create({
  page: {
    padding: "14mm 16mm",
    fontFamily: "Helvetica",
    fontSize: 9,
    color: "#333",
    position: "relative",
  },
  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: brandGreen,
  },
  watermark: {
    position: "absolute",
    top: "40%",
    left: "15%",
    fontSize: 72,
    fontWeight: "ultrabold",
    letterSpacing: 8,
    transform: "rotate(-35deg)",
    opacity: 0.06,
  },
  bgWatermark: {
    position: "absolute",
    top: "42%",
    right: 20,
    fontSize: 72,
    fontWeight: "ultrabold",
    letterSpacing: 6,
    transform: "rotate(-28deg)",
    color: brandGreen,
    opacity: 0.035,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
    marginTop: 10,
  },
  companyName: {
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 3,
    color: dark,
  },
  companyTagline: {
    fontSize: 6.5,
    letterSpacing: 2,
    color: brightGreen,
    marginTop: 1,
    textTransform: "uppercase",
  },
  invoiceTitle: {
    fontSize: 28,
    fontWeight: "light",
    letterSpacing: 5,
    color: brandGreen,
    textTransform: "uppercase",
  },
  invoiceNum: {
    fontSize: 8.5,
    color: "#999",
    letterSpacing: 1,
    marginTop: 2,
    textAlign: "right",
  },
  goldLine: {
    height: 0.7,
    backgroundColor: brandGreen,
    marginBottom: 18,
    opacity: 0.6,
  },
  threeCol: {
    flexDirection: "row",
    gap: 18,
    marginBottom: 18,
  },
  colLabel: {
    fontSize: 6.5,
    letterSpacing: 3,
    textTransform: "uppercase",
    color: brandGreen,
    fontWeight: "bold",
    marginBottom: 5,
  },
  colName: {
    fontSize: 10.5,
    fontWeight: "bold",
    color: dark,
    marginBottom: 3,
  },
  colText: {
    fontSize: 8,
    color: "#555",
    lineHeight: 1.6,
  },
  divider: {
    height: 0.5,
    backgroundColor: "#e8e8e8",
    marginBottom: 14,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: dark,
    paddingVertical: 6,
    paddingHorizontal: 2,
  },
  th: {
    fontSize: 6.5,
    fontWeight: "bold",
    letterSpacing: 2,
    textTransform: "uppercase",
    color: brightGreen,
    paddingHorizontal: 8,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 0.5,
    borderBottomColor: "#f0f0f0",
    paddingVertical: 5,
    paddingHorizontal: 2,
  },
  tableRowAlt: {
    backgroundColor: "#fafafa",
  },
  td: {
    fontSize: 8.5,
    paddingHorizontal: 8,
    color: "#333",
  },
  tdBold: {
    fontSize: 8.5,
    paddingHorizontal: 8,
    color: dark,
    fontWeight: "bold",
  },
  totalsContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 14,
    marginTop: 4,
  },
  totalsBox: {
    minWidth: 175,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
    borderBottomWidth: 0.5,
    borderBottomColor: "#f0f0f0",
  },
  totalLabel: {
    fontSize: 8.5,
    color: "#555",
  },
  totalValue: {
    fontSize: 8.5,
    fontWeight: "bold",
  },
  grandTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: "8px 12px",
    marginTop: 4,
    backgroundColor: brandGreen,
  },
  grandTotalText: {
    fontSize: 11,
    fontWeight: "ultrabold",
    color: "#ffffff",
  },
  notesLabel: {
    fontSize: 6.5,
    letterSpacing: 3,
    textTransform: "uppercase",
    color: brandGreen,
    fontWeight: "bold",
    marginBottom: 4,
  },
  notesBox: {
    fontSize: 8,
    color: "#555",
    lineHeight: 1.55,
    padding: "6px 10px",
    borderLeftWidth: 2,
    borderLeftColor: "rgba(15, 61, 52, 0.35)",
    backgroundColor: "#f4fcf9",
    marginBottom: 14,
  },
  footer: {
    marginTop: "auto",
    paddingTop: 12,
    borderTopWidth: 0.5,
    borderTopColor: "#e8e8e8",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  footerLeft: {
    fontSize: 7,
    color: "#bbb",
    lineHeight: 1.6,
  },
  footerBrand: {
    fontSize: 8,
    fontWeight: "bold",
    letterSpacing: 2,
    color: brandGreen,
    textAlign: "right",
  },
  footerNum: {
    fontSize: 7,
    color: "#bbb",
    textAlign: "right",
  },
  // Signature section
  signatureSection: {
    marginTop: 14,
    paddingTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  signatureName: {
    fontSize: 9,
    fontWeight: "bold",
    color: dark,
    marginBottom: 1,
  },
  signatureTitle: {
    fontSize: 7,
    color: "#999",
  },
  signatureServices: {
    fontSize: 6.5,
    color: "#bbb",
    marginTop: 2,
  },
});

interface InvoicePDFProps {
  invoice: Invoice;
}

export function InvoicePDF({ invoice }: InvoicePDFProps) {
  const currency = invoice.currency;
  const statusLabel = STATUS_CONFIG[invoice.status]?.label || "Draft";

  const watermarkColor =
    invoice.watermark === "paid"
      ? "#2a7a4a"
      : invoice.watermark === "overdue"
        ? "#ef4444"
        : "#9ca3af";

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {/* Gold top bar */}
        <View style={s.topBar} fixed />

        {/* Background watermark */}
        <Text style={s.bgWatermark} fixed>
          INVOICE
        </Text>

        {/* Status watermark */}
        {invoice.watermark !== "none" && (
          <Text
            style={[s.watermark, { color: watermarkColor }]}
            fixed
          >
            {invoice.watermark.toUpperCase()}
          </Text>
        )}

        {/* Header */}
        <View style={s.header}>
          <View>
            {invoice.visibleFields?.companyName !== false && (
              <Text style={s.companyName}>
                {invoice.companyInfo.name.toUpperCase()}
              </Text>
            )}
            {invoice.visibleFields?.companyTagline !== false && invoice.companyInfo.tagline && (
              <Text style={s.companyTagline}>
                {invoice.companyInfo.tagline}
              </Text>
            )}
          </View>
          <View>
            <Text style={s.invoiceTitle}>Invoice</Text>
            {invoice.visibleFields?.number !== false && (
              <Text style={s.invoiceNum}>{invoice.number}</Text>
            )}
          </View>
        </View>

        {/* Gold divider */}
        <View style={s.goldLine} />

        {/* From / To / Details */}
        <View style={s.threeCol}>
          {/* From */}
          {(invoice.visibleFields?.companyName !== false ||
            invoice.visibleFields?.companyAddress !== false ||
            invoice.visibleFields?.companyEmail !== false ||
            invoice.visibleFields?.companyWebsite !== false) && (
            <View style={{ flex: 1 }}>
              <Text style={s.colLabel}>From</Text>
              {invoice.visibleFields?.companyName !== false && (
                <Text style={s.colName}>{invoice.companyInfo.name}</Text>
              )}
              <Text style={s.colText}>
                {invoice.visibleFields?.companyAddress !== false && (
                  <>
                    {[invoice.companyInfo.address, invoice.companyInfo.city]
                      .filter(Boolean)
                      .join(", ")}
                    {"\n"}
                    {invoice.companyInfo.country}
                    {"\n"}
                  </>
                )}
                {invoice.visibleFields?.companyEmail !== false && invoice.companyInfo.email && (
                  <>
                    {invoice.companyInfo.email}
                    {"\n"}
                  </>
                )}
                {invoice.visibleFields?.companyWebsite !== false && invoice.companyInfo.website && (
                  <>{invoice.companyInfo.website}</>
                )}
              </Text>
            </View>
          )}

          {/* Billed To */}
          {(invoice.visibleFields?.clientName !== false ||
            invoice.visibleFields?.clientCompany !== false ||
            invoice.visibleFields?.clientAddress !== false ||
            invoice.visibleFields?.clientEmail !== false ||
            invoice.visibleFields?.clientPhone !== false) && (
            <View style={{ flex: 1 }}>
              <Text style={s.colLabel}>Billed To</Text>
              {invoice.visibleFields?.clientName !== false && invoice.clientInfo.name && (
                <Text style={s.colName}>{invoice.clientInfo.name}</Text>
              )}
              <Text style={s.colText}>
                {[
                  invoice.visibleFields?.clientCompany !== false && invoice.clientInfo.company,
                  invoice.visibleFields?.clientAddress !== false &&
                    [invoice.clientInfo.address, invoice.clientInfo.city]
                      .filter(Boolean)
                      .join(", "),
                  invoice.visibleFields?.clientAddress !== false && invoice.clientInfo.state,
                  invoice.visibleFields?.clientAddress !== false && invoice.clientInfo.country,
                  invoice.visibleFields?.clientEmail !== false && invoice.clientInfo.email,
                  invoice.visibleFields?.clientPhone !== false && invoice.clientInfo.phone,
                ]
                  .filter(Boolean)
                  .join("\n")}
              </Text>
            </View>
          )}

          {/* Details */}
          {(invoice.visibleFields?.number !== false ||
            invoice.visibleFields?.issueDate !== false ||
            invoice.visibleFields?.dueDate !== false ||
            invoice.visibleFields?.status !== false) && (
            <View style={{ minWidth: 130 }}>
              <Text style={s.colLabel}>Details</Text>
              {[
                invoice.visibleFields?.number !== false && ["Invoice No", invoice.number],
                invoice.visibleFields?.issueDate !== false && ["Issue Date", formatDate(invoice.issueDate)],
                invoice.visibleFields?.dueDate !== false && ["Due Date", formatDate(invoice.dueDate)],
                invoice.visibleFields?.status !== false && ["Status", statusLabel],
              ]
                .filter((x): x is [string, string] => !!x)
                .map(([label, value]) => (
                  <View
                    key={label as string}
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      paddingVertical: 1.5,
                    }}
                  >
                    <Text style={{ fontSize: 7.5, color: "#aaa" }}>{label as string}</Text>
                    <Text
                      style={{ fontSize: 7.5, fontWeight: "bold", color: dark }}
                    >
                      {value as string}
                    </Text>
                  </View>
                ))}
            </View>
          )}
        </View>

        {/* Divider */}
        <View style={s.divider} />

        {/* Services Table */}
        <View style={s.tableHeader}>
          <Text style={[s.th, { width: "35%" }]}>Service</Text>
          <Text style={[s.th, { width: "25%" }]}>Description</Text>
          <Text style={[s.th, { width: "10%", textAlign: "right" }]}>
            Qty
          </Text>
          <Text style={[s.th, { width: "15%", textAlign: "right" }]}>
            Unit Price
          </Text>
          <Text style={[s.th, { width: "15%", textAlign: "right" }]}>
            Amount
          </Text>
        </View>

        {invoice.items.map((item, idx) => (
          <View
            key={item.id}
            style={[
              s.tableRow,
              idx % 2 === 1 ? s.tableRowAlt : {},
            ]}
          >
            <Text style={[s.tdBold, { width: "35%" }]}>
              {item.name || `Service ${idx + 1}`}
            </Text>
            <Text
              style={[s.td, { width: "25%", fontSize: 7.5, color: "#888" }]}
            >
              {item.description}
            </Text>
            <Text style={[s.td, { width: "10%", textAlign: "right" }]}>
              {item.quantity}
            </Text>
            <Text style={[s.td, { width: "15%", textAlign: "right" }]}>
              {formatCurrency(item.unitPrice, currency)}
            </Text>
            <Text style={[s.tdBold, { width: "15%", textAlign: "right" }]}>
              {formatCurrency(item.total, currency)}
            </Text>
          </View>
        ))}

        {/* Totals */}
        <View style={s.totalsContainer}>
          <View style={s.totalsBox}>
            <View style={s.totalRow}>
              <Text style={s.totalLabel}>Subtotal</Text>
              <Text style={s.totalValue}>
                {formatCurrency(invoice.subtotal, currency)}
              </Text>
            </View>

            {invoice.discountAmount > 0 && (
              <View style={s.totalRow}>
                <Text style={[s.totalLabel, { color: "#2a7a4a" }]}>
                  Discount ({invoice.discountPercent.toFixed(1)}%)
                </Text>
                <Text style={[s.totalValue, { color: "#2a7a4a" }]}>
                  −{formatCurrency(invoice.discountAmount, currency)}
                </Text>
              </View>
            )}

            {invoice.taxEnabled && invoice.taxAmount > 0 && (
              <View style={s.totalRow}>
                <Text style={s.totalLabel}>Tax ({invoice.taxRate}%)</Text>
                <Text style={s.totalValue}>
                  {formatCurrency(invoice.taxAmount, currency)}
                </Text>
              </View>
            )}

            <View style={s.grandTotalRow}>
              <Text style={s.grandTotalText}>TOTAL DUE</Text>
              <Text style={s.grandTotalText}>
                {formatCurrency(invoice.grandTotal, currency)}
              </Text>
            </View>
          </View>
        </View>

        {/* Notes */}
        {invoice.visibleFields?.notes !== false && invoice.notes && (
          <View>
            <Text style={s.notesLabel}>Notes & Terms</Text>
            <View style={s.notesBox}>
              <Text>{invoice.notes}</Text>
            </View>
          </View>
        )}

        {/* Signature / Founder section */}
        {invoice.visibleFields?.signature !== false && (
          <View style={s.signatureSection}>
            <View>
              <Text style={s.signatureName}>Muhammad Eesa Khan</Text>
              <Text style={s.signatureTitle}>
                Founder, {invoice.companyInfo.name}
              </Text>
              <Text style={s.signatureServices}>
                Web Development • Branding • SEO
              </Text>
            </View>
            {invoice.visibleFields?.companyWebsite !== false && invoice.companyInfo.website && (
              <Text style={{ fontSize: 7, color: "#bbb" }}>
                {invoice.companyInfo.website}
              </Text>
            )}
          </View>
        )}

        {/* Footer */}
        {invoice.visibleFields?.footer !== false && (
          <View style={s.footer}>
            <View>
              <Text style={s.footerLeft}>
                Thank you for your business.
                {invoice.visibleFields?.dueDate !== false && (
                  <> Payment due by {formatDate(invoice.dueDate)}.</>
                )}
              </Text>
              {((invoice.visibleFields?.companyEmail !== false && invoice.companyInfo.email) ||
                (invoice.visibleFields?.companyWebsite !== false && invoice.companyInfo.website)) && (
                <Text style={s.footerLeft}>
                  Questions? {[
                    invoice.visibleFields?.companyEmail !== false && invoice.companyInfo.email,
                    invoice.visibleFields?.companyWebsite !== false && invoice.companyInfo.website
                  ].filter(Boolean).join(" · ")}
                </Text>
              )}
            </View>
            <View>
              {invoice.visibleFields?.companyName !== false && (
                <Text style={s.footerBrand}>
                  {invoice.companyInfo.name.toUpperCase()}
                </Text>
              )}
              {invoice.visibleFields?.number !== false && (
                <Text style={s.footerNum}>{invoice.number}</Text>
              )}
            </View>
          </View>
        )}
      </Page>
    </Document>
  );
}
