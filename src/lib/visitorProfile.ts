import type { PanchangCity } from "./panchangEngine";

export type MasaTradition = "purnimanta" | "amanta";

export interface VisitorProfile {
  name: string;
  rashiId: string; // e.g. "aries", "taurus", ... or ""
  city: PanchangCity | null;
  tradition: MasaTradition;
  savedEvents: string[]; // "YYYY-MM-DD|titleEn"
  updatedAt: string;
}

const STORAGE_KEY = "jyotishguru_visitor_profile_v1";

export const DEFAULT_VISITOR_PROFILE: VisitorProfile = {
  name: "",
  rashiId: "",
  city: null,
  tradition: "purnimanta",
  savedEvents: [],
  updatedAt: "",
};

// Storage adapter: swap internals to Supabase Auth later without changing any UI component
export function loadVisitorProfile(): VisitorProfile {
  if (typeof window === "undefined") return DEFAULT_VISITOR_PROFILE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_VISITOR_PROFILE;
    const parsed = JSON.parse(raw) as Partial<VisitorProfile>;
    return {
      ...DEFAULT_VISITOR_PROFILE,
      ...parsed,
      savedEvents: Array.isArray(parsed.savedEvents) ? parsed.savedEvents : [],
    };
  } catch {
    return DEFAULT_VISITOR_PROFILE;
  }
}

export function saveVisitorProfile(profile: VisitorProfile): VisitorProfile {
  const next: VisitorProfile = {
    ...profile,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }
  return next;
}

export function clearVisitorProfile(): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
}
// END OF FILE
