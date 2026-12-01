// Checks WCAG 2.x contrast for every text/UI colour pair on the site.
// Run with: npm run check:contrast
// Keep these values in sync with src/styles/globals.css (only three colours).

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const TEXT = 4.5;
const UI = 3; // focus outlines, icons

const blue = "#003797";
const blueLight = "#165cc4"; // light end of the hero gradient
const navy = "#10213d";
const bg = "#f4f7fc";
const white = "#ffffff";

// [label, foreground, background, required ratio]
const pairs = [
  ["navy text on white (cards, white sections, header)", navy, white, TEXT],
  ["navy text on the light background", navy, bg, TEXT],
  ["blue links and icons on white", blue, white, TEXT],
  ["blue icons on the light icon tile", blue, bg, TEXT],
  ["white text on blue buttons", white, blue, TEXT],
  ["white on navy (blue button hover)", white, navy, TEXT],
  ["white hero text on #165CC4 (lightest point)", white, blueLight, TEXT],
  ["white hero text on #003797", white, blue, TEXT],
  ["blue on white hero button", blue, white, TEXT],
  ["blue on white hero button hover (#F4F7FC)", blue, bg, TEXT],
  ["blue focus outline on white", blue, white, UI],
  ["blue focus outline on the light background", blue, bg, UI],
  ["white focus outline on the hero (lightest point)", white, blueLight, UI],
];

let failures = 0;
for (const [label, fg, bgc, min] of pairs) {
  const ratio = contrast(fg, bgc);
  const ok = ratio >= min;
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${ratio.toFixed(2).padStart(5)}:1  (min ${min})  ${label}  ${fg} on ${bgc}`);
}

if (failures) {
  console.error(`\n${failures} pair(s) fail WCAG AA.`);
  process.exit(1);
}
console.log("\nAll pairs pass WCAG AA.");
