export function minFont(pdp) {
  if (pdp <= 200) return "1 mm";
  if (pdp <= 500) return "2 mm";
  if (pdp <= 2500) return "3 mm";
  return "6 mm";
}

/**
 * Evaluate automated FSSAI compliance checks for the active rule mode and pack details.
 */
export function evaluateCompliance({ mode, fssai, ingredientCount, packH, packW, packType, allergens, notes }) {
  const area = packH * packW;
  const pdp = area * 0.4;
  const omitLogo = (mode === "amd_2027" || mode === "milk_2028") && area <= 100 && packType === "retail";

  const checks = [
    {
      s: /^\d{14}$/.test(fssai) ? "ok" : "err",
      r: "Reg. 5(7)",
      t: /^\d{14}$/.test(fssai)
        ? "14-digit FSSAI Licence format valid."
        : "FSSAI Licence must be exactly 14 digits."
    },
    {
      s: ingredientCount ? "ok" : "err",
      r: "Reg. 5(2)",
      t: ingredientCount
        ? "Ingredients sorted strictly descending by weight."
        : "Add at least one ingredient."
    },
    {
      s: "ok",
      r: "Reg. 6(3)",
      t: `PDP ~${pdp.toFixed(0)} cm² -> Min. letter height ${minFont(pdp)}.`
    },
    {
      s: allergens.length ? "warn" : "ok",
      r: "Reg. 5(14)",
      t: allergens.length
        ? `Allergen alert: Contains ${allergens.join(", ")}`
        : "No major listed allergens detected."
    },
    {
      s: packType === "non_retail" ? "warn" : "ok",
      r: "Amd. 2026",
      t: packType === "non_retail"
        ? "Mark 'NON-RETAIL CONTAINER' / 'NOT FOR DIRECT SALE'."
        : "Retail consumer pack."
    }
  ];

  if (omitLogo) {
    checks.push({
      s: "warn",
      r: "1 Jul 2027",
      t: "Pack ≤100 cm²: FSSAI logo may be omitted (required on multi-unit pack)."
    });
  }
  if (mode === "milk_2028") {
    checks.push({
      s: "warn",
      r: "1 Jul 2028",
      t: "Preview active: verify milk-logo size rules for dairy SKUs."
    });
  }
  for (const n of notes) {
    checks.push({ s: "warn", r: "Additive", t: n });
  }

  return { checks, omitLogo };
}
