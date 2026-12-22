import { DEFAULT_DB, ADDITIVES, DEFAULT_RECIPE } from "./data/ingredients.js";
import { parseIFCTFileContent } from "./data/ifctImporter.js";
import { listSKUNames, getSKU, saveSKU } from "./storage/skuVault.js";
import { sortRecipe, calculateNutrition } from "./domain/nutrition.js";
import { evaluateCompliance } from "./domain/compliance.js";
import {
  renderIngredientSelect,
  populateAdditiveSelect,
  renderSKUList,
  renderIngredientRows,
  renderAdditiveTags,
  renderAuditBox,
  renderLabelPreview
} from "./ui/renderers.js";
import { downloadFile } from "./utils/download.js";

const state = {
  db: DEFAULT_DB.map(item => ({ ...item })),
  recipe: DEFAULT_RECIPE.map(r => ({ ...r, data: { ...r.data } })),
  additives: [],
  lastAudit: {}
};

const els = {
  ruleMode: document.getElementById("ruleMode"),
  saveSkuBtn: document.getElementById("saveSkuBtn"),
  exportJsonBtn: document.getElementById("exportJsonBtn"),
  printBtn: document.getElementById("printBtn"),
  skuSelect: document.getElementById("skuSelect"),
  ifctFile: document.getElementById("ifctFile"),
  dbStatus: document.getElementById("dbStatus"),
  prodName: document.getElementById("prodName"),
  diet: document.getElementById("diet"),
  netWt: document.getElementById("netWt"),
  srvWt: document.getElementById("srvWt"),
  mrp: document.getElementById("mrp"),
  packH: document.getElementById("packH"),
  packW: document.getElementById("packW"),
  fssai: document.getElementById("fssai"),
  batch: document.getElementById("batch"),
  mfg: document.getElementById("mfg"),
  exp: document.getElementById("exp"),
  addr: document.getElementById("addr"),
  care: document.getElementById("care"),
  packType: document.getElementById("packType"),
  useCoa: document.getElementById("useCoa"),
  coaInputs: document.getElementById("coaInputs"),
  coaKcal: document.getElementById("coaKcal"),
  coaSugar: document.getElementById("coaSugar"),
  coaNa: document.getElementById("coaNa"),
  tDb: document.getElementById("tDb"),
  tCustom: document.getElementById("tCustom"),
  tAdd: document.getElementById("tAdd"),
  paneDb: document.getElementById("paneDb"),
  paneCustom: document.getElementById("paneCustom"),
  paneAdd: document.getElementById("paneAdd"),
  ingSearch: document.getElementById("ingSearch"),
  ingSelect: document.getElementById("ingSelect"),
  ingWt: document.getElementById("ingWt"),
  addFromDbBtn: document.getElementById("addFromDbBtn"),
  cName: document.getElementById("cName"),
  cWt: document.getElementById("cWt"),
  cAlg: document.getElementById("cAlg"),
  cKcal: document.getElementById("cKcal"),
  cPro: document.getElementById("cPro"),
  cCarb: document.getElementById("cCarb"),
  cSugar: document.getElementById("cSugar"),
  cFat: document.getElementById("cFat"),
  cNa: document.getElementById("cNa"),
  addCustomBtn: document.getElementById("addCustomBtn"),
  addSelect: document.getElementById("addSelect"),
  addAdditiveBtn: document.getElementById("addAdditiveBtn"),
  addTags: document.getElementById("addTags"),
  ingRows: document.getElementById("ingRows"),
  auditBox: document.getElementById("auditBox"),
  labelOut: document.getElementById("labelOut"),
  feedbackBtn: document.getElementById("feedbackBtn")
};

function readForm() {
  return {
    mode: els.ruleMode.value,
    prod: els.prodName.value.trim() || "Unnamed Product",
    diet: els.diet.value,
    netWt: parseFloat(els.netWt.value) || 100,
    srvWt: parseFloat(els.srvWt.value) || 30,
    mrp: els.mrp.value.trim() || "0.00",
    packH: parseFloat(els.packH.value) || 10,
    packW: parseFloat(els.packW.value) || 10,
    fssai: els.fssai.value.trim(),
    batch: els.batch.value.trim(),
    mfg: els.mfg.value.trim(),
    exp: els.exp.value.trim(),
    addr: els.addr.value.trim(),
    care: els.care.value.trim(),
    packType: els.packType.value,
    useCoa: els.useCoa.checked,
    coaOverride: {
      enabled: els.useCoa.checked,
      kcal: parseFloat(els.coaKcal.value),
      addSugar: parseFloat(els.coaSugar.value),
      na: parseFloat(els.coaNa.value)
    }
  };
}

function render() {
  const form = readForm();
  els.coaInputs.classList.toggle("hidden", !form.useCoa);

  const { sorted, totalWt } = sortRecipe(state.recipe);
  const nutrition = calculateNutrition(sorted, totalWt, state.additives, form.srvWt, form.coaOverride);
  const { checks, omitLogo } = evaluateCompliance({
    mode: form.mode,
    fssai: form.fssai,
    ingredientCount: sorted.length,
    packH: form.packH,
    packW: form.packW,
    packType: form.packType,
    allergens: nutrition.allergens,
    notes: nutrition.notes
  });

  renderIngredientRows(els.ingRows, sorted, totalWt);
  renderAdditiveTags(els.addTags, state.additives);
  renderAuditBox(els.auditBox, checks);
  renderLabelPreview(els.labelOut, { form, sortedRecipe: sorted, additives: state.additives, nutrition, omitLogo });

  state.lastAudit = {
    timestamp: new Date().toISOString(),
    rule_mode: form.mode,
    product: form.prod,
    fssai: form.fssai,
    checks,
    nut_per_100g: nutrition.nut
  };
}

function switchTab(tab) {
  els.tDb.classList.toggle("active", tab === "db");
  els.tCustom.classList.toggle("active", tab === "custom");
  els.tAdd.classList.toggle("active", tab === "add");
  els.paneDb.classList.toggle("hidden", tab !== "db");
  els.paneCustom.classList.toggle("hidden", tab !== "custom");
  els.paneAdd.classList.toggle("hidden", tab !== "add");
}

function filterIngs() {
  const q = (els.ingSearch.value || "").toLowerCase();
  const matches = state.db.filter(
    d => d.name.toLowerCase().includes(q) || (d.code || "").toLowerCase().includes(q)
  );
  renderIngredientSelect(els.ingSelect, matches);
}

function handleAddFromDb() {
  const code = els.ingSelect.value;
  const wt = parseFloat(els.ingWt.value);
  if (!code || !wt || wt <= 0) return;

  const item = state.db.find(d => d.code === code);
  if (!item) return;

  const existing = state.recipe.find(r => r.name === item.name);
  if (existing) existing.wt += wt;
  else state.recipe.push({ name: item.name, wt, data: item });
  render();
}

function handleAddCustom() {
  const name = els.cName.value.trim();
  const wt = parseFloat(els.cWt.value);
  if (!name || !wt || wt <= 0) return;

  const alg = els.cAlg.value.trim();
  const sugar = parseFloat(els.cSugar.value) || 0;
  state.recipe.push({
    name,
    wt,
    data: {
      kcal: +els.cKcal.value || 0,
      pro: +els.cPro.value || 0,
      carb: +els.cCarb.value || 0,
      sugar,
      addSugar: sugar,
      fat: +els.cFat.value || 0,
      sat: 0,
      trans: 0,
      na: +els.cNa.value || 0,
      allergen: alg && alg.toLowerCase() !== "none" ? alg : ""
    }
  });
  els.cName.value = "";
  render();
}

function handleAddAdditive() {
  const a = ADDITIVES[+els.addSelect.value];
  if (a && !state.additives.some(x => x.code === a.code)) {
    state.additives.push(a);
  }
  render();
}

function handleImportIFCT(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const rows = parseIFCTFileContent(file.name, reader.result);
      state.db = rows;
      els.dbStatus.textContent = `Loaded ${rows.length} ingredients from ${file.name}.`;
      filterIngs();
    } catch (err) {
      alert("Could not parse file: " + err.message);
    }
  };
  reader.readAsText(file);
}

function handleSaveSKU() {
  const key = els.prodName.value.trim() || "SKU";
  saveSKU(key, {
    prodName: key,
    diet: els.diet.value,
    netWt: els.netWt.value,
    srvWt: els.srvWt.value,
    mrp: els.mrp.value,
    packH: els.packH.value,
    packW: els.packW.value,
    fssai: els.fssai.value,
    batch: els.batch.value,
    mfg: els.mfg.value,
    exp: els.exp.value,
    addr: els.addr.value,
    care: els.care.value,
    packType: els.packType.value,
    recipe: state.recipe,
    additives: state.additives
  });
  renderSKUList(els.skuSelect, listSKUNames());
  alert(`Saved "${key}"`);
}

function handleLoadSKU() {
  const key = els.skuSelect.value;
  if (!key) return;
  const x = getSKU(key);
  if (!x) return;

  const ids = ["prodName", "diet", "netWt", "srvWt", "mrp", "packH", "packW", "fssai", "batch", "mfg", "exp", "addr", "care", "packType"];
  ids.forEach(id => {
    if (x[id] !== undefined) els[id].value = x[id];
  });
  state.recipe = x.recipe || [];
  state.additives = x.additives || [];
  render();
}

function handleSendFeedback() {
  const prod = els.prodName.value.trim() || "Product";
  const subject = encodeURIComponent(`LabelCheck IN Feedback: ${prod}`);
  const body = encodeURIComponent(`Hi, I tested "${prod}" on LabelCheck IN.\n\nFeedback / Missing ingredient:\n`);
  window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
}

function bindEvents() {
  const inputEls = [
    els.prodName, els.netWt, els.srvWt, els.mrp,
    els.packH, els.packW, els.fssai, els.batch,
    els.mfg, els.exp, els.addr, els.care,
    els.coaKcal, els.coaSugar, els.coaNa
  ];
  inputEls.forEach(el => el.addEventListener("input", render));

  [els.ruleMode, els.diet, els.packType, els.useCoa].forEach(el => el.addEventListener("change", render));

  els.saveSkuBtn.addEventListener("click", handleSaveSKU);
  els.exportJsonBtn.addEventListener("click", () => {
    downloadFile(JSON.stringify(state.lastAudit, null, 2), "fssai_audit_report.json", "application/json");
  });
  els.printBtn.addEventListener("click", () => window.print());
  els.skuSelect.addEventListener("change", handleLoadSKU);
  els.ifctFile.addEventListener("change", handleImportIFCT);

  els.tDb.addEventListener("click", () => switchTab("db"));
  els.tCustom.addEventListener("click", () => switchTab("custom"));
  els.tAdd.addEventListener("click", () => switchTab("add"));

  els.ingSearch.addEventListener("input", filterIngs);
  els.addFromDbBtn.addEventListener("click", handleAddFromDb);
  els.addCustomBtn.addEventListener("click", handleAddCustom);
  els.addAdditiveBtn.addEventListener("click", handleAddAdditive);
  els.feedbackBtn.addEventListener("click", handleSendFeedback);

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
  filterIngs();
  populateAdditiveSelect(els.addSelect, ADDITIVES);
  renderSKUList(els.skuSelect, listSKUNames());
  bindEvents();
  render();
}

init();
