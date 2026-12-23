import { generateBarcodeSVG } from "../utils/barcode.js";
import { generateQRCodeSVG } from "../utils/qrcode.js";

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function innerSvg(svgString) {
  return svgString
    .replace(/^<svg[^>]*>/i, "")
    .replace(/<\/svg>\s*$/i, "");
}

function getSvgDimensions(svgString) {
  const m = svgString.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/i);
  return m ? { vw: Number(m[1]), vh: Number(m[2]) } : { vw: 100, vh: 100 };
}

function embedSvg(svgString, x, y, w, h) {
  const { vw, vh } = getSvgDimensions(svgString);
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${vw} ${vh}" xmlns="http://www.w3.org/2000/svg">${innerSvg(svgString)}</svg>`;
}

function wrapLines(text, maxChars) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  for (const word of words) {
    if ((current + " " + word).trim().length <= maxChars) {
      current = (current + " " + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a self-contained print-ready vector SVG matching the selected template.
 * Used for both Vector SVG download and High-Resolution PNG canvas export.
 */
export function buildLabelSVG({ template, form, sortedRecipe, additives, nutrition, compliance }) {
  const { nut, rda, hfss, allergens, notes } = nutrition;
  const { omitLogo, pdpInfo } = compliance;

  const ingList =
    sortedRecipe.map(r => r.name).join(", ") +
    (additives.length ? `, ${additives.map(a => `${a.cls} (${a.code})`).join(", ")}` : "") || "-";

  const barcode = generateBarcodeSVG(form.barcode, 168, 48);
  const qrPayload = `FSSAI:${form.fssai || "NA"}|${form.prod.slice(0, 22)}|MRP:${form.mrp}`;
  const qrSvg = generateQRCodeSVG(qrPayload, 58);

  const symColor = form.diet === "veg" ? "#0f7a2d" : "#7c2d12";
  const symShape = form.diet === "veg"
    ? `<circle cx="13" cy="13" r="6" fill="${symColor}"/>`
    : `<polygon points="13,6 20,19 6,19" fill="${symColor}"/>`;

  if (template === "compact") {
    const W = 380;
    const H = 640;
    const ingLines = wrapLines(`INGREDIENTS: ${ingList}.`, 48).slice(0, 5);
    const addrLines = wrapLines(`Mfd./Mktd.: ${form.addr}`, 48).slice(0, 3);
    let y = 26;

    const ingText = ingLines.map((l, i) => `<text x="18" y="${y + 42 + i * 13}" font-size="10" fill="#111">${esc(l)}</text>`).join("");
    const nutY = 148 + (allergens.length ? 22 : 0) + (hfss.isHFSS ? 26 : 0);

    const rows = [
      ["Energy (kcal)", nut.kcal.toFixed(1), `${rda.kcal}%`, true],
      ["Protein (g)", nut.pro.toFixed(1), "-", false],
      ["Carbohydrate (g)", nut.carb.toFixed(1), "-", false],
      ["  Total Sugars (g)", nut.sugar.toFixed(1), "-", false],
      ["  Added Sugars (g)", nut.addSugar.toFixed(1), `${rda.aSug}%`, false],
      ["Total Fat (g)", nut.fat.toFixed(1), `${rda.fat}%`, false],
      ["  Saturated Fat (g)", nut.sat.toFixed(1), `${rda.sat}%`, false],
      ["  Trans Fat (g)", nut.trans.toFixed(2), `${rda.trans}%`, false],
      ["Sodium (mg)", nut.na.toFixed(0), `${rda.na}%`, false]
    ];

    const nutRowsSvg = rows
      .map(([k, v, r, bold], idx) => {
        const ry = nutY + 32 + idx * 18;
        return `
          <line x1="18" y1="${ry + 4}" x2="${W - 18}" y2="${ry + 4}" stroke="#cbd5e1" stroke-width="0.7"/>
          <text x="22" y="${ry}" font-size="10.5" font-weight="${bold ? 700 : 400}" fill="#000">${esc(k)}</text>
          <text x="255" y="${ry}" text-anchor="end" font-size="10.5" font-weight="${bold ? 700 : 400}" fill="#000">${v}</text>
          <text x="${W - 22}" y="${ry}" text-anchor="end" font-size="10.5" font-weight="${bold ? 700 : 400}" fill="#000">${r}</text>
        `;
      })
      .join("");

    const hfssStrip = hfss.isHFSS
      ? hfss.flags
          .slice(0, 3)
          .map((f, i) => `<rect x="${18 + i * 116}" y="132" width="110" height="20" rx="3" fill="#0f172a"/><text x="${73 + i * 116}" y="145" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">${esc(f.badge)}</text>`)
          .join("")
      : "";

    const footY = nutY + 216;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Segoe UI, Arial, sans-serif">
      <rect x="4" y="4" width="${W - 8}" height="${H - 8}" fill="#fff" stroke="#0f172a" stroke-width="2"/>
      <text x="18" y="30" font-size="16" font-weight="800" fill="#0f172a">${esc(form.prod.toUpperCase())}</text>
      <text x="18" y="47" font-size="10.5" fill="#334155">Net Wt: ${form.netWt} g | Serve: ${form.srvWt} g (~${(form.netWt / form.srvWt).toFixed(1)} serves)</text>
      <g transform="translate(${W - 46}, 14)"><rect width="26" height="26" fill="#fff" stroke="${symColor}" stroke-width="2"/>${symShape}</g>
      <line x1="18" y1="56" x2="${W - 18}" y2="56" stroke="#0f172a" stroke-width="1.5"/>
      ${ingText}
      ${allergens.length ? `<text x="18" y="${132 + (hfss.isHFSS ? 34 : 0)}" font-size="10" font-weight="700" fill="#7f1d1d">ALLERGENS: ${esc(allergens.join(", "))}</text>` : ""}
      ${hfssStrip}
      <rect x="18" y="${nutY}" width="${W - 36}" height="196" fill="#fff" stroke="#0f172a" stroke-width="1.4"/>
      <rect x="18" y="${nutY}" width="${W - 36}" height="20" fill="#f1f5f9"/>
      <text x="22" y="${nutY + 14}" font-size="9.5" font-weight="800">NUTRITION (Per ${form.foodBasis === "liquid" ? "100 ml" : "100 g"})</text>
      <text x="255" y="${nutY + 14}" text-anchor="end" font-size="9.5" font-weight="800">VALUE</text>
      <text x="${W - 22}" y="${nutY + 14}" text-anchor="end" font-size="9.5" font-weight="800">% RDA*</text>
      ${nutRowsSvg}
      <text x="18" y="${footY - 6}" font-size="8.5" fill="#475569">*Per serve % RDA based on ICMR-NIN / FSSAI 2000 kcal adult diet. Min font: ${pdpInfo.minLabel}.</text>
      <line x1="18" y1="${footY + 6}" x2="${W - 18}" y2="${footY + 6}" stroke="#0f172a" stroke-width="1"/>
      <text x="18" y="${footY + 24}" font-size="10.5" font-weight="700">${omitLogo ? "FSSAI Lic.:" : "FSSAI Lic. No.:"} ${esc(form.fssai || "______________")}</text>
      <text x="18" y="${footY + 40}" font-size="10.5">MRP: Rs. ${esc(form.mrp)} (incl. taxes) | Batch: ${esc(form.batch)}</text>
      <text x="18" y="${footY + 55}" font-size="10">Mfg: ${esc(form.mfg)} | Use By: ${esc(form.exp)}</text>
      ${addrLines.map((l, i) => `<text x="18" y="${footY + 73 + i * 12}" font-size="9.5" fill="#334155">${esc(l)}</text>`).join("")}
      ${embedSvg(barcode.svg, 18, H - 82, 190, 56)}
      ${embedSvg(qrSvg, W - 86, H - 90, 68, 68)}
      <text x="${W - 52}" y="${H - 14}" text-anchor="middle" font-size="8" fill="#475569">Verify Lic.</text>
    </svg>`;
    return { svg, width: W, height: H };
  }

  // Standard Retail Back-of-Pack & Export / Minimalist
  const isExport = template === "export";
  const W = 560;
  const H = isExport ? 480 : 510;
  const borderCol = isExport ? "#334155" : "#000000";
  const headerBg = isExport ? "#0f172a" : "#ffffff";
  const headerInk = isExport ? "#ffffff" : "#0f172a";

  const ingLines = wrapLines(ingList + ".", 74).slice(0, 4);
  const addrLines = wrapLines(form.addr, 46).slice(0, 3);
  const careLines = wrapLines(form.care, 72).slice(0, 2);

  const hfssSvg = !isExport && hfss.isHFSS
    ? hfss.flags
        .slice(0, 4)
        .map((f, i) => `<rect x="${22 + i * 128}" y="76" width="122" height="20" rx="3" fill="#0f172a"/><text x="${83 + i * 128}" y="89" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">⚠ ${esc(f.badge)}</text>`)
        .join("")
    : "";

  const topOffset = !isExport && hfss.isHFSS ? 106 : 78;
  const ingSvg = ingLines
    .map((l, i) => `<text x="22" y="${topOffset + 14 + i * 13}" font-size="10.5" fill="#111827">${esc(l)}</text>`)
    .join("");

  const algY = topOffset + 14 + ingLines.length * 13 + 4;
  const nutY = algY + (allergens.length ? 16 : 2) + (notes.length ? 15 : 0);

  const rows = [
    ["Energy (kcal)", nut.kcal.toFixed(1), `${rda.kcal}%`, true],
    ["Protein (g)", nut.pro.toFixed(1), "-", false],
    ["Carbohydrate (g)", nut.carb.toFixed(1), "-", false],
    ["  Total Sugars (g)", nut.sugar.toFixed(1), "-", false],
    ["  Added Sugars (g)", nut.addSugar.toFixed(1), `${rda.aSug}%`, false],
    ["Total Fat (g)", nut.fat.toFixed(1), `${rda.fat}%`, false],
    ["  Saturated Fat (g)", nut.sat.toFixed(1), `${rda.sat}%`, false],
    ["  Trans Fat (g)", nut.trans.toFixed(2), `${rda.trans}%`, false],
    ["Sodium (mg)", nut.na.toFixed(0), `${rda.na}%`, false]
  ];

  const tableRows = rows
    .map(([k, v, r, bold], idx) => {
      const y = nutY + 38 + idx * 17;
      return `
        <line x1="22" y1="${y + 4}" x2="${W - 22}" y2="${y + 4}" stroke="#cbd5e1" stroke-width="0.6"/>
        <text x="28" y="${y}" font-size="10.5" font-weight="${bold ? 700 : 400}" fill="#0f172a">${esc(k)}</text>
        <text x="390" y="${y}" text-anchor="end" font-size="10.5" font-weight="${bold ? 700 : 400}" fill="#0f172a">${v}</text>
        <text x="${W - 28}" y="${y}" text-anchor="end" font-size="10.5" font-weight="${bold ? 700 : 400}" fill="#0f172a">${r}</text>
      `;
    })
    .join("");

  const footY = Math.max(nutY + 202, H - 122);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Segoe UI, Arial, sans-serif">
    <rect x="6" y="6" width="${W - 12}" height="${H - 12}" fill="#fff" stroke="${borderCol}" stroke-width="${isExport ? 1.5 : 2}"/>
    <rect x="6" y="6" width="${W - 12}" height="58" fill="${headerBg}"/>
    <text x="22" y="34" font-size="18" font-weight="800" fill="${headerInk}">${esc(form.prod.toUpperCase())}</text>
    <text x="22" y="52" font-size="10.5" fill="${isExport ? "#cbd5e1" : "#334155"}">Net Wt.: ${form.netWt} g | Serving Size: ${form.srvWt} g (~${(form.netWt / form.srvWt).toFixed(1)} servings) | PDP: ${pdpInfo.pdp.toFixed(0)} cm² (Min ${pdpInfo.minLabel})</text>
    <g transform="translate(${W - 48}, 22)"><rect width="26" height="26" fill="#fff" stroke="${symColor}" stroke-width="2"/>${symShape}</g>
    <line x1="6" y1="64" x2="${W - 6}" y2="64" stroke="${borderCol}" stroke-width="${isExport ? 1 : 2}"/>
    ${hfssSvg}
    <text x="22" y="${topOffset}" font-size="10.5" font-weight="800" fill="#0f172a">INGREDIENTS:</text>
    ${ingSvg}
    ${allergens.length ? `<text x="22" y="${algY}" font-size="10.5" font-weight="700" fill="#7f1d1d">ALLERGEN INFORMATION: Contains ${esc(allergens.join(", "))}.</text>` : ""}
    ${notes.length ? `<text x="22" y="${algY + (allergens.length ? 15 : 0)}" font-size="9.5" font-weight="600" fill="#78350f">WARNING: ${esc(notes.join(" | ").slice(0, 88))}</text>` : ""}
    <rect x="22" y="${nutY}" width="${W - 44}" height="188" fill="#fff" stroke="${borderCol}" stroke-width="1.2"/>
    <rect x="22" y="${nutY}" width="${W - 44}" height="22" fill="${isExport ? "#f8fafc" : "#efefef"}"/>
    <text x="28" y="${nutY + 15}" font-size="10" font-weight="800" fill="#0f172a">NUTRITIONAL INFORMATION (${form.useCoa ? "Lab COA" : "Approx."})</text>
    <text x="390" y="${nutY + 15}" text-anchor="end" font-size="10" font-weight="800" fill="#0f172a">Per ${form.foodBasis === "liquid" ? "100 ml" : "100 g"}</text>
    <text x="${W - 28}" y="${nutY + 15}" text-anchor="end" font-size="10" font-weight="800" fill="#0f172a">% RDA* (${form.srvWt}g)</text>
    ${tableRows}
    <text x="22" y="${nutY + 199}" font-size="8.5" fill="#475569">*Per serve % RDA calculated for 2000 kcal adult diet (ICMR-NIN / FSSAI guidelines).</text>
    <line x1="22" y1="${footY}" x2="${W - 22}" y2="${footY}" stroke="${borderCol}" stroke-width="1.2"/>
    <text x="22" y="${footY + 16}" font-size="10" font-weight="700" fill="#0f172a">${omitLogo ? "FSSAI Lic. No.:" : "[fssai]  Lic. No.:"} ${esc(form.fssai || "______________")}</text>
    <text x="22" y="${footY + 32}" font-size="9.5" fill="#334155">MRP: Rs. ${esc(form.mrp)} (incl. taxes) | Batch: ${esc(form.batch)} | Mfg: ${esc(form.mfg)} | Exp: ${esc(form.exp)}</text>
    ${addrLines.map((l, i) => `<text x="22" y="${footY + 47 + i * 11}" font-size="9" fill="#334155">${esc(l)}</text>`).join("")}
    ${careLines.map((l, i) => `<text x="22" y="${footY + 82 + i * 11}" font-size="8.5" fill="#475569">${esc(l)}</text>`).join("")}
    ${embedSvg(barcode.svg, W - 262, footY + 12, 168, 52)}
    ${embedSvg(qrSvg, W - 84, footY + 10, 62, 62)}
    <text x="${W - 53}" y="${footY + 82}" text-anchor="middle" font-size="8" fill="#475569">Scan FSSAI</text>
  </svg>`;

  return { svg, width: W, height: H };
}
