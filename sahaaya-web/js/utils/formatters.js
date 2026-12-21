const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/**
 * Format a finite number as Indian Rupees (INR).
 * @param {number} amount
 * @returns {string}
 */
export function formatInr(amount) {
  if (typeof amount !== "number" || !Number.isFinite(amount)) {
    return "₹0";
  }
  return inrFormatter.format(Math.round(amount));
}

/**
 * Escape untrusted text before inserting into HTML strings.
 * @param {unknown} value
 * @returns {string}
 */
export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Format an ISO timestamp into a short local readable time string.
 * @param {string} iso
 * @returns {string}
 */
export function formatShortTime(iso) {
  try {
    return new Date(iso).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return String(iso || "");
  }
}
