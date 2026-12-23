/**
 * ICMR-NIN / FSSAI 2000 kcal adult reference daily intake values.
 */
export const RDA_REF = {
  kcal: 2000,
  addSugar: 50,
  fat: 67,
  sat: 22,
  trans: 2,
  na: 2000
};

/**
 * FSSAI Front-of-Pack (FoP) HFSS alert thresholds per 100 g (solid) or 100 ml (liquid).
 */
export const HFSS_THRESHOLDS = {
  solid: {
    label: "100 g",
    totalSugar: 15.0,
    satFat: 4.0,
    sodium: 600,
    totalFat: 20.0
  },
  liquid: {
    label: "100 ml",
    totalSugar: 10.0,
    satFat: 3.0,
    sodium: 300,
    totalFat: 10.0
  }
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
 * Evaluate Front-of-Pack HFSS (High Fat, Sugar, Salt) thresholds.
 */
export function evaluateHFSS(nut, basis = "solid") {
  const t = HFSS_THRESHOLDS[basis] || HFSS_THRESHOLDS.solid;
  const flags = [];

  if (nut.sugar > t.totalSugar) {
    flags.push({
      key: "sugar",
      badge: "HIGH SUGAR",
      value: `${nut.sugar.toFixed(1)} g`,
      threshold: `> ${t.totalSugar} g / ${t.label}`
    });
  }
  if (nut.sat > t.satFat) {
    flags.push({
      key: "satFat",
      badge: "HIGH SAT. FAT",
      value: `${nut.sat.toFixed(1)} g`,
      threshold: `> ${t.satFat} g / ${t.label}`
    });
  }
  if (nut.fat > t.totalFat) {
    flags.push({
      key: "fat",
      badge: "HIGH FAT",
      value: `${nut.fat.toFixed(1)} g`,
      threshold: `> ${t.totalFat} g / ${t.label}`
    });
  }
  if (nut.na > t.sodium) {
    flags.push({
      key: "sodium",
      badge: "HIGH SALT",
      value: `${nut.na.toFixed(0)} mg Na`,
      threshold: `> ${t.sodium} mg / ${t.label}`
    });
  }

  return {
    basis,
    unitLabel: t.label,
    thresholds: t,
    flags,
    isHFSS: flags.length > 0
  };
}

/**
 * Calculate per-100g/ml nutrition, % RDA per serving, HFSS alerts, allergens,
 * and additive notes, applying optional Lab COA overrides.
 */
export function calculateNutrition(sortedRecipe, totalWt, additives, srvWt, coaOverride, foodBasis = "solid") {
  const nut = { kcal: 0, pro: 0, carb: 0, sugar: 0, addSugar: 0, fat: 0, sat: 0, trans: 0, na: 0 };
  const allergens = new Set();
  const notes = [];

  if (totalWt > 0) {
    for (const r of sortedRecipe) {
      const f = r.wt / totalWt;
      const d = r.data || {};
      nut.kcal += (Number(d.kcal) || 0) * f;
      nut.pro += (Number(d.pro) || 0) * f;
      nut.carb += (Number(d.carb) || 0) * f;
      nut.sugar += (Number(d.sugar) || 0) * f;
      nut.addSugar += (Number(d.addSugar) || 0) * f;
      nut.fat += (Number(d.fat) || 0) * f;
      nut.sat += (Number(d.sat) || 0) * f;
      nut.trans += (Number(d.trans) || 0) * f;
      nut.na += (Number(d.na) || 0) * f;
      if (d.allergen) allergens.add(d.allergen);
    }
  }

  for (const a of additives) {
    if (a.allergen) allergens.add(a.allergen);
    if (a.note) notes.push(`${a.code}: ${a.note}`);
  }

  if (coaOverride?.enabled) {
    if (!Number.isNaN(coaOverride.kcal)) nut.kcal = coaOverride.kcal;
    if (!Number.isNaN(coaOverride.sugar)) nut.sugar = coaOverride.sugar;
    if (!Number.isNaN(coaOverride.addSugar)) nut.addSugar = coaOverride.addSugar;
    if (!Number.isNaN(coaOverride.sat)) nut.sat = coaOverride.sat;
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

  const hfss = evaluateHFSS(nut, foodBasis);

  return {
    nut,
    rda,
    hfss,
    allergens: [...allergens],
    notes
  };
}
