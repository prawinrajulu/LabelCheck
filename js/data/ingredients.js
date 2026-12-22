export const DEFAULT_DB = [
  { code: "A001", name: "Fox Nuts (Makhana)", kcal: 347, pro: 9.7, carb: 76.9, sugar: 0.5, addSugar: 0, fat: 0.1, sat: 0, trans: 0, na: 4, allergen: "" },
  { code: "B001", name: "Whole Wheat Flour (Atta)", kcal: 340, pro: 12.0, carb: 72.0, sugar: 0.4, addSugar: 0, fat: 1.8, sat: 0.3, trans: 0, na: 2, allergen: "Wheat (Gluten)" },
  { code: "B002", name: "Rice Flour", kcal: 366, pro: 6.0, carb: 80.1, sugar: 0.1, addSugar: 0, fat: 1.4, sat: 0.4, trans: 0, na: 1, allergen: "" },
  { code: "B003", name: "Bengal Gram Flour (Besan)", kcal: 387, pro: 22.4, carb: 57.8, sugar: 10.8, addSugar: 0, fat: 6.7, sat: 0.7, trans: 0, na: 64, allergen: "" },
  { code: "C001", name: "Skimmed Milk Powder", kcal: 362, pro: 36.2, carb: 52.0, sugar: 52.0, addSugar: 0, fat: 0.8, sat: 0.5, trans: 0, na: 535, allergen: "Milk" },
  { code: "D001", name: "Refined Sugar", kcal: 387, pro: 0, carb: 99.8, sugar: 99.8, addSugar: 99.8, fat: 0, sat: 0, trans: 0, na: 1, allergen: "" },
  { code: "D002", name: "Jaggery (Gud)", kcal: 383, pro: 0.4, carb: 95.0, sugar: 85.0, addSugar: 85.0, fat: 0.1, sat: 0, trans: 0, na: 30, allergen: "" },
  { code: "E001", name: "Edible Vegetable Oil (Sunflower)", kcal: 884, pro: 0, carb: 0, sugar: 0, addSugar: 0, fat: 100, sat: 10.3, trans: 0.2, na: 0, allergen: "" },
  { code: "E002", name: "Cow Ghee", kcal: 900, pro: 0, carb: 0, sugar: 0, addSugar: 0, fat: 99.8, sat: 62, trans: 2.5, na: 0, allergen: "Milk" },
  { code: "F001", name: "Roasted Peanuts", kcal: 567, pro: 25.8, carb: 16.1, sugar: 4.7, addSugar: 0, fat: 49.2, sat: 6.8, trans: 0, na: 18, allergen: "Peanuts" },
  { code: "G001", name: "Red Chilli Powder (Spices)", kcal: 282, pro: 13.5, carb: 49.7, sugar: 7.2, addSugar: 0, fat: 14.3, sat: 2.5, trans: 0, na: 1640, allergen: "" },
  { code: "H001", name: "Iodised Salt", kcal: 0, pro: 0, carb: 0, sugar: 0, addSugar: 0, fat: 0, sat: 0, trans: 0, na: 38758, allergen: "" }
];

export const ADDITIVES = [
  { code: "INS 211", cls: "Preservative", name: "Sodium Benzoate", allergen: "", note: "" },
  { code: "INS 330", cls: "Acidity Regulator", name: "Citric Acid", allergen: "", note: "" },
  { code: "INS 322(i)", cls: "Emulsifier", name: "Soy Lecithin", allergen: "Soy", note: "" },
  { code: "INS 951", cls: "Sweetener", name: "Aspartame", allergen: "", note: "Contains Aspartame (for phenylketonurics); not recommended for children, pregnant or lactating women." },
  { code: "INS 223", cls: "Preservative", name: "Sodium Metabisulphite", allergen: "Sulphite (if >=10 mg/kg)", note: "" }
];

export const DEFAULT_RECIPE = [
  { name: "Fox Nuts (Makhana)", wt: 75, data: DEFAULT_DB[0] },
  { name: "Edible Vegetable Oil (Sunflower)", wt: 15, data: DEFAULT_DB[7] },
  { name: "Red Chilli Powder (Spices)", wt: 8, data: DEFAULT_DB[10] },
  { name: "Iodised Salt", wt: 2, data: DEFAULT_DB[11] }
];
