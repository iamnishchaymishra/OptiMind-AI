export function isEmpty(value) {
  return (
    value === undefined ||
    value === null ||
    value === ""
  );
}

export function hasCharts(charts) {
  if (!charts) return false;

  return Object.keys(charts).length > 0;
}

export function safeArray(value) {
  return Array.isArray(value)
    ? value
    : [];
}

export function safeNumber(value) {
  return Number(value) || 0;
}

export function safeText(value) {
  return value ?? "--";
}