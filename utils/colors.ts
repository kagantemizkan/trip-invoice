/**
 * Generate a random pastel color as a hex string.
 * Pastel colors are produced by using a random hue with moderate saturation
 * and high lightness in HSL, then converted to hex.
 */
export function getRandomPastelColor(): string {
  const hue = Math.floor(Math.random() * 360); // 0 - 359
  const saturation = 0.5 + Math.random() * 0.1; // 0.50 - 0.60 (moderate)
  const lightness = 0.82 + Math.random() * 0.08; // 0.82 - 0.90 (high)

  const { r, g, b } = hslToRgb(hue, saturation, lightness);
  return rgbToHex(r, g, b);
}

function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hPrime = h / 60;
  const x = c * (1 - Math.abs((hPrime % 2) - 1));

  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (hPrime >= 0 && hPrime < 1) {
    r1 = c;
    g1 = x;
  } else if (hPrime >= 1 && hPrime < 2) {
    r1 = x;
    g1 = c;
  } else if (hPrime >= 2 && hPrime < 3) {
    g1 = c;
    b1 = x;
  } else if (hPrime >= 3 && hPrime < 4) {
    g1 = x;
    b1 = c;
  } else if (hPrime >= 4 && hPrime < 5) {
    r1 = x;
    b1 = c;
  } else {
    r1 = c;
    b1 = x;
  }

  const m = l - c / 2;
  const r = Math.round((r1 + m) * 255);
  const g = Math.round((g1 + m) * 255);
  const b = Math.round((b1 + m) * 255);
  return { r, g, b };
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (v: number) => v.toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export default getRandomPastelColor;
