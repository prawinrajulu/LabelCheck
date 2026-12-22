export function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Generate the print-ready vector SVG string for the FSSAI label.
 */
export function buildLabelSVG({
  mode,
  prod,
  diet,
  netWt,
  srvWt,
  mrp,
  fssai,
  batch,
  mfg,
  exp,
  addr,
  sortedRecipe,
  additives,
  nutrition,
  omitFssaiLogo,
  useCoa
}) {
  const { nut, allergens, rdaKcal, rdaNa } = nutrition;
  const ingLine =
    sortedRecipe.map(r => r.item.name).join(", ") +
    (additives.length ? ", " + additives.map(a => `${a.cls} (${a.code})`).join(", ") : "");

  const symColor = diet === "veg" ? "#15803d" : "#7c2d12";
  const symShape = diet === "veg"
    ? `<circle cx="18" cy="18" r="7" fill="${symColor}"/>`
    : `<polygon points="18,9 26,25 10,25" fill="${symColor}"/>`;

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="520" height="440" viewBox="0 0 520 440">
  <rect x="6" y="6" width="508" height="428" fill="#fff" stroke="#0f172a" stroke-width="2"/>
  <rect x="16" y="16" width="488" height="408" fill="none" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <text x="26" y="42" font-size="18" font-weight="700" fill="#0f172a">${esc(prod)}</text>
  <text x="26" y="60" font-size="11" fill="#334155">Net Wt: ${netWt}g | Serve: ${srvWt}g | MRP: Rs. ${esc(mrp)} (incl. taxes)</text>
  <g transform="translate(466,22)"><rect width="36" height="36" fill="#fff" stroke="${symColor}" stroke-width="2"/>${symShape}</g>
  <line x1="22" y1="72" x2="498" y2="72" stroke="#0f172a" stroke-width="1.5"/>
  <text x="26" y="92" font-size="11" font-weight="700">INGREDIENTS:</text>
  <foreignObject x="26" y="98" width="468" height="58"><div xmlns="http://www.w3.org/1999/xhtml" style="font-size:11px;line-height:1.35;">${esc(ingLine)}</div></foreignObject>
  ${allergens.length ? `<text x="26" y="168" font-size="11" font-weight="700" fill="#7f1d1d">CONTAINS: ${esc(allergens.join(", "))}</text>` : ""}
  <rect x="26" y="180" width="468" height="118" fill="#f8fafc" stroke="#0f172a"/>
  <text x="34" y="198" font-size="11" font-weight="700">NUTRITION (Approx.) | Per 100g | %RDA/Serve</text>
  <text x="34" y="218" font-size="11">Energy: ${nut.kcal.toFixed(1)} kcal (${rdaKcal}%) | Protein: ${nut.pro.toFixed(1)}g | Carbs: ${nut.carb.toFixed(1)}g</text>
  <text x="34" y="238" font-size="11">Total Sugar: ${nut.sugar.toFixed(1)}g | Added Sugar: ${nut.addSugar.toFixed(1)}g | Fat: ${nut.fat.toFixed(1)}g</text>
  <text x="34" y="258" font-size="11">Sat. Fat: ${nut.sat.toFixed(1)}g | Trans Fat: ${nut.trans.toFixed(2)}g | Sodium: ${nut.na.toFixed(0)}mg (${rdaNa}%)</text>
  <text x="34" y="284" font-size="10" fill="#475569">Mode: ${esc(mode)} | Ref: 2000 kcal adult RDA | COA override: ${useCoa ? "ON" : "OFF"}</text>
  <text x="26" y="320" font-size="10.5">Lic. No.: ${esc(fssai)} ${omitFssaiLogo ? "(Logo omitted: <=100cm2 rule)" : "[FSSAI]"}</text>
  <text x="26" y="338" font-size="10.5">Batch: ${esc(batch)} | Mfg: ${esc(mfg)} | Exp: ${esc(exp)}</text>
  <foreignObject x="26" y="352" width="468" height="62"><div xmlns="http://www.w3.org/1999/xhtml" style="font-size:10px;color:#334155;">${esc(addr)}<br/>Assistive compliance draft — verify final artwork &amp; NABL lab report before commercial print.</div></foreignObject>
</svg>`.trim();
}
