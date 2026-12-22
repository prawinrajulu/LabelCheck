import {
  DEFAULT_DB_META,
  DEFAULT_DB,
  ADDITIVES,
  DEFAULT_RECIPE
} from "./data/ingredients.js";
import { parseIFCTFileContent } from "./data/ifctImporter.js";
import { listSKUNames, getSKU, saveSKU } from "./storage/skuVault.js";
import { resolveAndSortRecipe, calculateNutrition } from "./domain/nutrition.js";
import { evaluateRules, buildAuditCertificate } from "./domain/compliance.js";
import { buildLabelSVG } from "./ui/svgLabel.js";
import {
  populateIngredientSelect,
  populateAdditiveSelect,
  renderSKUList,
  renderIngredientRows,
  renderAdditivesList,
  renderAuditBox,
  renderAuditCertificate
} from "./ui/renderers.js";
import { downloadFile } from "./utils/download.js";

const state = {
  dbMeta: { ...DEFAULT_DB_META },
  db: DEFAULT_DB.map(item => ({ ...item })),
  recipe: DEFAULT_RECIPE.map(item => ({ ...item })),
  additives: [],
  lastSVG: "",
  lastAudit: null
};

const els = {
  ruleMode: document.getElementById("ruleMode"),
  exportSvgBtn: document.getElementById("exportSvgBtn"),
  printBtn: document.getElementById("printBtn"),
  skuSelect: document.getElementById("skuSelect"),
  saveSkuBtn: document.getElementById("saveSkuBtn"),
  exportAuditBtn: document.getElementById("exportAuditBtn"),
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
  reviewer: document.getElementById("reviewer"),
  packType: document.getElementById("packType"),
  ingSelect: document.getElementById("ingSelect"),
  ingWt: document.getElementById("ingWt"),
  addIngBtn: document.getElementById("addIngBtn"),
  ingRows: document.getElementById("ingRows"),
  addSelect: document.getElementById("addSelect"),
  addAdditiveBtn: document.getElementById("addAdditiveBtn"),
  addList: document.getElementById("addList"),
  useCoa: document.getElementById("useCoa"),
  coaKcal: document.getElementById("coaKcal"),
  coaSugar: document.getElementById("coaSugar"),
  coaNa: document.getElementById("coaNa"),
  auditBox: document.getElementById("auditBox"),
  svgHost: document.getElementById("svgHost"),
  certBox: document.getElementById("certBox")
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
    reviewer: els.reviewer.value.trim(),
    packType: els.packType.value,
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
  const { sorted, totalWt } = resolveAndSortRecipe(state.recipe, state.db);
  const nutrition = calculateNutrition(sorted, totalWt, state.additives, form.srvWt, form.coaOverride);
  const { checks, omitFssaiLogo } = evaluateRules({
    mode: form.mode,
    fssai: form.fssai,
    packH: form.packH,
    packW: form.packW,
    packType: form.packType,
    allergens: nutrition.allergens
  });

  renderIngredientRows(els.ingRows, sorted, totalWt);
  renderAdditivesList(els.addList, state.additives);
  renderAuditBox(els.auditBox, checks);

  state.lastSVG = buildLabelSVG({
    ...form,
    sortedRecipe: sorted,
    additives: state.additives,
    nutrition,
    omitFssaiLogo,
    useCoa: form.coaOverride.enabled
  });
  els.svgHost.innerHTML = state.lastSVG;

  state.lastAudit = buildAuditCertificate({
    mode: form.mode,
    dbMeta: state.dbMeta,
    prod: form.prod,
    fssai: form.fssai,
    reviewer: form.reviewer,
    checks
  });
  renderAuditCertificate(els.certBox, state.lastAudit);
}

function populateSelects() {
  populateIngredientSelect(els.ingSelect, state.db);
  populateAdditiveSelect(els.addSelect, ADDITIVES);
  renderSKUList(els.skuSelect, listSKUNames());
}

function handleAddIngredient() {
  const code = els.ingSelect.value;
  const wt = parseFloat(els.ingWt.value);
  if (!wt || wt <= 0) return;

  const hit = state.recipe.find(r => r.code === code);
  if (hit) hit.wt += wt;
  else state.recipe.push({ code, wt });
  render();
}

function handleAddAdditive() {
  const a = ADDITIVES[parseInt(els.addSelect.value, 10)];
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
      state.dbMeta = { id: file.name, source: `Imported (${rows.length} items)` };
      els.dbStatus.textContent = `${rows.length} ingredients loaded from ${file.name}`;
      state.recipe = [{ code: state.db[0].code, wt: 100 }];
      populateSelects();
      render();
    } catch (err) {
      alert("Import failed: " + err.message);
    }
  };
  reader.readAsText(file);
}

function handleSaveSKU() {
  const name = els.prodName.value.trim() || "SKU";
  saveSKU(name, {
    prod: name,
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
    reviewer: els.reviewer.value,
    packType: els.packType.value,
    recipe: state.recipe,
    additives: state.additives
  });
  renderSKUList(els.skuSelect, listSKUNames());
  alert("Saved " + name);
}

function handleLoadSKU() {
  const key = els.skuSelect.value;
  if (!key) return;
  const s = getSKU(key);
  if (!s) return;

  const fieldMap = {
    prodName: "prod",
    diet: "diet",
    netWt: "netWt",
    srvWt: "srvWt",
    mrp: "mrp",
    packH: "packH",
    packW: "packW",
    fssai: "fssai",
    batch: "batch",
    mfg: "mfg",
    exp: "exp",
    addr: "addr",
    reviewer: "reviewer",
    packType: "packType"
  };

  for (const [elKey, dataKey] of Object.entries(fieldMap)) {
    if (s[dataKey] !== undefined) {
      els[elKey].value = s[dataKey];
    }
  }
  state.recipe = s.recipe || state.recipe;
  state.additives = s.additives || [];
  render();
}

function bindEvents() {
  const inputEls = [
    els.prodName, els.netWt, els.srvWt, els.mrp,
    els.packH, els.packW, els.fssai, els.batch,
    els.mfg, els.exp, els.addr, els.reviewer,
    els.coaKcal, els.coaSugar, els.coaNa
  ];
  inputEls.forEach(el => el.addEventListener("input", render));

  const changeEls = [els.ruleMode, els.diet, els.packType, els.useCoa];
  changeEls.forEach(el => el.addEventListener("change", render));

  els.skuSelect.addEventListener("change", handleLoadSKU);
  els.saveSkuBtn.addEventListener("click", handleSaveSKU);
  els.exportAuditBtn.addEventListener("click", () => {
    downloadFile(JSON.stringify(state.lastAudit, null, 2), "fssai_audit_certificate.json", "application/json");
  });
  els.exportSvgBtn.addEventListener("click", () => {
    downloadFile(state.lastSVG, "fssai_label_vector.svg", "image/svg+xml");
  });
  els.printBtn.addEventListener("click", () => window.print());
  els.ifctFile.addEventListener("change", handleImportIFCT);
  els.addIngBtn.addEventListener("click", handleAddIngredient);
  els.addAdditiveBtn.addEventListener("click", handleAddAdditive);

  els.ingRows.addEventListener("click", event => {
    const btn = event.target.closest("[data-del-ing]");
    if (!btn) return;
    state.recipe = state.recipe.filter(r => r.code !== btn.dataset.delIng);
    render();
  });

  els.addList.addEventListener("click", event => {
    const btn = event.target.closest("[data-del-add]");
    if (!btn) return;
    state.additives = state.additives.filter(a => a.code !== btn.dataset.delAdd);
    render();
  });
}

populateSelects();
bindEvents();
render();
