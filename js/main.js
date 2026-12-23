import { DEFAULT_DB, ADDITIVES, DEFAULT_RECIPE } from "./data/ingredients.js";
import { parseIFCTFileContent } from "./data/ifctImporter.js";
import {
  listSKUNames,
  getSKU,
  saveSKU,
  deleteSKU,
  duplicateSKU,
  saveDraft,
  loadDraft
} from "./storage/skuVault.js";
import { sortRecipe, calculateNutrition } from "./domain/nutrition.js";
import { evaluateCompliance } from "./domain/compliance.js";
import { createAutocomplete, esc } from "./ui/autocomplete.js";
import { buildLabelSVG } from "./ui/svgLabel.js";
import {
  renderSKUVault,
  renderIngredientRows,
  renderAdditiveTags,
  renderScoreBadge,
  renderHFSSBanner,
  renderAuditBox,
  renderLabelPreview
} from "./ui/renderers.js";
import { downloadFile, exportSvgAsPng } from "./utils/download.js";

const FORM_FIELD_IDS = [
  "ruleMode", "prodName", "diet", "foodBasis", "netWt", "srvWt",
  "mrp", "packH", "packW", "packType", "fssai", "barcode",
  "batch", "mfg", "exp", "addr", "care", "useCoa",
  "coaKcal", "coaSugar", "coaAddSugar", "coaSat", "coaNa"
];

const state = {
  db: DEFAULT_DB.map(item => ({ ...item })),
  recipe: DEFAULT_RECIPE.map(r => ({ ...r, data: { ...r.data } })),
  additives: [],
  template: "standard",
  activeSkuName: "",
  lastAudit: {},
  lastSvgPack: { svg: "", width: 560, height: 510 }
};

const els = Object.fromEntries(
  [
    ...FORM_FIELD_IDS,
    "saveSkuBtn", "saveSkuBtnInline", "exportPngTopBtn", "exportPngBtn",
    "exportSvgBtn", "exportJsonBtn", "exportJsonBottomBtn", "importJsonFile",
    "ifctFile", "printBtn", "printBottomBtn", "skuList", "dbStatus",
    "acc1Summary", "acc2Summary", "acc3Summary", "acc4Summary",
    "tDb", "tCustom", "tAdd", "paneDb", "paneCustom", "paneAdd",
    "ingSearchInput", "ingAcList", "ingWt", "addFromDbBtn",
    "cName", "cWt", "cAlg", "cKcal", "cPro", "cCarb", "cSugar", "cAddSugar", "cFat", "cSat", "cNa", "addCustomBtn",
    "addSearchInput", "addAcList", "addAdditiveBtn", "addTags",
    "ingRows", "hfssBanner", "auditBox", "scoreCard", "labelOut", "toast"
  ].map(id => [id, document.getElementById(id)])
);

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2400);
}

let draftTimer = null;
function scheduleDraftSave() {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => saveDraft(serializeCurrentSKU()), 300);
}

function readForm() {
  return {
    mode: els.ruleMode.value,
    prod: els.prodName.value.trim() || "Unnamed Product",
    diet: els.diet.value,
    foodBasis: els.foodBasis.value,
    netWt: Math.max(0.1, parseFloat(els.netWt.value) || 100),
    srvWt: Math.max(0.1, parseFloat(els.srvWt.value) || 30),
    mrp: els.mrp.value.trim() || "0.00",
    packH: Math.max(1, parseFloat(els.packH.value) || 10),
    packW: Math.max(1, parseFloat(els.packW.value) || 10),
    packType: els.packType.value,
    fssai: els.fssai.value.trim(),
    barcode: els.barcode.value.trim(),
    batch: els.batch.value.trim(),
    mfg: els.mfg.value.trim(),
    exp: els.exp.value.trim(),
    addr: els.addr.value.trim(),
    care: els.care.value.trim(),
    useCoa: els.useCoa.checked,
    coaOverride: {
      enabled: els.useCoa.checked,
      kcal: parseFloat(els.coaKcal.value),
      sugar: parseFloat(els.coaSugar.value),
      addSugar: parseFloat(els.coaAddSugar.value),
      sat: parseFloat(els.coaSat.value),
      na: parseFloat(els.coaNa.value)
    }
  };
}

function serializeCurrentSKU() {
  const data = {
    template: state.template,
    recipe: state.recipe,
    additives: state.additives
  };
  for (const id of FORM_FIELD_IDS) {
    data[id] = els[id].type === "checkbox" ? els[id].checked : els[id].value;
  }
  return data;
}

function applySKUData(data) {
  if (!data) return;
  for (const id of FORM_FIELD_IDS) {
    if (data[id] !== undefined) {
      if (els[id].type === "checkbox") els[id].checked = Boolean(data[id]);
      else els[id].value = data[id];
    }
  }
  if (data.template && ["standard", "compact", "export"].includes(data.template)) {
    state.template = data.template;
    syncTemplateButtons();
  }
  if (Array.isArray(data.recipe)) state.recipe = data.recipe;
  if (Array.isArray(data.additives)) state.additives = data.additives;
}

function syncTemplateButtons() {
  document.querySelectorAll("[data-tpl]").forEach(btn => {
    const active = btn.dataset.tpl === state.template;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
}

function render() {
  const form = readForm();
  const { sorted, totalWt } = sortRecipe(state.recipe);
  const nutrition = calculateNutrition(sorted, totalWt, state.additives, form.srvWt, form.coaOverride, form.foodBasis);
  const compliance = evaluateCompliance({
    mode: form.mode,
    fssai: form.fssai,
    ingredientCount: sorted.length,
    packH: form.packH,
    packW: form.packW,
    netWt: form.netWt,
    srvWt: form.srvWt,
    addr: form.addr,
    care: form.care,
    packType: form.packType,
    barcode: form.barcode,
    allergens: nutrition.allergens,
    notes: nutrition.notes,
    hfss: nutrition.hfss
  });

  // Accordion summary badges
  els.acc1Summary.textContent = `PDP ${compliance.pdpInfo.pdp.toFixed(0)} cm² · Min ${compliance.pdpInfo.minLabel}`;
  els.acc2Summary.textContent = `${sorted.length} ing · ${state.additives.length} INS`;
  els.acc3Summary.textContent = form.useCoa ? "COA Active" : "Calculated";
  els.acc4Summary.textContent = `${compliance.overallStatus} (${compliance.score}/100)`;

  renderIngredientRows(els.ingRows, sorted, totalWt);
  renderAdditiveTags(els.addTags, state.additives);
  renderHFSSBanner(els.hfssBanner, nutrition.hfss);
  renderAuditBox(els.auditBox, compliance.checks);
  renderScoreBadge(els.scoreCard, compliance);
  renderLabelPreview(els.labelOut, {
    template: state.template,
    form,
    sortedRecipe: sorted,
    additives: state.additives,
    nutrition,
    compliance
  });

  state.lastSvgPack = buildLabelSVG({
    template: state.template,
    form,
    sortedRecipe: sorted,
    additives: state.additives,
    nutrition,
    compliance
  });

  state.lastAudit = {
    schema: "labelcheck_in_v2",
    timestamp: new Date().toISOString(),
    rule_mode: form.mode,
    score: compliance.score,
    status: compliance.overallStatus,
    pdp: compliance.pdpInfo,
    hfss: nutrition.hfss,
    checks: compliance.checks,
    nutrition_per_100: nutrition.nut,
    rda_percent_per_serve: nutrition.rda,
    sku_data: serializeCurrentSKU()
  };

  scheduleDraftSave();
}

function refreshSKUList() {
  renderSKUVault(els.skuList, listSKUNames(), state.activeSkuName);
}

function slugFileName(prefix, ext) {
  const slug = (els.prodName.value.trim() || "label")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
  return `${prefix}_${slug || "sku"}.${ext}`;
}

// ---------- Autocomplete Controls ----------
const ingAC = createAutocomplete({
  inputEl: els.ingSearchInput,
  listEl: els.ingAcList,
  getItems: () => state.db,
  getSearchText: item => `${item.name} ${item.code} ${item.cat || ""} ${item.allergen || ""}`,
  getDisplayText: item => item.name,
  renderItem: item => `
    <div class="ac-main">
      <div class="ac-name">${esc(item.name)}</div>
      <div class="ac-sub">${esc(item.code)} · ${esc(item.cat || "General")} · ${item.kcal} kcal/100g</div>
    </div>
    ${item.allergen ? `<span class="ac-badge alg">${esc(item.allergen)}</span>` : `<span class="ac-badge">${esc(item.code)}</span>`}
  `
});

const addAC = createAutocomplete({
  inputEl: els.addSearchInput,
  listEl: els.addAcList,
  getItems: () => ADDITIVES,
  getSearchText: item => `${item.code} ${item.cls} ${item.name} ${item.allergen || ""}`,
  getDisplayText: item => `${item.code} — ${item.name}`,
  renderItem: item => `
    <div class="ac-main">
      <div class="ac-name">${esc(item.code)} — ${esc(item.name)}</div>
      <div class="ac-sub">${esc(item.cls)}</div>
    </div>
    ${item.allergen ? `<span class="ac-badge alg">${esc(item.allergen)}</span>` : `<span class="ac-badge">${esc(item.cls)}</span>`}
  `
});

// ---------- Handlers ----------
function switchTab(tab) {
  els.tDb.classList.toggle("active", tab === "db");
  els.tCustom.classList.toggle("active", tab === "custom");
  els.tAdd.classList.toggle("active", tab === "add");
  els.paneDb.classList.toggle("hidden", tab !== "db");
  els.paneCustom.classList.toggle("hidden", tab !== "custom");
  els.paneAdd.classList.toggle("hidden", tab !== "add");
}

function handleAddFromDb() {
  let item = ingAC.getSelected();
  if (!item) {
    const q = els.ingSearchInput.value.trim().toLowerCase();
    item = q ? state.db.find(d => d.name.toLowerCase().includes(q) || d.code.toLowerCase() === q) : null;
  }
  const wt = parseFloat(els.ingWt.value);
  if (!item) {
    showToast("Select an ingredient from the dropdown first.");
    return;
  }
  if (!wt || wt <= 0) {
    showToast("Enter a valid weight greater than 0.");
    return;
  }

  const existing = state.recipe.find(r => r.name === item.name);
  if (existing) existing.wt += wt;
  else state.recipe.push({ name: item.name, wt, data: { ...item } });

  ingAC.clear();
  render();
  showToast(`Added ${item.name} (${wt} g)`);
}

function handleAddCustom() {
  const name = els.cName.value.trim();
  const wt = parseFloat(els.cWt.value);
  if (!name || !wt || wt <= 0) {
    showToast("Enter a custom ingredient name and weight > 0.");
    return;
  }
  const alg = els.cAlg.value.trim();
  state.recipe.push({
    name,
    wt,
    data: {
      code: "CUST",
      cat: "Custom",
      kcal: +els.cKcal.value || 0,
      pro: +els.cPro.value || 0,
      carb: +els.cCarb.value || 0,
      sugar: +els.cSugar.value || 0,
      addSugar: +els.cAddSugar.value || 0,
      fat: +els.cFat.value || 0,
      sat: +els.cSat.value || 0,
      trans: 0,
      na: +els.cNa.value || 0,
      allergen: alg && alg.toLowerCase() !== "none" ? alg : ""
    }
  });
  els.cName.value = "";
  render();
  showToast(`Added custom ingredient: ${name}`);
}

function handleAddAdditive() {
  let item = addAC.getSelected();
  if (!item) {
    const q = els.addSearchInput.value.trim().toLowerCase();
    item = q ? ADDITIVES.find(a => `${a.code} ${a.cls} ${a.name}`.toLowerCase().includes(q)) : null;
  }
  if (!item) {
    showToast("Select an INS additive from the dropdown first.");
    return;
  }
  if (!state.additives.some(x => x.code === item.code)) {
    state.additives.push(item);
    render();
    showToast(`Attached ${item.code} (${item.cls})`);
  } else {
    showToast(`${item.code} is already attached.`);
  }
  addAC.clear();
}

function handleSaveSKU() {
  const name = els.prodName.value.trim() || "Untitled SKU";
  saveSKU(name, serializeCurrentSKU());
  state.activeSkuName = name;
  refreshSKUList();
  showToast(`Saved SKU "${name}"`);
}

function handleExportJSON() {
  downloadFile(JSON.stringify(state.lastAudit, null, 2), slugFileName("fssai_audit", "json"), "application/json");
  showToast("Downloaded Audit JSON.");
}

function handleImportJSON(event) {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      const skuData = parsed.sku_data || parsed;
      applySKUData(skuData);
      state.activeSkuName = skuData.prodName || "";
      refreshSKUList();
      render();
      showToast(`Imported SKU from ${file.name}`);
    } catch (err) {
      showToast(`JSON import failed: ${err.message}`);
    }
  };
  reader.readAsText(file);
}

function handleImportIFCT(event) {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const rows = parseIFCTFileContent(file.name, reader.result);
      state.db = rows;
      els.dbStatus.textContent = `Loaded ${rows.length} ingredients from ${file.name}.`;
      showToast(`Loaded ${rows.length} IFCT items.`);
    } catch (err) {
      showToast(`IFCT import failed: ${err.message}`);
    }
  };
  reader.readAsText(file);
}

function handleExportSVG() {
  downloadFile(state.lastSvgPack.svg, slugFileName("fssai_label", "svg"), "image/svg+xml;charset=utf-8");
  showToast("Downloaded print-ready SVG.");
}

async function handleExportPNG() {
  try {
    const { svg, width, height } = state.lastSvgPack;
    await exportSvgAsPng(svg, width, height, slugFileName("fssai_label", "png"), 3);
    showToast("Downloaded high-res PNG (3×).");
  } catch (err) {
    showToast(`PNG export failed: ${err.message}`);
  }
}

function bindEvents() {
  // Accordion toggles
  document.querySelectorAll("[data-acc-toggle]").forEach(btn => {
    btn.addEventListener("click", () => {
      const acc = document.getElementById(btn.dataset.accToggle);
      const open = acc.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // Template switcher
  document.querySelectorAll("[data-tpl]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.template = btn.dataset.tpl;
      syncTemplateButtons();
      render();
    });
  });

  // Form listeners
  for (const id of FORM_FIELD_IDS) {
    const el = els[id];
    const evt = el.tagName === "SELECT" || el.type === "checkbox" ? "change" : "input";
    el.addEventListener(evt, render);
  }

  // Tabs
  els.tDb.addEventListener("click", () => switchTab("db"));
  els.tCustom.addEventListener("click", () => switchTab("custom"));
  els.tAdd.addEventListener("click", () => switchTab("add"));

  // Actions
  els.saveSkuBtn.addEventListener("click", handleSaveSKU);
  els.saveSkuBtnInline.addEventListener("click", handleSaveSKU);
  els.exportJsonBtn.addEventListener("click", handleExportJSON);
  els.exportJsonBottomBtn.addEventListener("click", handleExportJSON);
  els.importJsonFile.addEventListener("change", handleImportJSON);
  els.ifctFile.addEventListener("change", handleImportIFCT);
  els.exportSvgBtn.addEventListener("click", handleExportSVG);
  els.exportPngTopBtn.addEventListener("click", handleExportPNG);
  els.exportPngBtn.addEventListener("click", handleExportPNG);
  els.printBtn.addEventListener("click", () => window.print());
  els.printBottomBtn.addEventListener("click", () => window.print());

  els.addFromDbBtn.addEventListener("click", handleAddFromDb);
  els.addCustomBtn.addEventListener("click", handleAddCustom);
  els.addAdditiveBtn.addEventListener("click", handleAddAdditive);

  // SKU Vault delegated actions
  els.skuList.addEventListener("click", event => {
    const loadBtn = event.target.closest("[data-sku-load]");
    if (loadBtn) {
      const name = loadBtn.dataset.skuLoad;
      const data = getSKU(name);
      if (data) {
        applySKUData(data);
        state.activeSkuName = name;
        refreshSKUList();
        render();
        showToast(`Loaded "${name}"`);
      }
      return;
    }
    const dupBtn = event.target.closest("[data-sku-dup]");
    if (dupBtn) {
      const copyName = duplicateSKU(dupBtn.dataset.skuDup);
      if (copyName) {
        refreshSKUList();
        showToast(`Duplicated as "${copyName}"`);
      }
      return;
    }
    const delBtn = event.target.closest("[data-sku-del]");
    if (delBtn) {
      const name = delBtn.dataset.skuDel;
      deleteSKU(name);
      if (state.activeSkuName === name) state.activeSkuName = "";
      refreshSKUList();
      showToast(`Deleted "${name}"`);
    }
  });

  // Ingredient & additive remove delegation
  els.ingRows.addEventListener("click", event => {
    const btn = event.target.closest("[data-del-name]");
    if (!btn) return;
    const idx = state.recipe.findIndex(r => r.name === btn.dataset.delName);
    if (idx !== -1) {
      state.recipe.splice(idx, 1);
      render();
    }
  });

  els.addTags.addEventListener("click", event => {
    const btn = event.target.closest("[data-del-add]");
    if (!btn) return;
    state.additives = state.additives.filter(a => a.code !== btn.dataset.delAdd);
    render();
  });
}

function init() {
  const draft = loadDraft();
  if (draft) {
    applySKUData(draft);
  }
  els.dbStatus.textContent = `Built-in IFCT 2017 Indian Library: ${state.db.length} ingredients & ${ADDITIVES.length} INS additives ready.`;
  refreshSKUList();
  bindEvents();
  render();
}

init();
