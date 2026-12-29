export type LeadType = "consultation" | "epuja" | "pandit" | "yantra" | "review";

export interface CaptureLeadPayload {
  leadType: LeadType;
  fullName: string;
  phoneNumber: string;
  emailAddress?: string;
  city?: string;
  consultationType: string;
  preferredDate?: string;
  currency?: string;
  estimatedAmount?: number;
  query?: string;
  sourcePath?: string;
}

export interface CaptureLeadResult {
  ok: boolean;
  bookingRef?: string;
  persisted?: boolean;
  error?: string;
}

interface GtagWindow extends Window {
  gtag?: (
    command: string,
    eventName: string,
    params?: Record<string, string | number | boolean>
  ) => void;
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  try {
    const w = window as GtagWindow;
    if (typeof w.gtag === "function") {
      w.gtag("event", eventName, params || {});
    }
  } catch {
    // Non-blocking analytics
  }
}

export function trackWhatsAppClick(source: string, label?: string): void {
  trackEvent("whatsapp_click", {
    source,
    label: label || "direct",
  });
}

export async function captureLead(
  payload: CaptureLeadPayload
): Promise<CaptureLeadResult> {
  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        sourcePath:
          payload.sourcePath ||
          (typeof window !== "undefined" ? window.location.pathname : "/"),
      }),
    });

    const data = (await res.json()) as CaptureLeadResult;
    if (!res.ok || !data.ok) {
      return {
        ok: false,
        error: data.error || "Unable to submit request. Please check your details.",
      };
    }

    trackEvent("lead_submitted", {
      lead_type: payload.leadType,
      service: payload.consultationType,
      currency: payload.currency || "INR",
    });

    return {
      ok: true,
      bookingRef: data.bookingRef,
      persisted: Boolean(data.persisted),
    };
  } catch {
    return {
      ok: false,
      error: "Network error while saving your request. Please try again.",
    };
  }
}
// END OF FILE
