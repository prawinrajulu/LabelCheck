/**
 * Parse an IFCT 2017 JSON or CSV file into normalized food entries.
 */
export function parseIFCTFileContent(fileName, content) {
  let rows = [];
  if (fileName.toLowerCase().endsWith(".json")) {
    const parsed = JSON.parse(content);
    rows = Array.isArray(parsed) ? parsed : (parsed.foods || []);
  } else {
    const lines = content.trim().split(/\r?\n/);
    if (lines.length < 2) throw new Error("CSV must include a header row and at least one food row.");
    const hdr = lines[0].split(",").map(s => s.trim());
    rows = lines.slice(1).map(line => {
      const vals = line.split(",");
      const obj = {};
      hdr.forEach((h, i) => {
        obj[h] = (vals[i] || "").trim();
      });
      return {
        code: obj.code || obj.ifct_code || "IFCT",
        name: obj.name || "Unnamed",
        cat: obj.cat || "Imported",
        kcal: +obj.kcal || 0,
        pro: +obj.pro || 0,
        carb: +obj.carb || 0,
        sugar: +obj.sugar || 0,
        addSugar: +obj.addSugar || 0,
        fat: +obj.fat || 0,
        sat: +obj.sat || 0,
        trans: +obj.trans || 0,
        na: +obj.na || 0,
        allergen: obj.allergen || ""
      };
    });
  }

  if (!rows.length) {
    throw new Error("No food rows found in file.");
  }
  return rows;
}
