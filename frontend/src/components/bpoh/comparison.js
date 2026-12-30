// Preserve comparison cells by stable workspace ID when cards are added, removed or reordered.
export function remapComparison(rows, previousPlans, nextPlans) {
  const previous = new Map(previousPlans.map((plan, index) => [plan.id, index]));
  return rows.map(([feature, ...cells]) => [feature, ...nextPlans.map(plan => {
    const index = previous.get(plan.id);
    return index === undefined ? false : cells[index] ?? false;
  })]);
}
