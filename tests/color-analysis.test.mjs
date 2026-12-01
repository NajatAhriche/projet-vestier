import test from "node:test";
import assert from "node:assert/strict";
import {
  classifyPixelColor,
  extractDominantColors,
} from "../public/js/wardrobe/color-analysis.js";

function createMockImageCanvas(pixelAt) {
  const size = 160;
  const data = new Uint8ClampedArray(size * size * 4);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const [r, g, b, a = 255] = pixelAt(x, y, size);
      const idx = (y * size + x) * 4;
      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
      data[idx + 3] = a;
    }
  }
  const previousDocument = globalThis.document;
  globalThis.document = {
    createElement(tag) {
      if (tag !== "canvas") throw new Error(`Unexpected tag: ${tag}`);
      return {
        width: size,
        height: size,
        getContext() {
          return {
            fillStyle: "#fff",
            fillRect() {},
            drawImage() {},
            getImageData() {
              return { data };
            },
          };
        },
      };
    },
  };
  return () => {
    globalThis.document = previousDocument;
  };
}

test("classifyPixelColor distingue le blanc neutre du beige chaud", () => {
  assert.equal(classifyPixelColor(255, 255, 255), "blanc");
  assert.equal(classifyPixelColor(235, 240, 248), "blanc");
  assert.equal(classifyPixelColor(198, 202, 210), "blanc");
  assert.equal(classifyPixelColor(185, 175, 155), "beige");
  assert.equal(classifyPixelColor(215, 200, 170), "beige");
  assert.equal(classifyPixelColor(115, 145, 200), "bleu ciel");
  assert.equal(classifyPixelColor(70, 105, 170), "bleu");
});

test("extractDominantColors détecte blanc et bleu à motifs pour une chemise à carreaux sur fond beige et pantalon beige", () => {
  const restore = createMockImageCanvas((x, y, size) => {
    // Pantalon beige dans le tiers inférieur
    if (y >= size * 0.65) return [198, 185, 162];
    // Chemise à carreaux blanc et bleu centrée sur le haut
    if (x >= size * 0.24 && x <= size * 0.76 && y >= size * 0.12 && y < size * 0.65) {
      const isBlueSquare = (Math.floor(x / 4) + Math.floor(y / 4)) % 2 === 0;
      return isBlueSquare ? [95, 130, 185] : [235, 238, 242];
    }
    // Mur beige en arrière-plan
    return [182, 168, 142];
  });

  try {
    const result = extractDominantColors({}, "haut");
    assert.equal(result.pattern, "motif");
    assert.ok(result.colors.includes("blanc"), `Attendu blanc dans ${result.colors}`);
    assert.ok(result.colors.includes("bleu"), `Attendu bleu dans ${result.colors}`);
    assert.ok(!result.colors.includes("beige"), `Ne doit pas contenir beige : ${result.colors}`);
  } finally {
    restore();
  }
});

test("extractDominantColors conserve le beige réel pour un manteau beige uni", () => {
  const restore = createMockImageCanvas((x, y, size) => {
    if (x >= size * 0.2 && x <= size * 0.8 && y >= size * 0.2 && y <= size * 0.85) {
      return [210, 200, 178];
    }
    return [245, 245, 245];
  });

  try {
    const result = extractDominantColors({}, "manteau");
    assert.equal(result.colors, "beige");
    assert.equal(result.pattern, "uni");
  } finally {
    restore();
  }
});
