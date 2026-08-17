// Shared BorderGlow tuning so every card in the site glows with the same
// accent-blue / amber palette already used across the design.
export const cardGlow = {
  backgroundColor: "var(--color-panel)",
  borderRadius: 12,
  glowColor: "211 100 68",
  glowRadius: 20,
  glowIntensity: 1.4,
  edgeSensitivity: 24,
  coneSpread: 28,
  colors: ["#5aa9ff", "#8fc4ff", "#e7b24d"],
} as const;
