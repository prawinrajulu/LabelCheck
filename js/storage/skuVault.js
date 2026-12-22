const STORAGE_KEY = "labelcheck_v1";

function readStore() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
}

export function listSKUNames() {
  return Object.keys(readStore());
}

export function getSKU(name) {
  return readStore()[name] || null;
}

export function saveSKU(name, data) {
  const store = readStore();
  store[name] = data;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}
