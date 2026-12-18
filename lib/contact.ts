export const WHATSAPP_NUMBER = "6285294013457"
export const EMAIL_ADDRESS = "hello@lalacodestudio.my.id"

export function getWhatsAppUrl(message?: string) {
  const baseUrl = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl
}
