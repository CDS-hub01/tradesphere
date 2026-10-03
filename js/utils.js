// utils.js
// Small, shared, pure helper functions. No DOM, no network calls, no
// localStorage, just input in, output out. Safe for any file to import
// without worrying about side effects.

export const formatCurrency = (value) => {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return "$-";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
};

export const formatPercent = (value) => {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return "-";
  }

  const sign = value > 0 ? "+" : "";

  return `${sign}${value.toFixed(2)}%`;
};

export const formatCompactCurrency = (value) => {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return "$-";
  }

  const trillion = 1_000_000_000_000;
  const billion = 1_000_000_000;
  const million = 1_000_000;

  if (value >= trillion) {
    return `$${(value / trillion).toFixed(2)}T`;
  }

  if (value >= billion) {
    return `$${(value / billion).toFixed(2)}B`;
  }

  if (value >= million) {
    return `$${(value / million).toFixed(2)}M`;
  }

  return formatCurrency(value);
};

export const debounce = (fn, delay = 300) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      fn(...args);
    }, delay);
  };
};
