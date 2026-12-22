export function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderIngredientSelect(selectEl, matches) {
  selectEl.innerHTML = matches.length
    ? matches.map(d => `<option value="${esc(d.code)}">${esc(d.name)}</option>`).join("")
    : `<option value="">No match — use Custom tab</option>`;
}

export function populateAdditiveSelect(selectEl, additivesList) {
  selectEl.innerHTML = additivesList
    .map((a, i) => `<option value="${i}">${esc(a.cls)} (${esc(a.code)}) — ${esc(a.name)}</option>`)
    .join("");
}

export function renderSKUList(selectEl, names) {
  selectEl.innerHTML =
    `<option value="">-- Current Draft --</option>` +
    names.map(k => `<option value="${esc(k)}">${esc(k)}</option>`).join("");
}

export function renderIngredientRows(tbodyEl, sortedRecipe, totalWt) {
  tbodyEl.innerHTML = sortedRecipe.length
    ? sortedRecipe
        .map(r => `
          <tr>
            <td>${esc(r.name)}</td>
            <td>${r.wt.toFixed(1)}</td>
            <td>${totalWt ? ((r.wt / totalWt) * 100).toFixed(1) : "0.0"}%</td>
            <td><button class="btn-del" type="button" data-del-name="${esc(r.name)}">X</button></td>
          </tr>
        `)
        .join("")
    : `<tr><td colspan="4" style="text-align:center;color:#64748b;">No ingredients added yet.</td></tr>`;
}

export function renderAdditiveTags(containerEl, additives) {
  containerEl.innerHTML = additives
    .map(a =>
      `<span style="display:inline-block;background:#e2e8f0;padding:3px 7px;border-radius:4px;margin:2px;">${esc(a.cls)} (${esc(a.code)}) <b style="cursor:pointer;color:#b91c1c;" data-del-add="${esc(a.code)}">&times;</b></span>`
    )
    .join("");
}

export function renderAuditBox(containerEl, checks) {
  containerEl.innerHTML = checks
    .map(c =>
      `<div class="audit-row ${esc(c.s)}"><span>${c.s === "ok" ? "✔" : c.s === "warn" ? "⚠" : "✖"} ${esc(c.t)}</span><span class="tag">${esc(c.r)}</span></div>`
    )
    .join("");
}

export function renderLabelPreview(containerEl, { form, sortedRecipe, additives, nutrition, omitLogo }) {
  const { nut, rda, allergens, notes } = nutrition;
  const ingList =
    sortedRecipe.map(r => r.name).join(", ") +
    (additives.length ? `, ${additives.map(a => `${a.cls} (${a.code})`).join(", ")}` : "");

  const sym = form.diet === "veg"
    ? `<div class="veg-box" title="Vegetarian"><div class="veg-dot"></div></div>`
    : `<div class="nv-box" title="Non-Vegetarian"><div class="nv-tri"></div></div>`;

  containerEl.innerHTML = `
    <div class="lbl-head">
      <div>
        <div style="font-size:17px;font-weight:800;text-transform:uppercase;">${esc(form.prod)}</div>
        <div style="font-size:11px;"><strong>Net Wt.:</strong> ${form.netWt} g &nbsp;|&nbsp; <strong>Serve:</strong> ${form.srvWt} g (~${(form.netWt / form.srvWt).toFixed(1)} serves)</div>
      </div>
      ${sym}
    </div>
    <div style="font-size:11px;margin-bottom:6px;"><strong>INGREDIENTS:</strong> ${esc(ingList || "-")}.</div>
    ${allergens.length ? `<div style="font-size:11px;margin-bottom:6px;"><strong>ALLERGEN INFORMATION:</strong> Contains <strong>${esc(allergens.join(", "))}</strong>.</div>` : ""}
    ${notes.length ? `<div style="font-size:10.5px;border:1px solid #000;padding:4px 6px;margin-bottom:6px;"><strong>WARNING:</strong> ${esc(notes.join(" | "))}</div>` : ""}
    <table class="nut-tbl">
      <thead><tr><th>NUTRITIONAL INFORMATION<br/><span style="font-weight:normal;font-size:9.5px;">(${form.useCoa ? "Lab COA override" : "Approximate values"})</span></th><th class="num">Per 100 g</th><th class="num">% RDA*<br/><span style="font-weight:normal;font-size:9px;">per ${form.srvWt}g</span></th></tr></thead>
      <tbody>
        <tr><td><strong>Energy (kcal)</strong></td><td class="num">${nut.kcal.toFixed(1)}</td><td class="num">${rda.kcal}%</td></tr>
        <tr><td>Protein (g)</td><td class="num">${nut.pro.toFixed(1)}</td><td class="num">-</td></tr>
        <tr><td>Carbohydrate (g)</td><td class="num">${nut.carb.toFixed(1)}</td><td class="num">-</td></tr>
        <tr><td class="indent">Total Sugars (g)</td><td class="num">${nut.sugar.toFixed(1)}</td><td class="num">-</td></tr>
        <tr><td class="indent">Added Sugars (g)</td><td class="num">${nut.addSugar.toFixed(1)}</td><td class="num">${rda.aSug}%</td></tr>
        <tr><td>Total Fat (g)</td><td class="num">${nut.fat.toFixed(1)}</td><td class="num">${rda.fat}%</td></tr>
        <tr><td class="indent">Saturated Fat (g)</td><td class="num">${nut.sat.toFixed(1)}</td><td class="num">${rda.sat}%</td></tr>
        <tr><td class="indent">Trans Fat (g)</td><td class="num">${nut.trans.toFixed(2)}</td><td class="num">${rda.trans}%</td></tr>
        <tr><td>Sodium (mg)</td><td class="num">${nut.na.toFixed(0)}</td><td class="num">${rda.na}%</td></tr>
      </tbody>
    </table>
    <div style="font-size:9px;margin-top:3px;">*Per serve % RDA based on 2000 kcal average adult diet (67g Fat, 22g Sat Fat, 2g Trans Fat, 50g Added Sugar, 2000mg Sodium).</div>
    <div style="font-size:10.5px;margin-top:6px;"><strong>Storage & Care:</strong> ${esc(form.care)}</div>
    <div class="lbl-foot">
      <div>
        ${omitLogo ? `<strong>FSSAI Lic. No.:</strong>` : `<div class="fssai-badge">fssai</div><br/><strong>Lic. No.:</strong>`} ${esc(form.fssai || "______________")}<br/>
        <strong>Mfd./Mktd. by:</strong> ${esc(form.addr)}
      </div>
      <div style="text-align:right;">
        <strong>MRP:</strong> ₹ ${esc(form.mrp)}<br/><span style="font-size:9px;">(Incl. of all taxes)</span><br/>
        <strong>Batch:</strong> ${esc(form.batch)}<br/>
        <strong>Mfg:</strong> ${esc(form.mfg)} | <strong>Use By:</strong> ${esc(form.exp)}
      </div>
    </div>
  `;
}
