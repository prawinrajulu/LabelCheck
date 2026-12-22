const RDA_REF = {
  kcal: 2000,
  addSugar: 50,
  fat: 67,
  sat: 22,
  trans: 2,
  na: 2000
};

/**
 * Sort recipe ingredients strictly descending by weight and compute total batch weight.
 */
export function sortRecipe(recipe) {
  const sorted = [...recipe].sort((a, b) => b.wt - a.wt);
  const totalWt = sorted.reduce((sum, r) => sum + r.wt, 0);
  return { sorted, totalWt };
}

/**
 * Calculate per-100g nutrition, % RDA per serving, allergens, and additive notes,
 * applying optional Lab COA overrides.
 */
export function calculateNutrition(sortedRecipe, totalWt, additives, srvWt, coaOverride) {
  const nut = { kcal: 0, pro: 0, carb: 0, sugar: 0, addSugar: 0, fat: 0, sat: 0, trans: 0, na: 0 };
  const allergens = new Set();
  const notes = [];

  if (totalWt > 0) {
    for (const r of sortedRecipe) {
      const f = r.wt / totalWt;
      const d = r.data;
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
  }

  for (const a of additives) {
    if (a.allergen) allergens.add(a.allergen);
    if (a.note) notes.push(`${a.code}: ${a.note}`);
  }

  if (coaOverride?.enabled) {
    if (!Number.isNaN(coaOverride.kcal)) nut.kcal = coaOverride.kcal;
    if (!Number.isNaN(coaOverride.addSugar)) nut.addSugar = coaOverride.addSugar;
    if (!Number.isNaN(coaOverride.na)) nut.na = coaOverride.na;
  }

  const sf = srvWt / 100;
  const rda = {
    kcal: ((nut.kcal * sf) / RDA_REF.kcal * 100).toFixed(1),
    aSug: ((nut.addSugar * sf) / RDA_REF.addSugar * 100).toFixed(1),
    fat: ((nut.fat * sf) / RDA_REF.fat * 100).toFixed(1),
    sat: ((nut.sat * sf) / RDA_REF.sat * 100).toFixed(1),
    trans: ((nut.trans * sf) / RDA_REF.trans * 100).toFixed(1),
    na: ((nut.na * sf) / RDA_REF.na * 100).toFixed(1)
  };

  return {
    nut,
    rda,
    allergens: [...allergens],
    notes
  };
}
