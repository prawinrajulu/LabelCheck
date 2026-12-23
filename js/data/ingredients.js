/**
 * Expanded IFCT 2017-inspired Indian Food Composition Database (68 common ingredients).
 * All nutritional values are per 100 g edible portion.
 */
export const DEFAULT_DB = [
  // --- Flours, Grains & Cereals ---
  { code: "A001", name: "Fox Nuts (Makhana)", cat: "Grains & Snacks", kcal: 347, pro: 9.7, carb: 76.9, sugar: 0.5, addSugar: 0, fat: 0.1, sat: 0.0, trans: 0.0, na: 4, allergen: "" },
  { code: "B001", name: "Whole Wheat Flour (Atta)", cat: "Flours", kcal: 320, pro: 10.6, carb: 64.2, sugar: 1.5, addSugar: 0, fat: 1.5, sat: 0.3, trans: 0.0, na: 2, allergen: "Wheat (Gluten)" },
  { code: "B002", name: "Refined Wheat Flour (Maida)", cat: "Flours", kcal: 352, pro: 10.4, carb: 74.3, sugar: 0.3, addSugar: 0, fat: 0.8, sat: 0.2, trans: 0.0, na: 2, allergen: "Wheat (Gluten)" },
  { code: "B003", name: "Semolina (Sooji / Rava)", cat: "Flours", kcal: 334, pro: 11.4, carb: 68.4, sugar: 0.6, addSugar: 0, fat: 0.7, sat: 0.1, trans: 0.0, na: 3, allergen: "Wheat (Gluten)" },
  { code: "B004", name: "Rice Flour", cat: "Flours", kcal: 366, pro: 6.0, carb: 80.1, sugar: 0.1, addSugar: 0, fat: 1.4, sat: 0.4, trans: 0.0, na: 1, allergen: "" },
  { code: "B005", name: "Basmati Rice (Raw)", cat: "Grains", kcal: 356, pro: 7.9, carb: 78.2, sugar: 0.1, addSugar: 0, fat: 0.5, sat: 0.2, trans: 0.0, na: 2, allergen: "" },
  { code: "B006", name: "Flattened Rice (Poha / Aval)", cat: "Grains", kcal: 346, pro: 6.6, carb: 77.3, sugar: 0.5, addSugar: 0, fat: 1.2, sat: 0.3, trans: 0.0, na: 4, allergen: "" },
  { code: "B007", name: "Puffed Rice (Murmura)", cat: "Grains", kcal: 382, pro: 7.5, carb: 82.0, sugar: 0.2, addSugar: 0, fat: 0.1, sat: 0.0, trans: 0.0, na: 3, allergen: "" },
  { code: "B008", name: "Rolled Oats", cat: "Grains", kcal: 389, pro: 16.9, carb: 66.3, sugar: 1.0, addSugar: 0, fat: 6.9, sat: 1.2, trans: 0.0, na: 2, allergen: "Gluten" },
  { code: "B009", name: "Corn Flour (Maize Starch)", cat: "Flours", kcal: 351, pro: 0.3, carb: 91.0, sugar: 0.0, addSugar: 0, fat: 0.1, sat: 0.0, trans: 0.0, na: 9, allergen: "" },
  { code: "B010", name: "Maize Flour (Makki Atta)", cat: "Flours", kcal: 334, pro: 8.8, carb: 64.8, sugar: 1.6, addSugar: 0, fat: 3.8, sat: 0.5, trans: 0.0, na: 5, allergen: "" },
  { code: "B011", name: "Barley Flour (Jau)", cat: "Flours", kcal: 345, pro: 10.5, carb: 74.5, sugar: 0.8, addSugar: 0, fat: 1.6, sat: 0.3, trans: 0.0, na: 4, allergen: "Gluten" },
  { code: "B012", name: "Sago Pearls (Sabudana)", cat: "Grains", kcal: 351, pro: 0.2, carb: 87.1, sugar: 0.0, addSugar: 0, fat: 0.2, sat: 0.0, trans: 0.0, na: 1, allergen: "" },

  // --- Millets (Shree Anna) ---
  { code: "M001", name: "Finger Millet Flour (Ragi)", cat: "Millets", kcal: 321, pro: 7.2, carb: 66.8, sugar: 0.6, addSugar: 0, fat: 1.9, sat: 0.4, trans: 0.0, na: 5, allergen: "" },
  { code: "M002", name: "Pearl Millet Flour (Bajra)", cat: "Millets", kcal: 348, pro: 11.0, carb: 61.8, sugar: 0.7, addSugar: 0, fat: 5.4, sat: 1.0, trans: 0.0, na: 4, allergen: "" },
  { code: "M003", name: "Sorghum Flour (Jowar)", cat: "Millets", kcal: 334, pro: 10.0, carb: 67.7, sugar: 1.2, addSugar: 0, fat: 1.7, sat: 0.4, trans: 0.0, na: 5, allergen: "" },
  { code: "M004", name: "Foxtail Millet (Kangni)", cat: "Millets", kcal: 331, pro: 12.3, carb: 60.9, sugar: 0.4, addSugar: 0, fat: 4.3, sat: 0.7, trans: 0.0, na: 4, allergen: "" },
  { code: "M005", name: "Little Millet (Kutki / Samai)", cat: "Millets", kcal: 346, pro: 10.1, carb: 65.5, sugar: 0.5, addSugar: 0, fat: 3.9, sat: 0.6, trans: 0.0, na: 4, allergen: "" },
  { code: "M006", name: "Barnyard Millet (Sanwa)", cat: "Millets", kcal: 307, pro: 6.2, carb: 65.5, sugar: 0.4, addSugar: 0, fat: 2.2, sat: 0.4, trans: 0.0, na: 3, allergen: "" },
  { code: "M007", name: "Kodo Millet (Kodra / Varagu)", cat: "Millets", kcal: 332, pro: 8.9, carb: 66.2, sugar: 0.5, addSugar: 0, fat: 2.6, sat: 0.5, trans: 0.0, na: 5, allergen: "" },
  { code: "M008", name: "Buckwheat Flour (Kuttu)", cat: "Millets", kcal: 335, pro: 12.6, carb: 70.6, sugar: 1.5, addSugar: 0, fat: 3.1, sat: 0.6, trans: 0.0, na: 11, allergen: "" },
  { code: "M009", name: "Amaranth Seed (Rajgira)", cat: "Millets", kcal: 356, pro: 13.3, carb: 61.5, sugar: 1.7, addSugar: 0, fat: 5.6, sat: 1.2, trans: 0.0, na: 4, allergen: "" },

  // --- Pulses, Legumes & Soy ---
  { code: "P001", name: "Bengal Gram Flour (Besan)", cat: "Pulses", kcal: 387, pro: 22.4, carb: 57.8, sugar: 10.8, addSugar: 0, fat: 6.7, sat: 0.7, trans: 0.0, na: 64, allergen: "" },
  { code: "P002", name: "Roasted Chana Dal (Dalia)", cat: "Pulses", kcal: 369, pro: 22.5, carb: 58.1, sugar: 2.6, addSugar: 0, fat: 5.2, sat: 0.6, trans: 0.0, na: 37, allergen: "" },
  { code: "P003", name: "Green Gram Dal (Moong Dal)", cat: "Pulses", kcal: 326, pro: 23.9, carb: 52.6, sugar: 1.4, addSugar: 0, fat: 1.3, sat: 0.3, trans: 0.0, na: 12, allergen: "" },
  { code: "P004", name: "Red Lentil (Masoor Dal)", cat: "Pulses", kcal: 322, pro: 24.4, carb: 52.5, sugar: 1.8, addSugar: 0, fat: 0.7, sat: 0.1, trans: 0.0, na: 11, allergen: "" },
  { code: "P005", name: "Black Gram Dal (Urad Dal)", cat: "Pulses", kcal: 324, pro: 23.1, carb: 51.0, sugar: 1.2, addSugar: 0, fat: 1.7, sat: 0.4, trans: 0.0, na: 16, allergen: "" },
  { code: "P006", name: "Pigeon Pea Dal (Toor / Arhar)", cat: "Pulses", kcal: 331, pro: 21.7, carb: 55.2, sugar: 1.8, addSugar: 0, fat: 1.6, sat: 0.4, trans: 0.0, na: 18, allergen: "" },
  { code: "P007", name: "Soybean Flour (Defatted)", cat: "Pulses", kcal: 329, pro: 49.0, carb: 30.0, sugar: 7.0, addSugar: 0, fat: 1.2, sat: 0.2, trans: 0.0, na: 20, allergen: "Soy" },
  { code: "P008", name: "Soy Protein Isolate", cat: "Pulses", kcal: 338, pro: 88.3, carb: 0.0, sugar: 0.0, addSugar: 0, fat: 3.4, sat: 0.4, trans: 0.0, na: 1005, allergen: "Soy" },
  { code: "P009", name: "Sattu (Roasted Gram Flour)", cat: "Pulses", kcal: 380, pro: 21.0, carb: 60.0, sugar: 2.0, addSugar: 0, fat: 5.5, sat: 0.6, trans: 0.0, na: 24, allergen: "" },

  // --- Dairy & Milk Derivatives ---
  { code: "C001", name: "Skimmed Milk Powder (SMP)", cat: "Dairy", kcal: 362, pro: 36.2, carb: 52.0, sugar: 52.0, addSugar: 0, fat: 0.8, sat: 0.5, trans: 0.0, na: 535, allergen: "Milk" },
  { code: "C002", name: "Whole Milk Powder (WMP)", cat: "Dairy", kcal: 496, pro: 26.3, carb: 38.4, sugar: 38.4, addSugar: 0, fat: 26.7, sat: 16.7, trans: 0.8, na: 371, allergen: "Milk" },
  { code: "C003", name: "Whey Protein Concentrate (80%)", cat: "Dairy", kcal: 400, pro: 80.0, carb: 8.0, sugar: 5.0, addSugar: 0, fat: 6.0, sat: 3.2, trans: 0.0, na: 200, allergen: "Milk" },
  { code: "C004", name: "Cow Milk (Toned)", cat: "Dairy", kcal: 58, pro: 3.1, carb: 4.8, sugar: 4.8, addSugar: 0, fat: 3.0, sat: 1.9, trans: 0.1, na: 45, allergen: "Milk" },
  { code: "C005", name: "Paneer (Cottage Cheese)", cat: "Dairy", kcal: 296, pro: 18.8, carb: 3.4, sugar: 1.2, addSugar: 0, fat: 23.0, sat: 14.5, trans: 0.5, na: 18, allergen: "Milk" },
  { code: "C006", name: "Butter (Salted)", cat: "Dairy", kcal: 717, pro: 0.9, carb: 0.1, sugar: 0.1, addSugar: 0, fat: 81.1, sat: 51.4, trans: 2.5, na: 643, allergen: "Milk" },
  { code: "C007", name: "Cheese Powder (Cheddar)", cat: "Dairy", kcal: 410, pro: 26.0, carb: 20.0, sugar: 12.0, addSugar: 0, fat: 25.0, sat: 15.0, trans: 0.5, na: 1450, allergen: "Milk" },
  { code: "C008", name: "Condensed Milk (Sweetened)", cat: "Dairy", kcal: 321, pro: 7.9, carb: 54.4, sugar: 54.4, addSugar: 42.0, fat: 8.7, sat: 5.5, trans: 0.2, na: 127, allergen: "Milk" },

  // --- Sweeteners ---
  { code: "D001", name: "Refined Cane Sugar", cat: "Sweeteners", kcal: 387, pro: 0.0, carb: 99.8, sugar: 99.8, addSugar: 99.8, fat: 0.0, sat: 0.0, trans: 0.0, na: 1, allergen: "" },
  { code: "D002", name: "Jaggery (Gud)", cat: "Sweeteners", kcal: 383, pro: 0.4, carb: 95.0, sugar: 85.0, addSugar: 85.0, fat: 0.1, sat: 0.0, trans: 0.0, na: 30, allergen: "" },
  { code: "D003", name: "Natural Honey", cat: "Sweeteners", kcal: 304, pro: 0.3, carb: 82.4, sugar: 82.1, addSugar: 82.1, fat: 0.0, sat: 0.0, trans: 0.0, na: 4, allergen: "" },
  { code: "D004", name: "Date Syrup / Dates Paste", cat: "Sweeteners", kcal: 282, pro: 2.5, carb: 75.0, sugar: 63.4, addSugar: 0.0, fat: 0.4, sat: 0.1, trans: 0.0, na: 2, allergen: "" },
  { code: "D005", name: "Brown Sugar / Khandsari", cat: "Sweeteners", kcal: 380, pro: 0.1, carb: 98.1, sugar: 97.0, addSugar: 97.0, fat: 0.0, sat: 0.0, trans: 0.0, na: 28, allergen: "" },
  { code: "D006", name: "Coconut Sugar", cat: "Sweeteners", kcal: 375, pro: 0.0, carb: 93.8, sugar: 90.0, addSugar: 90.0, fat: 0.0, sat: 0.0, trans: 0.0, na: 110, allergen: "" },
  { code: "D007", name: "Liquid Glucose / Maltodextrin", cat: "Sweeteners", kcal: 380, pro: 0.0, carb: 95.0, sugar: 20.0, addSugar: 20.0, fat: 0.0, sat: 0.0, trans: 0.0, na: 45, allergen: "" },

  // --- Edible Oils & Fats ---
  { code: "E001", name: "Edible Vegetable Oil (Sunflower)", cat: "Oils & Fats", kcal: 884, pro: 0.0, carb: 0.0, sugar: 0.0, addSugar: 0, fat: 100.0, sat: 10.3, trans: 0.2, na: 0, allergen: "" },
  { code: "E002", name: "Cow Ghee", cat: "Oils & Fats", kcal: 900, pro: 0.0, carb: 0.0, sugar: 0.0, addSugar: 0, fat: 99.8, sat: 62.0, trans: 2.5, na: 0, allergen: "Milk" },
  { code: "E003", name: "Mustard Oil (Kachi Ghani)", cat: "Oils & Fats", kcal: 884, pro: 0.0, carb: 0.0, sugar: 0.0, addSugar: 0, fat: 100.0, sat: 11.6, trans: 0.1, na: 0, allergen: "Mustard" },
  { code: "E004", name: "Groundnut (Peanut) Oil", cat: "Oils & Fats", kcal: 884, pro: 0.0, carb: 0.0, sugar: 0.0, addSugar: 0, fat: 100.0, sat: 16.9, trans: 0.1, na: 0, allergen: "Peanuts" },
  { code: "E005", name: "Coconut Oil", cat: "Oils & Fats", kcal: 892, pro: 0.0, carb: 0.0, sugar: 0.0, addSugar: 0, fat: 99.1, sat: 82.5, trans: 0.0, na: 0, allergen: "" },
  { code: "E006", name: "Palm / Palmolein Oil", cat: "Oils & Fats", kcal: 884, pro: 0.0, carb: 0.0, sugar: 0.0, addSugar: 0, fat: 100.0, sat: 49.3, trans: 0.3, na: 0, allergen: "" },
  { code: "E007", name: "Rice Bran Oil", cat: "Oils & Fats", kcal: 884, pro: 0.0, carb: 0.0, sugar: 0.0, addSugar: 0, fat: 100.0, sat: 19.7, trans: 0.2, na: 0, allergen: "" },
  { code: "E008", name: "Sesame (Til / Gingelly) Oil", cat: "Oils & Fats", kcal: 884, pro: 0.0, carb: 0.0, sugar: 0.0, addSugar: 0, fat: 100.0, sat: 14.2, trans: 0.1, na: 0, allergen: "Sesame" },
  { code: "E009", name: "Olive Oil (Extra Virgin)", cat: "Oils & Fats", kcal: 884, pro: 0.0, carb: 0.0, sugar: 0.0, addSugar: 0, fat: 100.0, sat: 13.8, trans: 0.0, na: 2, allergen: "" },

  // --- Nuts, Seeds & Dry Fruits ---
  { code: "F001", name: "Roasted Peanuts", cat: "Nuts & Seeds", kcal: 567, pro: 25.8, carb: 16.1, sugar: 4.7, addSugar: 0, fat: 49.2, sat: 6.8, trans: 0.0, na: 18, allergen: "Peanuts" },
  { code: "F002", name: "Almonds (Badam)", cat: "Nuts & Seeds", kcal: 579, pro: 21.2, carb: 21.6, sugar: 4.4, addSugar: 0, fat: 49.9, sat: 3.8, trans: 0.0, na: 1, allergen: "Tree Nuts (Almond)" },
  { code: "F003", name: "Cashew Nuts (Kaju)", cat: "Nuts & Seeds", kcal: 553, pro: 18.2, carb: 30.2, sugar: 5.9, addSugar: 0, fat: 43.9, sat: 7.8, trans: 0.0, na: 12, allergen: "Tree Nuts (Cashew)" },
  { code: "F004", name: "Pistachios (Pista)", cat: "Nuts & Seeds", kcal: 562, pro: 20.2, carb: 27.2, sugar: 7.7, addSugar: 0, fat: 45.3, sat: 5.9, trans: 0.0, na: 1, allergen: "Tree Nuts (Pistachio)" },
  { code: "F005", name: "Walnuts (Akhrot)", cat: "Nuts & Seeds", kcal: 654, pro: 15.2, carb: 13.7, sugar: 2.6, addSugar: 0, fat: 65.2, sat: 6.1, trans: 0.0, na: 2, allergen: "Tree Nuts (Walnut)" },
  { code: "F006", name: "Sesame Seeds (White Til)", cat: "Nuts & Seeds", kcal: 573, pro: 17.7, carb: 23.4, sugar: 0.3, addSugar: 0, fat: 49.7, sat: 7.0, trans: 0.0, na: 11, allergen: "Sesame" },
  { code: "F007", name: "Flax Seeds (Alsi)", cat: "Nuts & Seeds", kcal: 534, pro: 18.3, carb: 28.9, sugar: 1.6, addSugar: 0, fat: 42.2, sat: 3.7, trans: 0.0, na: 30, allergen: "" },
  { code: "F008", name: "Chia Seeds", cat: "Nuts & Seeds", kcal: 486, pro: 16.5, carb: 42.1, sugar: 0.0, addSugar: 0, fat: 30.7, sat: 3.3, trans: 0.0, na: 16, allergen: "" },
  { code: "F009", name: "Desiccated Coconut", cat: "Nuts & Seeds", kcal: 660, pro: 6.9, carb: 23.7, sugar: 7.4, addSugar: 0, fat: 64.5, sat: 57.2, trans: 0.0, na: 37, allergen: "" },
  { code: "F010", name: "Raisins (Kishmish)", cat: "Dry Fruits", kcal: 299, pro: 3.1, carb: 79.2, sugar: 59.2, addSugar: 0, fat: 0.5, sat: 0.1, trans: 0.0, na: 11, allergen: "" },
  { code: "F011", name: "Cocoa Powder (Unsweetened)", cat: "Nuts & Seeds", kcal: 228, pro: 19.6, carb: 57.9, sugar: 1.8, addSugar: 0, fat: 13.7, sat: 8.1, trans: 0.0, na: 21, allergen: "" },

  // --- Spices, Condiments & Salt ---
  { code: "G001", name: "Red Chilli Powder", cat: "Spices", kcal: 282, pro: 13.5, carb: 49.7, sugar: 7.2, addSugar: 0, fat: 14.3, sat: 2.5, trans: 0.0, na: 1640, allergen: "" },
  { code: "G002", name: "Turmeric Powder (Haldi)", cat: "Spices", kcal: 312, pro: 9.7, carb: 67.1, sugar: 3.2, addSugar: 0, fat: 3.3, sat: 1.8, trans: 0.0, na: 27, allergen: "" },
  { code: "G003", name: "Coriander Powder (Dhania)", cat: "Spices", kcal: 298, pro: 12.4, carb: 55.0, sugar: 0.9, addSugar: 0, fat: 17.8, sat: 1.0, trans: 0.0, na: 35, allergen: "" },
  { code: "G004", name: "Cumin Powder (Jeera)", cat: "Spices", kcal: 375, pro: 17.8, carb: 44.2, sugar: 2.3, addSugar: 0, fat: 22.3, sat: 1.5, trans: 0.0, na: 168, allergen: "" },
  { code: "G005", name: "Black Pepper Powder (Kali Mirch)", cat: "Spices", kcal: 251, pro: 10.4, carb: 64.0, sugar: 0.6, addSugar: 0, fat: 3.3, sat: 1.4, trans: 0.0, na: 20, allergen: "" },
  { code: "G006", name: "Mustard Seeds (Rai / Sarson)", cat: "Spices", kcal: 508, pro: 26.1, carb: 28.1, sugar: 6.8, addSugar: 0, fat: 36.2, sat: 2.0, trans: 0.0, na: 13, allergen: "Mustard" },
  { code: "G007", name: "Garam Masala Blend", cat: "Spices", kcal: 342, pro: 11.8, carb: 54.0, sugar: 3.5, addSugar: 0, fat: 14.2, sat: 2.1, trans: 0.0, na: 95, allergen: "" },
  { code: "G008", name: "Dry Mango Powder (Amchur)", cat: "Spices", kcal: 290, pro: 3.0, carb: 70.0, sugar: 30.0, addSugar: 0, fat: 1.5, sat: 0.3, trans: 0.0, na: 110, allergen: "" },
  { code: "G009", name: "Ginger Powder (Saunth)", cat: "Spices", kcal: 335, pro: 9.0, carb: 71.6, sugar: 3.4, addSugar: 0, fat: 4.2, sat: 2.6, trans: 0.0, na: 27, allergen: "" },
  { code: "G010", name: "Garlic Powder", cat: "Spices", kcal: 331, pro: 16.6, carb: 72.7, sugar: 2.4, addSugar: 0, fat: 0.7, sat: 0.2, trans: 0.0, na: 60, allergen: "" },
  { code: "G011", name: "Onion Powder", cat: "Spices", kcal: 341, pro: 10.4, carb: 79.1, sugar: 6.6, addSugar: 0, fat: 1.0, sat: 0.2, trans: 0.0, na: 73, allergen: "" },
  { code: "G012", name: "Green Cardamom (Elaichi)", cat: "Spices", kcal: 311, pro: 10.8, carb: 68.5, sugar: 0.0, addSugar: 0, fat: 6.7, sat: 0.7, trans: 0.0, na: 18, allergen: "" },
  { code: "G013", name: "Cinnamon Powder (Dalchini)", cat: "Spices", kcal: 247, pro: 4.0, carb: 80.6, sugar: 2.2, addSugar: 0, fat: 1.2, sat: 0.3, trans: 0.0, na: 10, allergen: "" },
  { code: "G014", name: "Asafoetida (Hing Compounded)", cat: "Spices", kcal: 297, pro: 4.0, carb: 67.8, sugar: 0.0, addSugar: 0, fat: 1.1, sat: 0.2, trans: 0.0, na: 10, allergen: "Wheat (Gluten)" },
  { code: "G015", name: "Chaat Masala", cat: "Spices", kcal: 215, pro: 6.5, carb: 42.0, sugar: 8.0, addSugar: 0, fat: 4.5, sat: 0.8, trans: 0.0, na: 12500, allergen: "" },
  { code: "H001", name: "Iodised Salt", cat: "Salt & Bases", kcal: 0, pro: 0.0, carb: 0.0, sugar: 0.0, addSugar: 0, fat: 0.0, sat: 0.0, trans: 0.0, na: 38758, allergen: "" },
  { code: "H002", name: "Black Salt (Kala Namak)", cat: "Salt & Bases", kcal: 0, pro: 0.0, carb: 0.0, sugar: 0.0, addSugar: 0, fat: 0.0, sat: 0.0, trans: 0.0, na: 36800, allergen: "" },
  { code: "H003", name: "Water (Potable)", cat: "Salt & Bases", kcal: 0, pro: 0.0, carb: 0.0, sugar: 0.0, addSugar: 0, fat: 0.0, sat: 0.0, trans: 0.0, na: 0, allergen: "" },
  { code: "H004", name: "Tamarind Pulp", cat: "Condiments", kcal: 239, pro: 2.8, carb: 62.5, sugar: 38.8, addSugar: 0, fat: 0.6, sat: 0.3, trans: 0.0, na: 28, allergen: "" },
  { code: "H005", name: "Tomato Paste / Concentrate", cat: "Condiments", kcal: 82, pro: 4.3, carb: 18.9, sugar: 12.2, addSugar: 0, fat: 0.5, sat: 0.1, trans: 0.0, na: 98, allergen: "" }
];

/**
 * FSSAI INS Food Additives library with functional classes and regulatory notes.
 */
export const ADDITIVES = [
  { code: "INS 202", cls: "Preservative", name: "Potassium Sorbate", allergen: "", note: "" },
  { code: "INS 211", cls: "Preservative", name: "Sodium Benzoate", allergen: "", note: "" },
  { code: "INS 223", cls: "Preservative", name: "Sodium Metabisulphite", allergen: "Sulphite (if ≥10 mg/kg)", note: "" },
  { code: "INS 260", cls: "Acidity Regulator", name: "Acetic Acid", allergen: "", note: "" },
  { code: "INS 296", cls: "Acidity Regulator", name: "Malic Acid", allergen: "", note: "" },
  { code: "INS 300", cls: "Antioxidant", name: "Ascorbic Acid (Vitamin C)", allergen: "", note: "" },
  { code: "INS 307", cls: "Antioxidant", name: "Tocopherol (Mixed)", allergen: "Soy", note: "" },
  { code: "INS 319", cls: "Antioxidant", name: "TBHQ", allergen: "", note: "" },
  { code: "INS 322(i)", cls: "Emulsifier", name: "Soy Lecithin", allergen: "Soy", note: "" },
  { code: "INS 330", cls: "Acidity Regulator", name: "Citric Acid", allergen: "", note: "" },
  { code: "INS 331(iii)", cls: "Acidity Regulator", name: "Trisodium Citrate", allergen: "", note: "" },
  { code: "INS 407", cls: "Stabilizer / Thickener", name: "Carrageenan", allergen: "", note: "" },
  { code: "INS 412", cls: "Thickener / Stabilizer", name: "Guar Gum", allergen: "", note: "" },
  { code: "INS 415", cls: "Thickener / Stabilizer", name: "Xanthan Gum", allergen: "", note: "" },
  { code: "INS 440", cls: "Gelling Agent", name: "Pectin", allergen: "", note: "" },
  { code: "INS 471", cls: "Emulsifier", name: "Mono- and Diglycerides of Fatty Acids", allergen: "", note: "" },
  { code: "INS 500(ii)", cls: "Raising Agent", name: "Sodium Bicarbonate (Baking Soda)", allergen: "", note: "" },
  { code: "INS 503(ii)", cls: "Raising Agent", name: "Ammonium Bicarbonate", allergen: "", note: "" },
  { code: "INS 551", cls: "Anti-caking Agent", name: "Silicon Dioxide", allergen: "", note: "" },
  { code: "INS 621", cls: "Flavour Enhancer", name: "Monosodium Glutamate (MSG)", allergen: "", note: "Contains added MSG — not recommended for infants below 12 months & pregnant women." },
  { code: "INS 627", cls: "Flavour Enhancer", name: "Disodium Guanylate", allergen: "", note: "" },
  { code: "INS 631", cls: "Flavour Enhancer", name: "Disodium Inosinate", allergen: "", note: "" },
  { code: "INS 950", cls: "Sweetener", name: "Acesulfame Potassium", allergen: "", note: "Contains artificial sweetener; not recommended for children." },
  { code: "INS 951", cls: "Sweetener", name: "Aspartame", allergen: "", note: "Contains Aspartame (for phenylketonurics); not recommended for children, pregnant or lactating women." },
  { code: "INS 955", cls: "Sweetener", name: "Sucralose", allergen: "", note: "Contains Sucralose; not recommended for children." },
  { code: "INS 960", cls: "Sweetener", name: "Steviol Glycosides (Stevia)", allergen: "", note: "" }
];

const byCode = code => DEFAULT_DB.find(d => d.code === code);

export const DEFAULT_RECIPE = [
  { name: byCode("A001").name, wt: 75, data: byCode("A001") },
  { name: byCode("E001").name, wt: 15, data: byCode("E001") },
  { name: byCode("G001").name, wt: 8, data: byCode("G001") },
  { name: byCode("H001").name, wt: 2, data: byCode("H001") }
];
