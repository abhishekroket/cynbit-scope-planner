import { PROJECT_TYPES, FEATURES, BUDGETS, TIMELINES } from "../data/blueprint";

export function calculateEstimate({ typeId, featureIds, timelineId, budgetId }) {
  const type = PROJECT_TYPES.find((t) => t.id === typeId);
  const picked = FEATURES[typeId].filter((f) => featureIds.includes(f.id));
  const timeline = TIMELINES.find((t) => t.id === timelineId);
  const budget = BUDGETS.find((b) => b.id === budgetId);

  const base = type.baseCost + picked.reduce((sum, f) => sum + f.cost, 0);
  const weeks = type.baseWeeks + picked.reduce((sum, f) => sum + f.weeks, 0);
  const cost = base * timeline.multiplier;

  const min = Math.round((cost * 0.85) / 1000) * 1000;
  const max = Math.round((cost * 1.15) / 1000) * 1000;

  return { min, max, weeks, budgetFit: min <= budget.max };
}