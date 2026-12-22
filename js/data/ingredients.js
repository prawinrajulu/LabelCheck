export const DEFAULT_DB_META = {
  id: "ifct2017_core_v1",
  source: "ICMR-NIN IFCT 2017 (starter subset; import 528-food file)"
};

export const DEFAULT_DB = [
  { code: "A001", name: "Fox Nuts (Makhana)", kcal: 347, pro: 9.7, carb: 76.9, sugar: 0.5, addSugar: 0, fat: 0.1, sat: 0, trans: 0, na: 4, allergen: "" },
  { code: "B010", name: "Whole Wheat Flour", kcal: 340, pro: 12.0, carb: 72.0, sugar: 0.4, addSugar: 0, fat: 1.8, sat: 0.3, trans: 0, na: 2, allergen: "Wheat (Gluten)" },
  { code: "D005", name: "Refined Sugar", kcal: 387, pro: 0, carb: 99.8, sugar: 99.8, addSugar: 99.8, fat: 0, sat: 0, trans: 0, na: 1, allergen: "" },
  { code: "D012", name: "Jaggery (Gud)", kcal: 383, pro: 0.4, carb: 95.0, sugar: 85.0, addSugar: 85.0, fat: 0.1, sat: 0, trans: 0, na: 30, allergen: "" },
  { code: "E002", name: "Sunflower Oil", kcal: 884, pro: 0, carb: 0, sugar: 0, addSugar: 0, fat: 100, sat: 10.3, trans: 0.2, na: 0, allergen: "" },
  { code: "E015", name: "Cow Ghee", kcal: 900, pro: 0, carb: 0, sugar: 0, addSugar: 0, fat: 99.8, sat: 62, trans: 2.5, na: 0, allergen: "Milk" },
  { code: "C001", name: "Skimmed Milk Powder", kcal: 362, pro: 36.2, carb: 52.0, sugar: 52.0, addSugar: 0, fat: 0.8, sat: 0.5, trans: 0, na: 535, allergen: "Milk" },
  { code: "F004", name: "Roasted Peanuts", kcal: 567, pro: 25.8, carb: 16.1, sugar: 4.7, addSugar: 0, fat: 49.2, sat: 6.8, trans: 0, na: 18, allergen: "Peanuts" },
  { code: "G011", name: "Red Chilli Powder", kcal: 282, pro: 13.5, carb: 49.7, sugar: 7.2, addSugar: 0, fat: 14.3, sat: 2.5, trans: 0, na: 1640, allergen: "" },
  { code: "H001", name: "Iodised Salt", kcal: 0, pro: 0, carb: 0, sugar: 0, addSugar: 0, fat: 0, sat: 0, trans: 0, na: 38758, allergen: "" }
];

export const ADDITIVES = [
  { code: "INS 211", cls: "Preservative", name: "Sodium Benzoate", allergen: "", note: "" },
  { code: "INS 322(i)", cls: "Emulsifier", name: "Soy Lecithin", allergen: "Soy", note: "" },
  { code: "INS 951", cls: "Sweetener", name: "Aspartame", allergen: "", note: "Not for phenylketonurics, children, pregnant or lactating women." }
];

export const DEFAULT_RECIPE = [
  { code: "A001", wt: 75 },
  { code: "E002", wt: 15 },
  { code: "G011", wt: 8 },
  { code: "H001", wt: 2 }
];
