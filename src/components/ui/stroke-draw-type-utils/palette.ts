export type BjorkTone = "dark" | "light";

export const BJORK_PALETTE: Record<
  BjorkTone,
  { text: string; accentInk: string; muted: string }
> = {
  dark: {
    text: "#ffffff",
    accentInk: "#D4AF37",
    muted: "#A0A0A0",
  },
  light: {
    text: "#18181b",
    accentInk: "#D4AF37",
    muted: "#71717a",
  },
};

