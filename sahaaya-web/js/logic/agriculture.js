/**
 * Filter agriculture items by category and free-text query.
 * @param {Array<object>} items
 * @param {{ category?: string, query?: string }} filters
 * @returns {Array<object>}
 */
export function filterAgricultureItems(items, { category = "All", query = "" } = {}) {
  const list = Array.isArray(items) ? items : [];
  const normalizedCat = String(category || "All").trim();
  const q = String(query || "").trim().toLowerCase();

  return list.filter((item) => {
    const matchesCat = normalizedCat === "All" || item.category === normalizedCat;
    if (!matchesCat) return false;
    if (!q) return true;
    const haystack = [
      item.title,
      item.category,
      item.season,
      item.summary,
      ...(Array.isArray(item.guidance) ? item.guidance : []),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}
