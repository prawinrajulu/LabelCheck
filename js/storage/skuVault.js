const STORAGE_KEY = "lc_skus";
const DRAFT_KEY = "lc_active_draft";

function readStore() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function writeStore(store) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function listSKUNames() {
  return Object.keys(readStore()).sort((a, b) => a.localeCompare(b));
}

export function getSKU(name) {
  return readStore()[name] || null;
}

export function saveSKU(name, data) {
  const store = readStore();
  store[name] = { ...data, updatedAt: new Date().toISOString() };
  writeStore(store);
}

export function deleteSKU(name) {
  const store = readStore();
  delete store[name];
  writeStore(store);
}

export function duplicateSKU(name) {
  const store = readStore();
  const source = store[name];
  if (!source) return null;

  let copyName = `${name} (Copy)`;
  let counter = 2;
  while (store[copyName]) {
    copyName = `${name} (Copy ${counter})`;
    counter++;
  }
  store[copyName] = {
    ...JSON.parse(JSON.stringify(source)),
    prodName: copyName,
    updatedAt: new Date().toISOString()
  };
  writeStore(store);
  return copyName;
}

export function saveDraft(data) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
