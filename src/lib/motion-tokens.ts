export const MOTION = {
  ease: [0.22, 1, 0.36, 1] as const,
  duration: {
    tap: 0.15,      // 150ms tactile button press
    section: 0.5,   // 500ms below-the-fold reveal
    arc: 1.2,       // 1200ms signature solar arc draw
    sunGlide: 0.55, // Sun glides into position right after line draw
  },
  colors: {
    track: "#E6DAC8",
    saffron: "#E8871E",
    maroon: "#7A1F2B",
    green: "#2F6B4F",
    error: "#B3261E",
    brown: "#2E1F1A",
    muted: "#6B574F",
  },
} as const;
// END OF FILE
