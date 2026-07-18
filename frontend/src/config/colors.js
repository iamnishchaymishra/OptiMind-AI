export const COLORS = {
  primary: "#06b6d4",

  success: "#10b981",

  warning: "#f59e0b",

  danger: "#ef4444",

  text: "#CBD5E1",

  background: "rgba(0,0,0,0)",

  grid: "#1e293b",

  border: "#334155",
};

export function getHealthColor(score) {
  if (score >= 90) return COLORS.success;

  if (score >= 70) return COLORS.warning;

  return COLORS.danger;
}