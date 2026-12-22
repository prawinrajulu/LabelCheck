export function minFontFromPDP(pdpCm2) {
  if (pdpCm2 <= 200) return "1.0 mm";
  if (pdpCm2 <= 500) return "2.0 mm";
  if (pdpCm2 <= 2500) return "3.0 mm";
  return "6.0 mm";
}

/**
 * Evaluate deterministic FSSAI compliance rules for the current product and pack geometry.
 */
export function evaluateRules({ mode, fssai, packH, packW, packType, allergens }) {
  const areaCm2 = packH * packW;
  const pdpCm2 = areaCm2 * 0.4;
  const minFont = minFontFromPDP(pdpCm2);
  const isSmallPack = areaCm2 <= 100;
  const omitFssaiLogo = (mode === "amd_2027" || mode === "milk_2028") && isSmallPack && packType === "retail";

  const checks = [
    {
      lvl: /^\d{14}$/.test(fssai) ? "ok" : "err",
      rule: "Reg. 5(7)",
      txt: /^\d{14}$/.test(fssai) ? "Valid 14-digit FSSAI licence format" : "FSSAI licence must be 14 digits"
    },
    {
      lvl: "ok",
      rule: "Reg. 6(3)",
      txt: `Pack ${areaCm2.toFixed(0)} cm² (PDP ~${pdpCm2.toFixed(0)} cm²) -> Min height ${minFont}`
    },
    {
      lvl: allergens.length ? "warn" : "ok",
      rule: "Reg. 5(14)",
      txt: allergens.length ? `Allergens: ${allergens.join(", ")}` : "No major allergens flagged"
    },
    {
      lvl: packType === "non_retail" ? "warn" : "ok",
      rule: "Amd. 2026",
      txt: packType === "non_retail" ? "Mark NON-RETAIL CONTAINER / NOT FOR DIRECT SALE" : "Retail consumer pack mode"
    }
  ];

  if (mode === "milk_2028") {
    const milkSide = areaCm2 <= 100 ? "6 mm" : areaCm2 <= 500 ? "8 mm" : areaCm2 <= 2500 ? "12 mm" : "16 mm";
    checks.push({
      lvl: "warn",
      rule: "2028 Milk Rule",
      txt: `Dairy PDP square min size: ${milkSide} (blue square, white drop)`
    });
  }

  return { checks, omitFssaiLogo };
}

export function buildAuditCertificate({ mode, dbMeta, prod, fssai, reviewer, checks }) {
  return {
    timestamp: new Date().toISOString(),
    rule_mode: mode,
    database: dbMeta,
    product: prod,
    fssai_licence: fssai,
    reviewer,
    checks,
    disclaimer: "Assistive rule-engine output only; does not constitute legal indemnity under FSS Act, 2006."
  };
}
