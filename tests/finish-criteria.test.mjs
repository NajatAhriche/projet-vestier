import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { sanitizeOutfitForStorage } from "../public/js/shared/outfit-generator.js";
import { isSafeImageUrl } from "../public/js/core/ui-utils.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFile(resolve(root, path), "utf8");

test("sanitizeOutfitForStorage produit une entrée conforme aux règles Firestore", () => {
  const sanitized = sanitizeOutfitForStorage({
    id: "outfit-1",
    dayKey: "monday",
    name: "Lundi",
    style: "Chic",
    styleBadge: "Chic",
    pieces: [{ id: "1", name: "Chemise blanche" }],
    description: "Tenue chic",
    manque: null,
    weather: { min: 10, max: 16, rain: 0 },
    weatherSummary: "Météo : Ensoleillé",
    repaired: true,
    _editHistory: ["1|2"],
    extraUnknown: "ignored",
  });

  const allowedKeys = new Set([
    "id",
    "dayKey",
    "name",
    "style",
    "styleBadge",
    "pieces",
    "missingSlots",
    "description",
    "manque",
    "weather",
    "weatherSummary",
    "isError",
    "isSkipped",
  ]);

  assert.equal(sanitized.style, "chic");
  assert.equal(sanitized.styleBadge, "Chic");
  assert.equal("repaired" in sanitized, false);
  assert.equal("_editHistory" in sanitized, false);
  assert.equal("extraUnknown" in sanitized, false);
  for (const key of Object.keys(sanitized)) {
    assert.ok(allowedKeys.has(key), `Champ inattendu : ${key}`);
  }
});

test("aucune page HTML ne contient de lien mort href=\"#\"", async () => {
  const pages = [
    "public/index.html",
    "public/login.html",
    "public/wardrobe.html",
    "public/outfits.html",
    "public/trip.html",
    "public/404.html",
  ];
  for (const page of pages) {
    const html = await read(page);
    assert.doesNotMatch(html, /href="#"/, `${page} ne doit contenir aucun lien mort href="#"`);
  }
});

test("la garde-robe modifie aussi un vêtement affiché via un filtre de catégorie", async () => {
  const wardrobeJs = await read("public/js/wardrobe/wardrobe.js");
  const wardrobeHtml = await read("public/wardrobe.html");

  assert.match(wardrobeJs, /function findLoadedClothById\(clothId\)/);
  assert.match(wardrobeJs, /categoryClothes\.find/);
  assert.match(wardrobeJs, /findLoadedClothById\(editButton\.dataset\.editCloth\)/);
  assert.doesNotMatch(wardrobeHtml, /Chemise noir à motifs/);
});

test("le planning hebdomadaire assainit les tenues avant sauvegarde et sans confirm natif", async () => {
  const outfitsJs = await read("public/js/outfits/index.js");

  assert.match(outfitsJs, /outfits:\s*outfits\.slice\(0,\s*7\)\.map\(sanitizeOutfitForStorage\)/);
  assert.match(outfitsJs, /hasErrors = latestGeneratedOutfits\.some\(\(outfit\) => outfit\.isError\)/);
  assert.doesNotMatch(outfitsJs, /window\.confirm\(/);
});

test("tous les assets statiques déclarés dans sw.js existent", async () => {
  const swJs = await read("public/sw.js");
  const assetsBlock = swJs.match(/const STATIC_ASSETS = \[([\s\S]*?)\];/)?.[1] || "";
  const entries = [...assetsBlock.matchAll(/"([^"]+)"/g)].map((m) => m[1]);

  assert.ok(entries.includes("./js/auth/account-settings.js"));
  assert.ok(entries.includes("./js/wardrobe/wardrobe-query.js"));
  for (const asset of entries) {
    const relative = asset === "./" ? "public/index.html" : `public/${asset.replace(/^\.\//, "")}`;
    await access(resolve(root, relative));
  }
});

test("isSafeImageUrl n'accepte que les URLs HTTPS ou assets locaux", () => {
  assert.equal(isSafeImageUrl("https://res.cloudinary.com/demo/img.webp"), true);
  assert.equal(isSafeImageUrl("./assets/img/fashion-editorial-960.webp"), true);
  assert.equal(isSafeImageUrl("javascript:alert(1)"), false);
  assert.equal(isSafeImageUrl("data:text/html,<script>alert(1)</script>"), false);
  assert.equal(isSafeImageUrl("http://example.com/a.jpg"), false);
});

test("la garde-robe appelle la validation serveur et les règles Firestore vérifient imageUrl HTTPS", async () => {
  const wardrobeJs = await read("public/js/wardrobe/wardrobe.js");
  const rules = await read("firestore.rules");

  assert.match(wardrobeJs, /validateClothOnServer\(/);
  assert.match(rules, /data\.imageUrl\.matches\('\^https:\/\/\.\*'\)/);
});
