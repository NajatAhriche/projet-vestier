/**
 * Catalogue de pièces d'exemple : 26 vraies photos produits (Unsplash, sans
 * mannequin) couvrant hauts, vestes, bas, chaussures et accessoires, femme et
 * homme. Installées dans le dressing de l'utilisateur à sa demande, elles se
 * comportent comme des pièces normales : le générateur de tenues les utilise.
 */
import { TYPE_TO_SLOT } from "./outfit-matcher.js";

export const CATALOG_ID_PREFIX = "styleai-catalog-";
export const LEGACY_DEMO_IDS = ["shirt", "sweater", "trousers", "loafers", "tee", "hoodie", "jeans", "sneakers", "coat"]
  .map((key) => `styleai-demo-${key}`);
const IMG = "/assets/img/catalog/";

const item = (key, name, category, type, colors, description, pattern = "uni") => ({
  key,
  name,
  category,
  type,
  slot: TYPE_TO_SLOT[type] || null,
  colors,
  pattern,
  description,
  photo: `${IMG}${key}.jpg`,
});

export const EXAMPLE_CATALOG = [
  // Hauts
  item("tshirt-blanc", "T-shirt col rond blanc", "haut", "t-shirt", "blanc", "Coton épais, coupe droite. La base de toutes les tenues."),
  item("tshirt-noir", "T-shirt imprimé noir", "haut", "t-shirt", "noir", "Petit logo rond sur la poitrine, coupe décontractée.", "motif"),
  item("tshirt-bleu-ciel", "T-shirt chiné bleu ciel", "haut", "t-shirt", "bleu ciel", "Jersey chiné léger, manches courtes."),
  item("chemise-blanche", "Chemise en popeline blanche", "haut", "chemise", "blanc", "Col classique, à porter seule ou sous un pull."),
  item("chemise-jean", "Chemise en jean à pois", "haut", "chemise", "bleu", "Denim léger à micro-pois, manches retroussables.", "motif"),
  item("pull-maille-beige", "Pull en grosse maille", "haut", "pull", "beige", "Maille chaude et douce, col rond."),
  item("sweat-blanc", "Sweat molletonné", "haut", "sweat", "blanc", "Molleton brossé, col rond, coupe relax."),
  item("pull-poncho-ecru", "Pull poncho ajouré", "haut", "pull", "beige", "Maille ajourée à franges, esprit bohème."),
  // Vestes
  item("perfecto-noir", "Perfecto en cuir", "manteau", "veste", "noir", "Zips argentés, col cranté. L’indispensable rock."),
  item("bomber-rouille", "Bomber satiné", "manteau", "veste", "orange", "Nylon satiné couleur rouille, poignets côtelés."),
  // Bas
  item("jean-brut", "Jean droit brut", "bas", "jean", "bleu marine", "Denim brut foncé, coupe droite."),
  item("jean-clair", "Jean délavé", "bas", "jean", "bleu ciel", "Denim clair, coupe regular."),
  // Chaussures
  item("baskets-blanches", "Baskets chunky", "chaussures", "baskets", "blanc", "Semelle épaisse, empiècements colorés."),
  item("bottines-marron", "Bottines à lacets en cuir", "chaussures", "bottes", "marron", "Cuir patiné, semelle crantée."),
  item("chaussures-boucles-marron", "Chaussures à boucles en cuir", "chaussures", "chaussures-ville", "marron", "Double boucle, bout fleuri. Pour les tenues habillées."),
  item("escarpins-noirs", "Escarpins pointus", "chaussures", "chaussures-ville", "noir", "Cuir verni, talon aiguille."),
  item("escarpins-marine", "Escarpins en daim", "chaussures", "chaussures-ville", "bleu marine", "Daim, talon doré."),
  // Accessoires
  item("sac-rouge", "Sac à main structuré", "accessoires", "sac", "rouge", "Cuir lisse, fermoir métal argenté."),
  item("sac-osier", "Panier en osier et cuir", "accessoires", "sac", "orange", "Osier tressé, rabat en cuir."),
  item("sac-bandouliere-camel", "Sac bandoulière", "accessoires", "sac", "marron", "Cuir grainé, format compact."),
  item("sac-bleu-canard", "Sac cartable", "accessoires", "sac", "bleu", "Cuir bleu canard, fermoir doré."),
  item("sac-dos-marine", "Sac à dos", "accessoires", "sac", "bleu marine", "Toile déperlante, poche frontale."),
  item("ceinture-cuir", "Ceinture en cuir", "accessoires", "ceinture", "marron", "Cuir surpiqué, boucle argentée."),
  item("lunettes-rondes", "Lunettes de soleil rondes", "accessoires", "autre", "noir", "Monture fine dorée, verres teintés."),
  item("montre-blanche", "Montre connectée", "accessoires", "autre", "blanc", "Bracelet silicone."),
  item("casquette-grise", "Casquette délavée", "accessoires", "autre", "gris", "Coton délavé, visière courbe."),
];

export function catalogDocId(piece) {
  return `${CATALOG_ID_PREFIX}${piece.key}`;
}

/** Données Firestore d'une pièce du catalogue (conformes à isValidCloth). */
export function toClothData(piece) {
  return {
    name: piece.name,
    category: piece.category,
    type: piece.type,
    slot: piece.slot,
    pattern: piece.pattern,
    colors: piece.colors,
    colorSource: "user",
    colorConfidence: "certain",
    isContradictory: false,
    description: piece.description,
    // Pas d'imageUrl : firestore.rules n'accepte que des URL https.
    // La photo locale est retrouvée via catalogKey (voir demo-wardrobe.js).
    imageUrl: null,
    catalogKey: piece.key,
  };
}
