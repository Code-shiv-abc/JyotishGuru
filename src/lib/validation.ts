export function normalizePhone(raw: string): string {
  return raw.replace(/[\s\-().]/g, "").trim();
}

export function isValidPhone(raw: string): boolean {
  const cleaned = normalizePhone(raw);
  if (!cleaned || !/^\+?\d+$/.test(cleaned)) return false;
  const digits = cleaned.startsWith("+") ? cleaned.slice(1) : cleaned;
  if (/^(\d)\1+$/.test(digits)) return false;
  if (/^[6-9]\d{9}$/.test(digits)) return true; // Indian 10-digit mobile
  if (/^91[6-9]\d{9}$/.test(digits)) return true; // Indian +91 mobile
  if (cleaned.startsWith("+") && /^[1-9]\d{7,14}$/.test(digits)) return true; // International E.164
  if (/^[1-9]\d{9,14}$/.test(digits)) return true;
  return false;
}

export function isValidEmail(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true; // Optional email field
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function isValidName(raw: string): boolean {
  return raw.trim().length >= 2;
}

export function sanitizeText(raw: unknown, maxLen = 500): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}
// END OF FILE
