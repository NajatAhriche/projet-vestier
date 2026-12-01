// Photos des pièces sans adresse d'image propre :
// - pièces de démonstration historiques (catalogue Myntra ; « hq/ » : Unsplash HD) ;
// - pièces du catalogue d'exemple (`styleai-catalog-*`), servies localement.
const demoPhotos = new Map([
  ["styleai-demo-shirt", "hq/shirt"],
  ["styleai-demo-sweater", "sweater"],
  ["styleai-demo-trousers", "trousers"],
  ["styleai-demo-loafers", "loafers"],
  ["styleai-demo-tee", "hq/tee"],
  ["styleai-demo-hoodie", "hoodie"],
  ["styleai-demo-jeans", "hq/jeans"],
  ["styleai-demo-sneakers", "sneakers"],
  ["styleai-demo-coat", "coat"],
]);

const CATALOG_PREFIX = "styleai-catalog-";
const SAFE_URL = /^https:\/\//i;
const SAFE_KEY = /^[a-z0-9-]{1,60}$/;

export function getClothPhotoUrl(cloth) {
  const url = typeof cloth?.imageUrl === "string" ? cloth.imageUrl.trim() : "";
  if (SAFE_URL.test(url)) return url;
  const catalogKey = cloth?.catalogKey ||
    (cloth?.id?.startsWith(CATALOG_PREFIX) ? cloth.id.slice(CATALOG_PREFIX.length) : null);
  if (catalogKey && SAFE_KEY.test(catalogKey)) return `/assets/img/catalog/${catalogKey}.jpg`;
  const photo = demoPhotos.get(cloth?.id);
  return photo ? `/assets/img/demo/${photo}.jpg` : null;
}
