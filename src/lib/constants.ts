export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://jyotish-guru.vercel.app"
).replace(/\/+$/, "");

export const BRAND_NAME = "Acharya Ravindra - Astro Vedam";
export const ACHARYA_NAME = "Acharya Shri Ravindra Shukla Shastri";
export const BASE_LOCATION = "Ayodhya Dham, Uttar Pradesh, India";

export const CONTACT_PHONE_DISPLAY = "+91 80091 24454";
export const CONTACT_PHONE_E164 = "+918009124454";
export const WHATSAPP_NUMBER = "918009124454";
export const CONTACT_EMAIL = "contact@jyotishguru.in";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
// END OF FILE
