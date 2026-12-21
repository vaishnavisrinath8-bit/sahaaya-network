/**
 * Filter government schemes by category and free-text query.
 * @param {Array<object>} schemes
 * @param {{ category?: string, query?: string }} filters
 * @returns {Array<object>}
 */
export function filterSchemes(schemes, { category = "All", query = "" } = {}) {
  const list = Array.isArray(schemes) ? schemes : [];
  const normalizedCat = String(category || "All").trim();
  const q = String(query || "").trim().toLowerCase();

  return list.filter((scheme) => {
    const matchesCat = normalizedCat === "All" || scheme.category === normalizedCat;
    if (!matchesCat) return false;
    if (!q) return true;
    const haystack = [
      scheme.name,
      scheme.category,
      scheme.ministry,
      scheme.summary,
      scheme.benefitSummary,
      ...(Array.isArray(scheme.eligibility) ? scheme.eligibility : []),
      ...(Array.isArray(scheme.documents) ? scheme.documents : []),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function findSchemeById(schemes, id) {
  return (Array.isArray(schemes) ? schemes : []).find((s) => s.id === id) || null;
}
