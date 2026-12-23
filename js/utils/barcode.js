/**
 * Pure client-side EAN-13 and Code-128B SVG barcode generator (zero dependencies).
 */

const EAN_L = [
  "0001101", "0011001", "0010011", "0111101", "0100011",
  "0110001", "0101111", "0111011", "0110111", "0001011"
];
const EAN_G = [
  "0100111", "0110011", "0011011", "0100001", "0011101",
  "0111001", "0000101", "0010001", "0001001", "0010111"
];
const EAN_R = [
  "1110010", "1100110", "1101100", "1000010", "1011100",
  "1001110", "1010000", "1000100", "1001000", "1110100"
];
const EAN_PARITY = [
  "LLLLLL", "LLGLGG", "LLGGLG", "LLGGGL", "LGLLGG",
  "LGGLLG", "LGGGLL", "LGLGLG", "LGLGGL", "LGGLGL"
];

export function computeEAN13CheckDigit(digits12) {
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += Number(digits12[i]) * (i % 2 === 0 ? 1 : 3);
  }
  return (10 - (sum % 10)) % 10;
}

export function normalizeEAN13(input) {
  const digits = String(input || "").replace(/\D/g, "");
  if (digits.length < 12) return null;
  const d12 = digits.slice(0, 12);
  return d12 + String(computeEAN13CheckDigit(d12));
}

function buildEAN13SVG(code13, width = 176, height = 56) {
  const first = Number(code13[0]);
  const pattern = EAN_PARITY[first];
  let bits = "101"; // left guard

  for (let i = 1; i <= 6; i++) {
    const d = Number(code13[i]);
    bits += pattern[i - 1] === "L" ? EAN_L[d] : EAN_G[d];
  }
  bits += "01010"; // center guard
  for (let i = 7; i <= 12; i++) {
    bits += EAN_R[Number(code13[i])];
  }
  bits += "101"; // right guard

  const quiet = 8;
  const totalModules = bits.length + quiet * 2;
  const moduleW = width / totalModules;
  const barH = height - 14;
  const guardH = height - 8;

  let rects = "";
  for (let i = 0; i < bits.length; i++) {
    if (bits[i] === "1") {
      const isGuard = i < 3 || (i >= 45 && i < 50) || i >= 92;
      const x = (quiet + i) * moduleW;
      rects += `<rect x="${x.toFixed(2)}" y="2" width="${(moduleW + 0.05).toFixed(2)}" height="${isGuard ? guardH : barH}" fill="#000"/>`;
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges">
    <rect width="${width}" height="${height}" fill="#fff"/>
    ${rects}
    <text x="${(width / 2).toFixed(1)}" y="${height - 1}" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="9.5" letter-spacing="1.2" fill="#000">${code13}</text>
  </svg>`;
}

// Code-128B patterns (values 0..106)
const C128_PATTERNS = [
  "212222","222122","222221","121223","121322","131222","122213","122312","132212","221213",
  "221312","231212","112232","122132","122231","113222","123122","123221","223211","221132",
  "221231","213212","223112","312131","311222","321122","321221","312212","322112","322211",
  "212123","212321","232121","111323","131123","131321","112313","132113","132311","211313",
  "231113","231311","112133","112331","132131","113123","113321","133121","313121","211331",
  "231131","213113","213311","213131","311123","311321","331121","312113","312311","332111",
  "314111","221411","431111","111224","111422","121124","121421","141122","141221","112214",
  "112412","122114","122411","142112","142211","241211","221114","413111","241112","134111",
  "111242","121142","121241","114212","124112","124211","411212","421112","421211","212141",
  "214121","412121","111143","111341","131141","114113","114311","411113","411311","113141",
  "114131","311141","411131","211412","211214","211232","2331112"
];

function buildCode128BSVG(rawText, width = 176, height = 56) {
  const safe = String(rawText || "890123456789").replace(/[^\x20-\x7E]/g, "").slice(0, 18) || "LC-SKU";
  const codes = [104]; // Start B
  let checksum = 104;

  for (let i = 0; i < safe.length; i++) {
    const val = safe.charCodeAt(i) - 32;
    codes.push(val);
    checksum += val * (i + 1);
  }
  codes.push(checksum % 103);
  codes.push(106); // Stop

  const pattern = codes.map(c => C128_PATTERNS[c]).join("");
  let totalModules = 16; // quiet zones (8 each side)
  for (const ch of pattern) totalModules += Number(ch);

  const moduleW = width / totalModules;
  const barH = height - 15;
  let x = 8 * moduleW;
  let rects = "";

  for (let i = 0; i < pattern.length; i++) {
    const w = Number(pattern[i]) * moduleW;
    if (i % 2 === 0) {
      rects += `<rect x="${x.toFixed(2)}" y="2" width="${(w + 0.05).toFixed(2)}" height="${barH}" fill="#000"/>`;
    }
    x += w;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges">
    <rect width="${width}" height="${height}" fill="#fff"/>
    ${rects}
    <text x="${(width / 2).toFixed(1)}" y="${height - 1}" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="9" fill="#000">${safe.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</text>
  </svg>`;
}

/**
 * Generates an EAN-13 barcode SVG if the input has 12–13 digits,
 * otherwise falls back cleanly to a scannable Code-128B barcode SVG.
 */
export function generateBarcodeSVG(code, width = 176, height = 56) {
  const ean = normalizeEAN13(code);
  if (ean) {
    return { svg: buildEAN13SVG(ean, width, height), format: "EAN-13", value: ean };
  }
  const clean = String(code || "8901234567890").trim();
  return { svg: buildCode128BSVG(clean, width, height), format: "Code-128", value: clean };
}
