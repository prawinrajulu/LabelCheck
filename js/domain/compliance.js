/**
 * Calculate Principal Display Panel (PDP) area and minimum mandatory font size
 * per Legal Metrology (Packaged Commodities) Rules & FSSAI Reg. 6(3).
 */
export function calculatePDP(packH, packW) {
  const area = Math.max(1, packH * packW);
  const pdp = area * 0.4;

  let minMm = 6;
  let scaleFactor = 1.18;
  if (pdp <= 200) {
    minMm = 1;
    scaleFactor = 0.94;
  } else if (pdp <= 500) {
    minMm = 2;
    scaleFactor = 1.0;
  } else if (pdp <= 2500) {
    minMm = 3;
    scaleFactor = 1.08;
  }

  return {
    area,
    pdp,
    minMm,
    minLabel: `${minMm} mm`,
    scaleFactor
  };
}

/**
 * Evaluate automated FSSAI compliance checks, HFSS alerts, and overall compliance score.
 */
export function evaluateCompliance({
  mode,
  fssai,
  ingredientCount,
  packH,
  packW,
  netWt,
  srvWt,
  addr,
  care,
  packType,
  barcode,
  allergens,
  notes,
  hfss
}) {
  const pdpInfo = calculatePDP(packH, packW);
  const omitLogo = (mode === "amd_2027" || mode === "milk_2028") && pdpInfo.area <= 100 && packType === "retail";

  const checks = [
    {
      s: /^\d{14}$/.test(fssai) ? "ok" : "err",
      status: /^\d{14}$/.test(fssai) ? "PASS" : "FAIL",
      r: "Reg. 5(7)",
      t: /^\d{14}$/.test(fssai)
        ? "14-digit FSSAI Licence format valid."
        : "FSSAI Licence must be exactly 14 digits."
    },
    {
      s: ingredientCount > 0 ? "ok" : "err",
      status: ingredientCount > 0 ? "PASS" : "FAIL",
      r: "Reg. 5(2)",
      t: ingredientCount > 0
        ? "Ingredients auto-sorted strictly descending by weight."
        : "Add at least one ingredient to generate ingredient list."
    },
    {
      s: netWt >= srvWt ? "ok" : "err",
      status: netWt >= srvWt ? "PASS" : "FAIL",
      r: "Reg. 5(3)",
      t: netWt >= srvWt
        ? `Net weight (${netWt}g) ≥ Serving size (${srvWt}g).`
        : "Net weight cannot be smaller than serving size."
    },
    {
      s: addr && addr.length >= 12 ? "ok" : "warn",
      status: addr && addr.length >= 12 ? "PASS" : "WARNING",
      r: "Reg. 5(6)",
      t: addr && addr.length >= 12
        ? "Manufacturer / brand owner address declared."
        : "Provide complete manufacturer name, address & PIN code."
    },
    {
      s: care && care.length >= 8 ? "ok" : "warn",
      status: care && care.length >= 8 ? "PASS" : "WARNING",
      r: "Reg. 5(8)",
      t: care && care.length >= 8
        ? "Storage instructions & consumer care details present."
        : "Add consumer care phone/email and storage condition."
    },
    {
      s: "ok",
      status: "PASS",
      r: "Reg. 6(3)",
      t: `Pack ${pdpInfo.area.toFixed(0)} cm² (PDP ~${pdpInfo.pdp.toFixed(0)} cm²) → Min. font height ${pdpInfo.minLabel}.`
    },
    {
      s: allergens.length ? "warn" : "ok",
      status: allergens.length ? "WARNING" : "PASS",
      r: "Reg. 5(14)",
      t: allergens.length
        ? `Allergen declaration required: Contains ${allergens.join(", ")}.`
        : "No major listed allergens detected."
    },
    {
      s: /^\d{12,13}$/.test((barcode || "").trim()) || (barcode || "").trim().length >= 4 ? "ok" : "warn",
      status: /^\d{12,13}$/.test((barcode || "").trim()) || (barcode || "").trim().length >= 4 ? "PASS" : "WARNING",
      r: "GS1 / SKU",
      t: /^\d{12,13}$/.test((barcode || "").trim())
        ? "Valid EAN-13 barcode sequence detected."
        : "Using Code-128 fallback barcode (enter 12–13 digits for EAN-13)."
    },
    {
      s: packType === "non_retail" ? "warn" : "ok",
      status: packType === "non_retail" ? "WARNING" : "PASS",
      r: "Amd. 2026",
      t: packType === "non_retail"
        ? "Mark 'NON-RETAIL CONTAINER' / 'NOT FOR DIRECT SALE'."
        : "Retail consumer pack declarations active."
    }
  ];

  // HFSS Front-of-Pack alerts
  if (hfss?.isHFSS) {
    checks.push({
      s: "warn",
      status: "WARNING",
      r: "FoP HFSS",
      t: `Exceeds HFSS threshold(s): ${hfss.flags.map(f => `${f.badge} (${f.value})`).join(", ")}.`
    });
  } else {
    checks.push({
      s: "ok",
      status: "PASS",
      r: "FoP HFSS",
      t: `Within HFSS limits per ${hfss?.unitLabel || "100 g"}.`
    });
  }

  if (omitLogo) {
    checks.push({
      s: "warn",
      status: "WARNING",
      r: "1 Jul 2027",
      t: "Pack ≤100 cm²: FSSAI logo may be omitted (required on multi-unit pack)."
    });
  }
  if (mode === "milk_2028") {
    const milkSide = pdpInfo.area <= 100 ? "6 mm" : pdpInfo.area <= 500 ? "8 mm" : pdpInfo.area <= 2500 ? "12 mm" : "16 mm";
    checks.push({
      s: "warn",
      status: "WARNING",
      r: "1 Jul 2028",
      t: `Dairy PDP milk-logo square minimum side: ${milkSide}.`
    });
  }
  for (const n of notes) {
    checks.push({ s: "warn", status: "WARNING", r: "Additive", t: n });
  }

  // Deterministic 0–100 compliance score
  const errCount = checks.filter(c => c.s === "err").length;
  const warnCount = checks.filter(c => c.s === "warn").length;
  const score = Math.max(0, Math.min(100, 100 - errCount * 22 - warnCount * 6));
  const overallStatus = errCount > 0 ? "FAIL" : warnCount > 0 ? "WARNING" : "PASS";

  return {
    checks,
    omitLogo,
    pdpInfo,
    score,
    overallStatus,
    errCount,
    warnCount
  };
}
