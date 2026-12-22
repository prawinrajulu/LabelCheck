/**
 * Resolve recipe items against the active DB, sort strictly descending by weight,
 * and return total batch weight.
 */
export function resolveAndSortRecipe(recipe, db) {
  const sorted = [...recipe]
    .map(r => ({ ...r, item: db.find(d => d.code === r.code) || db[0] }))
    .sort((a, b) => b.wt - a.wt);
  const totalWt = sorted.reduce((s, r) => s + r.wt, 0) || 1;
  return { sorted, totalWt };
}

/**
 * Calculate per-100g nutrition, % RDA per serving, and aggregated allergens,
 * applying optional NABL Lab COA overrides.
 */
export function calculateNutrition(sortedRecipe, totalWt, additives, srvWt, coaOverride) {
  const nut = { kcal: 0, pro: 0, carb: 0, sugar: 0, addSugar: 0, fat: 0, sat: 0, trans: 0, na: 0 };
  const allergens = new Set();

  for (const r of sortedRecipe) {
    const f = r.wt / totalWt;
    const d = r.item;
    nut.kcal += d.kcal * f;
    nut.pro += d.pro * f;
    nut.carb += d.carb * f;
    nut.sugar += d.sugar * f;
    nut.addSugar += d.addSugar * f;
    nut.fat += d.fat * f;
    nut.sat += d.sat * f;
    nut.trans += d.trans * f;
    nut.na += d.na * f;
    if (d.allergen) allergens.add(d.allergen);
  }

  for (const a of additives) {
    if (a.allergen) allergens.add(a.allergen);
  }

  if (coaOverride?.enabled) {
    if (!Number.isNaN(coaOverride.kcal)) nut.kcal = coaOverride.kcal;
    if (!Number.isNaN(coaOverride.addSugar)) nut.addSugar = coaOverride.addSugar;
    if (!Number.isNaN(coaOverride.na)) nut.na = coaOverride.na;
  }

  const rdaKcal = ((nut.kcal * (srvWt / 100)) / 2000 * 100).toFixed(1);
  const rdaNa = ((nut.na * (srvWt / 100)) / 2000 * 100).toFixed(1);

  return {
    nut,
    allergens: [...allergens],
    rdaKcal,
    rdaNa
  };
}
