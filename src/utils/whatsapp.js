export const DEFAULT_WHATSAPP_PHONE = "917061879129";
export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Vishal, I would like to order fresh milk. Please Reply";

/**
 * Builds a wa.me deep link that opens WhatsApp with a pre-filled message.
 */
export function buildWhatsAppUrl(
  phone = DEFAULT_WHATSAPP_PHONE,
  message = DEFAULT_WHATSAPP_MESSAGE
) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
