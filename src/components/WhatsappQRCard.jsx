import { QRCodeSVG } from "qrcode.react";
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  DEFAULT_WHATSAPP_PHONE,
} from "../utils/whatsapp";

export function WhatsAppQrCard({
  phone = DEFAULT_WHATSAPP_PHONE, // Replace with your active WhatsApp Business number if different
  message = DEFAULT_WHATSAPP_MESSAGE,
  size = 180,
}) {
  const waUrl = buildWhatsAppUrl(phone, message);

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px",
        padding: "20px",
        borderRadius: "12px",
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
        textAlign: "center",
      }}
    >
      <div style={{ padding: "8px", backgroundColor: "#ffffff" }}>
        <QRCodeSVG value={waUrl} size={size} level="M" />
      </div>

      <p style={{ margin: 0, fontSize: "14px", fontWeight: 600, color: "#111827" }}>
        Scan to Order on WhatsApp
      </p>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          padding: "8px 16px",
          borderRadius: "8px",
          backgroundColor: "#25D366",
          color: "#ffffff",
          textDecoration: "none",
          fontSize: "14px",
          fontWeight: 600,
        }}
      >
        Chat on WhatsApp
      </a>
    </div>
  );
}