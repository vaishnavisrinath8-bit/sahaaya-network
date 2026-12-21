/**
 * Compute completion progress for a document checklist category.
 * @param {object|null} category
 * @param {Record<string, boolean>} completedMap
 * @returns {{ total: number, completed: number, percent: number }}
 */
export function computeChecklistProgress(category, completedMap = {}) {
  const items = Array.isArray(category?.items) ? category.items : [];
  const total = items.length;
  if (total === 0) {
    return { total: 0, completed: 0, percent: 0 };
  }
  const completed = items.filter((item) => Boolean(completedMap[item.id])).length;
  const percent = Math.round((completed / total) * 100);
  return { total, completed, percent };
}
