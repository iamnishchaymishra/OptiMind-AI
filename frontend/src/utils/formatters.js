export function formatNumber(value) {
  if (value === null || value === undefined) return "--";

  return Number(value).toLocaleString();
}

export function formatPercentage(value) {
  if (value === null || value === undefined) return "--";

  return `${Number(value)}%`;
}

export function formatGrade(grade) {
  return grade || "--";
}

export function capitalize(text) {
  if (!text) return "";

  return text.charAt(0).toUpperCase() + text.slice(1);
}