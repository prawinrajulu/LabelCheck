import { generateBarcodeSVG } from "../utils/barcode.js";
import { generateQRCodeSVG } from "../utils/qrcode.js";
import { esc } from "./autocomplete.js";

export function renderSKUVault(listEl, names, activeName = "") {
  if (!names.length) {
    listEl.innerHTML = `<div class="sku-empty">No saved SKUs yet. Click <strong>Save SKU</strong> to store your current draft.</div>`;
    return;
  }
  listEl.innerHTML = names
    .map(name => {
      const isActive = name === activeName;
      return `
        <div class="sku-item${isActive ? " active" : ""}">
          <button class="sku-load" type="button" data-sku-load="${esc(name)}" title="Load ${esc(name)}">${esc(name)}</button>
          <div class="sku-actions">
            <button class="btn-icon" type="button" data-sku-dup="${esc(name)}" title="Duplicate SKU">Copy</button>
            <button class="btn-icon danger" type="button" data-sku-del="${esc(name)}" title="Delete SKU">Del</button>
          </div>
        </div>
      `;
    })
    .join("");
}

export function renderIngredientRows(tbodyEl, sortedRecipe, totalWt) {
  tbodyEl.innerHTML = sortedRecipe.length
    ? sortedRecipe
        .map(r => {
          const alg = r.data?.allergen
            ? `<span class="alg-chip">${esc(r.data.allergen)}</span>`
            : `<span class="muted-dash">—</span>`;
          return `
            <tr>
              <td>${esc(r.name)}</td>
              <td class="num">${r.wt.toFixed(1)}</td>
              <td class="num">${totalWt ? ((r.wt / totalWt) * 100).toFixed(1) : "0.0"}%</td>
              <td>${alg}</td>
              <td class="num"><button class="btn-del" type="button" data-del-name="${esc(r.name)}" aria-label="Remove ${esc(r.name)}">×</button></td>
            </tr>
          `;
        })
        .join("")
    : `<tr><td colspan="5" class="empty-row">No ingredients added yet. Search above or add a custom ingredient.</td></tr>`;
}

export function renderAdditiveTags(containerEl, additives) {
  if (!additives.length) {
    containerEl.innerHTML = `<span class="muted-note">No INS additives attached.</span>`;
    return;
  }
  containerEl.innerHTML = additives
    .map(a =>
      `<span class="ins-tag"><strong>${esc(a.code)}</strong> · ${esc(a.cls)} — ${esc(a.name)} <button type="button" class="tag-x" data-del-add="${esc(a.code)}" aria-label="Remove ${esc(a.code)}">×</button></span>`
    )
    .join("");
}

export function renderScoreBadge(containerEl, { score, overallStatus, errCount, warnCount }) {
  const cls = overallStatus === "PASS" ? "pass" : overallStatus === "WARNING" ? "warning" : "fail";
  const detail = errCount > 0
    ? `${errCount} fail · ${warnCount} warn`
    : warnCount > 0
      ? `${warnCount} advisory warning${warnCount > 1 ? "s" : ""}`
      : "All checks passed";

  containerEl.className = `score-card ${cls}`;
  containerEl.innerHTML = `
    <div class="score-ring" style="--pct:${score}%;">
      <span>${score}</span>
    </div>
    <div class="score-meta">
      <div class="score-top">
        <span class="status-pill ${cls}">${esc(overallStatus)}</span>
        <span class="score-label">Compliance Score</span>
      </div>
      <div class="score-sub">${esc(detail)}</div>
    </div>
  `;
}

export function renderHFSSBanner(containerEl, hfss) {
  if (!hfss.isHFSS) {
    containerEl.className = "hfss-banner ok";
    containerEl.innerHTML = `<strong>FoP HFSS Check:</strong> Within FSSAI Sugar, Sat. Fat, Fat & Sodium thresholds per ${esc(hfss.unitLabel)}.`;
    return;
  }
  const pills = hfss.flags
    .map(f => `<span class="hfss-pill" title="Threshold: ${esc(f.threshold)}">${esc(f.badge)}: ${esc(f.value)}</span>`)
    .join("");
  containerEl.className = "hfss-banner alert";
  containerEl.innerHTML = `
    <div class="hfss-title">⚠ Front-of-Pack HFSS Threshold Exceeded (per ${esc(hfss.unitLabel)})</div>
    <div class="hfss-pills">${pills}</div>
  `;
}

export function renderAuditBox(containerEl, checks) {
  containerEl.innerHTML = checks
    .map(c => {
      const pillCls = c.status === "PASS" ? "pass" : c.status === "WARNING" ? "warning" : "fail";
      return `
        <div class="audit-row ${esc(c.s)}">
          <div class="audit-main">
            <span class="status-pill ${pillCls}">${esc(c.status)}</span>
            <span class="audit-text">${esc(c.t)}</span>
          </div>
          <span class="rule-tag">${esc(c.r)}</span>
        </div>
      `;
    })
    .join("");
}

export function renderLabelPreview(containerEl, { template, form, sortedRecipe, additives, nutrition, compliance }) {
  const { nut, rda, hfss, allergens, notes } = nutrition;
  const { omitLogo, pdpInfo } = compliance;

  const unitLabel = form.foodBasis === "liquid" ? "100 ml" : "100 g";
  const ingList =
    sortedRecipe.map(r => r.name).join(", ") +
    (additives.length ? `, ${additives.map(a => `${a.cls} (${a.code})`).join(", ")}` : "");

  const sym = form.diet === "veg"
    ? `<div class="veg-box" title="Vegetarian"><div class="veg-dot"></div></div>`
    : `<div class="nv-box" title="Non-Vegetarian"><div class="nv-tri"></div></div>`;

  const barcode = generateBarcodeSVG(form.barcode, template === "compact" ? 164 : 172, 48);
  const qrPayload = `FSSAI:${form.fssai || "NA"}|${form.prod.slice(0, 22)}|MRP:${form.mrp}`;
  const qrSvg = generateQRCodeSVG(qrPayload, 60);

  const hfssFoP = hfss.isHFSS
    ? `<div class="lbl-hfss-strip">${hfss.flags.map(f => `<span class="lbl-hfss-chip">▲ ${esc(f.badge)}</span>`).join("")}</div>`
    : "";

  const fontScaleStyle = `--pdp-scale:${pdpInfo.scaleFactor.toFixed(2)};`;

  containerEl.className = `label-box tpl-${esc(template)}`;
  containerEl.setAttribute("style", fontScaleStyle);

  containerEl.innerHTML = `
    <div class="lbl-head">
      <div class="lbl-title-wrap">
        <div class="lbl-prod">${esc(form.prod)}</div>
        <div class="lbl-sub">
          <strong>Net Wt.:</strong> ${form.netWt} ${form.foodBasis === "liquid" ? "ml" : "g"}
          <span class="dot-sep">•</span>
          <strong>Serve:</strong> ${form.srvWt} ${form.foodBasis === "liquid" ? "ml" : "g"} (~${(form.netWt / form.srvWt).toFixed(1)} serves)
        </div>
      </div>
      ${sym}
    </div>

    ${template !== "export" ? hfssFoP : ""}

    <div class="lbl-block">
      <strong>INGREDIENTS:</strong> ${esc(ingList || "—")}.
    </div>

    ${allergens.length ? `<div class="lbl-block lbl-allergen"><strong>ALLERGEN INFORMATION:</strong> Contains <strong>${esc(allergens.join(", "))}</strong>.</div>` : ""}
    ${notes.length ? `<div class="lbl-warning"><strong>WARNING:</strong> ${esc(notes.join(" | "))}</div>` : ""}

    <table class="nut-tbl">
      <thead>
        <tr>
          <th>NUTRITIONAL INFORMATION<br/><span class="th-sub">(${form.useCoa ? "Lab COA Override" : "Approximate Values"})</span></th>
          <th class="num">Per ${unitLabel}</th>
          <th class="num">% RDA*<br/><span class="th-sub">per ${form.srvWt}${form.foodBasis === "liquid" ? "ml" : "g"}</span></th>
        </tr>
      </thead>
      <tbody>
        <tr class="row-major"><td><strong>Energy (kcal)</strong></td><td class="num">${nut.kcal.toFixed(1)}</td><td class="num">${rda.kcal}%</td></tr>
        <tr><td>Protein (g)</td><td class="num">${nut.pro.toFixed(1)}</td><td class="num">—</td></tr>
        <tr><td>Carbohydrate (g)</td><td class="num">${nut.carb.toFixed(1)}</td><td class="num">—</td></tr>
        <tr><td class="indent">Total Sugars (g)</td><td class="num">${nut.sugar.toFixed(1)}</td><td class="num">—</td></tr>
        <tr><td class="indent">Added Sugars (g)</td><td class="num">${nut.addSugar.toFixed(1)}</td><td class="num">${rda.aSug}%</td></tr>
        <tr><td>Total Fat (g)</td><td class="num">${nut.fat.toFixed(1)}</td><td class="num">${rda.fat}%</td></tr>
        <tr><td class="indent">Saturated Fat (g)</td><td class="num">${nut.sat.toFixed(1)}</td><td class="num">${rda.sat}%</td></tr>
        <tr><td class="indent">Trans Fat (g)</td><td class="num">${nut.trans.toFixed(2)}</td><td class="num">${rda.trans}%</td></tr>
        <tr><td>Sodium (mg)</td><td class="num">${nut.na.toFixed(0)}</td><td class="num">${rda.na}%</td></tr>
      </tbody>
    </table>

    <div class="lbl-rda-note">*Per serve % RDA calculated on 2000 kcal adult diet (ICMR-NIN / FSSAI: 67g Fat, 22g Sat. Fat, 2g Trans Fat, 50g Added Sugar, 2000mg Sodium).</div>

    <div class="lbl-care"><strong>Storage & Care:</strong> ${esc(form.care || "—")}</div>

    <div class="lbl-foot">
      <div class="lbl-legal">
        <div>
          ${omitLogo ? `<strong>FSSAI Lic. No.:</strong>` : `<span class="fssai-badge">fssai</span> <strong>Lic. No.:</strong>`}
          <span class="mono-num">${esc(form.fssai || "______________")}</span>
        </div>
        <div class="lbl-addr"><strong>Mfd./Mktd. by:</strong> ${esc(form.addr)}</div>
        <div class="lbl-batch-line">
          <span><strong>MRP:</strong> ₹ ${esc(form.mrp)} <span class="tiny">(incl. taxes)</span></span>
          <span><strong>Batch:</strong> ${esc(form.batch)}</span>
          <span><strong>Mfg:</strong> ${esc(form.mfg)}</span>
          <span><strong>Use By:</strong> ${esc(form.exp)}</span>
        </div>
      </div>
      <div class="lbl-codes">
        <div class="barcode-wrap" title="${esc(barcode.format)}: ${esc(barcode.value)}">${barcode.svg}</div>
        <div class="qr-wrap" title="Scan for FSSAI Licence info">
          ${qrSvg}
          <span>Scan FSSAI</span>
        </div>
      </div>
    </div>

    <div class="lbl-pdp-meta">
      PDP Area: <strong>${pdpInfo.pdp.toFixed(0)} cm²</strong> (${form.packH}×${form.packW} cm) · Min. mandatory font: <strong>${pdpInfo.minLabel}</strong> · Barcode: <strong>${esc(barcode.format)}</strong>
    </div>
  `;
}
