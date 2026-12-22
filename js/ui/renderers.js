import { esc } from "./svgLabel.js";

export function populateIngredientSelect(selectEl, db) {
  selectEl.innerHTML = db
    .map(d => `<option value="${esc(d.code)}">${esc(d.name)} (${esc(d.code)})</option>`)
    .join("");
}

export function populateAdditiveSelect(selectEl, additivesList) {
  selectEl.innerHTML = additivesList
    .map((a, i) => `<option value="${i}">${esc(a.cls)} (${esc(a.code)})</option>`)
    .join("");
}

export function renderSKUList(selectEl, names) {
  selectEl.innerHTML =
    `<option value="">-- Current Draft --</option>` +
    names.map(k => `<option value="${esc(k)}">${esc(k)}</option>`).join("");
}

export function renderIngredientRows(tbodyEl, sortedRecipe, totalWt) {
  tbodyEl.innerHTML = sortedRecipe
    .map(r => `
      <tr>
        <td>${esc(r.item.name)}</td>
        <td>${r.wt.toFixed(1)}</td>
        <td>${((r.wt / totalWt) * 100).toFixed(1)}%</td>
        <td>${esc(r.item.allergen || "-")}</td>
        <td><button class="btn-danger" type="button" data-del-ing="${esc(r.code)}">x</button></td>
      </tr>
    `)
    .join("");
}

export function renderAdditivesList(containerEl, additives) {
  containerEl.innerHTML = additives
    .map(a =>
      `<span style="display:inline-block;background:#e2e8f0;padding:3px 7px;border-radius:4px;margin:2px;">${esc(a.cls)} (${esc(a.code)}) <b style="cursor:pointer" data-del-add="${esc(a.code)}">&times;</b></span>`
    )
    .join("");
}

export function renderAuditBox(containerEl, checks) {
  containerEl.innerHTML = checks
    .map(c =>
      `<div class="audit-row ${esc(c.lvl)}"><span>${esc(c.txt)}</span><span class="tag">${esc(c.rule)}</span></div>`
    )
    .join("");
}

const RULE_MODE_LABELS = {
  v9_2026: "FSSAI Regs 2020 (Version IX, Dec 2026)",
  amd_2027: "1st Amendment Preview (Eff. 1 Jul 2027)",
  milk_2028: "Milk Logo Rule Preview (Eff. 1 Jul 2028)"
};

export function renderAuditCertificate(containerEl, audit) {
  const errCount = audit.checks.filter(c => c.lvl === "err").length;
  const warnCount = audit.checks.filter(c => c.lvl === "warn").length;

  let statusClass = "ok";
  let statusText = "Ready for Review";
  if (errCount > 0) {
    statusClass = "err";
    statusText = `${errCount} Blocking Issue${errCount > 1 ? "s" : ""}`;
  } else if (warnCount > 0) {
    statusClass = "warn";
    statusText = `${warnCount} Advisory Note${warnCount > 1 ? "s" : ""}`;
  }

  const formattedTime = new Date(audit.timestamp).toLocaleString();
  const modeLabel = RULE_MODE_LABELS[audit.rule_mode] || audit.rule_mode;

  const findingsHtml = audit.checks
    .map(c =>
      `<div class="cert-check-item ${esc(c.lvl)}"><span>${esc(c.txt)}</span><span class="tag">${esc(c.rule)}</span></div>`
    )
    .join("");

  containerEl.innerHTML = `
    <div class="cert-head">
      <div>
        <div class="cert-title">${esc(audit.product)}</div>
        <div class="cert-time">Generated: ${esc(formattedTime)}</div>
      </div>
      <span class="cert-pill ${statusClass}">${esc(statusText)}</span>
    </div>
    <div class="cert-meta">
      <div class="cert-field">
        <div class="k">FSSAI Licence</div>
        <div class="v">${esc(audit.fssai_licence || "Not provided")}</div>
      </div>
      <div class="cert-field">
        <div class="k">Reviewer</div>
        <div class="v">${esc(audit.reviewer || "Unassigned")}</div>
      </div>
      <div class="cert-field full">
        <div class="k">Active Regulation</div>
        <div class="v">${esc(modeLabel)}</div>
      </div>
      <div class="cert-field full">
        <div class="k">Nutrition Database</div>
        <div class="v">${esc(audit.database.source)} (${esc(audit.database.id)})</div>
      </div>
    </div>
    <div class="cert-checks">
      <div class="cert-checks-title">Rule Verification Summary</div>
      ${findingsHtml}
    </div>
    <div class="cert-disclaimer">
      <strong>Liability Disclaimer:</strong> ${esc(audit.disclaimer)}
    </div>
  `;
}
