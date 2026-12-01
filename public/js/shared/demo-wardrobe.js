// Photos des pièces de démonstration (catalogue Myntra ; « hq/ » : photos Unsplash en haute définition).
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

export function getClothPhotoUrl(cloth) {
  if (cloth.imageUrl) return cloth.imageUrl;
  const photo = demoPhotos.get(cloth.id);
  return photo ? `/assets/img/demo/${photo}.jpg` : null;
}
