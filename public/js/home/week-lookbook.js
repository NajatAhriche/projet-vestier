/**
 * Lookbook d'inspiration de la semaine (femme / homme).
 *
 * Contenu éditorial statique : chaque look est une vraie photo de mannequin
 * (Unsplash), décrite pièce par pièce, avec sa palette et la règle d'accord des
 * couleurs qui la rend cohérente. Ces looks servent d'exemples quand le dressing
 * est encore vide (page d’accueil) ; ils ne passent pas par le générateur de tenues et ne sont
 * donc pas soumis aux règles de composition de `outfit-matcher.js`.
 */

const DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
const IMG = "assets/img/looks/";

const piece = (slot, name, color, hex) => ({ slot, name, color, hex });

export const LOOKBOOK = {
  femme: [
    {
      style: "Chic",
      title: "Le manteau poudré",
      photo: "f-pink-coat.jpg",
      alt: "Femme en manteau long rose poudré, foulard imprimé, collants et bottines noirs, sous des arcades",
      occasion: "Bureau, rendez-vous",
      trend: "Pastels d’hiver",
      pieces: [
        piece("Couche", "Manteau long droit", "Rose poudré", "#e3b7b4"),
        piece("Accessoire", "Foulard imprimé", "Beige & rose", "#cdb59c"),
        piece("Bas", "Collant opaque", "Noir", "#1f1f22"),
        piece("Chaussures", "Bottines à talon", "Noir", "#2a2a2d"),
      ],
      rule: "Pastel + noir",
      why: "Le noir des jambes et des bottines structure la douceur du rose : la silhouette reste nette et élégante.",
    },
    {
      style: "Minimaliste",
      title: "Total black",
      photo: "f-black-knit.jpg",
      alt: "Femme en pull col roulé noir et jupe midi noire matelassée, collier chaîne argenté",
      occasion: "Réunion, dîner",
      trend: "Monochrome",
      pieces: [
        piece("Haut", "Pull col roulé fin", "Noir", "#1c1c1f"),
        piece("Bas", "Jupe midi matelassée à nouer", "Noir", "#2b2b2f"),
        piece("Accessoire", "Collier chaîne", "Argent", "#b9bcc0"),
      ],
      rule: "Monochrome",
      why: "Une seule couleur de la tête aux pieds allonge la silhouette ; la matière (maille, matelassé) et le bijou argent apportent le relief.",
    },
    {
      style: "Casual",
      title: "Carreaux & bordeaux",
      photo: "f-plaid-coat.jpg",
      alt: "Femme en manteau à carreaux vert sapin et bleu nuit, tenant un sac bordeaux clouté, dans la rue",
      occasion: "Ville, week-end",
      trend: "Carreaux oversize",
      pieces: [
        piece("Couche", "Manteau à carreaux oversize", "Vert sapin & bleu nuit", "#1f3a3a"),
        piece("Bas", "Pantalon slim", "Noir", "#202022"),
        piece("Accessoire", "Sac clouté", "Bordeaux", "#6e2633"),
      ],
      rule: "Tons froids + accent chaud",
      why: "Le vert et le bleu nuit sont voisins sur le cercle chromatique ; le bordeaux, plus chaud, devient le point focal sans casser l’harmonie.",
    },
    {
      style: "Streetwear",
      title: "Camaïeu de bleus",
      photo: "f-blue-coat.jpg",
      alt: "Femme en manteau bleu ciel oversize sur robe en jean, sac banane rose et bottines blanches devant une cathédrale",
      occasion: "Balade, voyage",
      trend: "Volumes amples",
      pieces: [
        piece("Couche", "Manteau oversize", "Bleu ciel", "#9fc0de"),
        piece("Haut", "Robe-chemise en jean", "Bleu denim", "#5f7fa8"),
        piece("Accessoire", "Sac banane", "Rose poudré", "#e2b2ad"),
        piece("Chaussures", "Bottines", "Blanc", "#f1efea"),
      ],
      rule: "Camaïeu + touche pastel",
      why: "Plusieurs nuances de bleu superposées créent de la profondeur ; le rose pâle du sac répond doucement au bleu ciel.",
    },
    {
      style: "Chic",
      title: "Total white",
      photo: "f-white-tailoring.jpg",
      alt: "Femme en débardeur blanc et pantalon large blanc ceinturé, sandales nude, devant un mur dessiné",
      occasion: "Déjeuner, afterwork",
      trend: "Pantalon large",
      pieces: [
        piece("Haut", "Débardeur côtelé", "Blanc", "#f4f2ee"),
        piece("Bas", "Pantalon large à ceinture", "Écru", "#ece6da"),
        piece("Chaussures", "Sandales fines", "Nude", "#d8b9a0"),
        piece("Accessoire", "Lunettes de soleil", "Noir", "#222"),
      ],
      rule: "Ton sur ton clair",
      why: "Blanc et écru se fondent en une seule ligne verticale ; le nude des sandales prolonge la jambe sans couper la silhouette.",
    },
    {
      style: "Streetwear",
      title: "Rayures graphiques",
      photo: "f-stripe-trousers.jpg",
      alt: "Femme en débardeur blanc et pantalon large rayé noir et blanc, petit sac rouge, devant un mur vert",
      occasion: "Sortie, concert",
      trend: "Rayures larges",
      pieces: [
        piece("Haut", "Débardeur ajusté", "Blanc", "#f2f1ec"),
        piece("Bas", "Pantalon large rayé", "Noir & blanc", "#262626"),
        piece("Accessoire", "Mini sac", "Rouge", "#c4262e"),
        piece("Chaussures", "Baskets basses", "Blanc", "#ececec"),
      ],
      rule: "Noir & blanc + 1 couleur vive",
      why: "Une base graphique noir et blanc supporte parfaitement une seule couleur forte : le rouge attire l’œil sans surcharger.",
    },
    {
      style: "Casual",
      title: "Maille camel",
      photo: "f-chevron-knit.jpg",
      alt: "Femme en pull à chevrons camel et blanc, short blanc et cuissardes camel en daim au bord d’un lac",
      occasion: "Week-end, brunch",
      trend: "Maille graphique",
      pieces: [
        piece("Haut", "Pull à chevrons", "Camel & blanc", "#c0884f"),
        piece("Bas", "Short taille haute", "Blanc cassé", "#e9e6df"),
        piece("Chaussures", "Cuissardes en daim", "Camel", "#a8693c"),
      ],
      rule: "Écho de couleur",
      why: "Le camel du pull revient sur les bottes et le blanc sur le short : chaque couleur apparaît deux fois, la tenue paraît pensée.",
    },
  ],
  homme: [
    {
      style: "Chic",
      title: "Costume bleu & cognac",
      photo: "h-navy-suit.jpg",
      alt: "Homme en costume bleu, chemise blanche, ceinture et chaussures cognac, devant un immeuble vitré",
      occasion: "Bureau, entretien",
      trend: "Costume coloré",
      pieces: [
        piece("Couche", "Veste de costume ajustée", "Bleu roi", "#2a3f7a"),
        piece("Haut", "Chemise", "Blanc", "#f4f4f2"),
        piece("Bas", "Pantalon de costume", "Bleu roi", "#2c4180"),
        piece("Accessoire", "Ceinture en cuir", "Cognac", "#8a4a26"),
        piece("Chaussures", "Richelieus", "Cognac", "#93502a"),
      ],
      rule: "Couleurs complémentaires",
      why: "Le bleu et l’orangé du cognac sont opposés sur le cercle chromatique : ils se mettent en valeur l’un l’autre. Ceinture et chaussures assorties.",
    },
    {
      style: "Minimaliste",
      title: "Neutres chauds",
      photo: "h-camel-blazer.jpg",
      alt: "Homme en blazer camel, t-shirt blanc, pantalon écru et baskets montantes crème, assis sur un tabouret",
      occasion: "Bureau créatif, dîner",
      trend: "Quiet luxury",
      pieces: [
        piece("Couche", "Blazer déstructuré", "Camel", "#b27a4b"),
        piece("Haut", "T-shirt col rond", "Blanc", "#f3f1ec"),
        piece("Bas", "Pantalon droit", "Écru", "#e1dccf"),
        piece("Chaussures", "Baskets montantes", "Crème", "#e8e1d2"),
      ],
      rule: "Palette neutre",
      why: "Camel, écru et blanc appartiennent à la même famille chaude : tout s’accorde, et le blazer apporte la seule note de couleur.",
    },
    {
      style: "Casual",
      title: "Noir & denim",
      photo: "h-black-tee.jpg",
      alt: "Homme souriant en t-shirt noir à surpiqûres contrastées et jean bleu délavé, lunettes de soleil",
      occasion: "Quotidien, terrasse",
      trend: "Basiques premium",
      pieces: [
        piece("Haut", "T-shirt épais à surpiqûres", "Noir", "#1d1d20"),
        piece("Bas", "Jean droit délavé", "Bleu clair", "#7d9bbd"),
        piece("Accessoire", "Lunettes de soleil", "Noir", "#222"),
      ],
      rule: "Neutre + denim",
      why: "Le denim se comporte comme un neutre : il va avec tout. Le noir le rend plus net et plus moderne qu’un t-shirt clair.",
    },
    {
      style: "Rock",
      title: "Le perfecto",
      photo: "h-leather-jacket.jpg",
      alt: "Homme en perfecto en cuir noir, t-shirt blanc et pantalon noir, assis devant un mur de briques",
      occasion: "Soirée, concert",
      trend: "Cuir",
      pieces: [
        piece("Couche", "Perfecto en cuir", "Noir", "#151517"),
        piece("Haut", "T-shirt col rond", "Blanc", "#f2f1ee"),
        piece("Bas", "Jean slim", "Noir", "#1e1e22"),
      ],
      rule: "Contraste noir & blanc",
      why: "Le contraste maximal noir / blanc est la base du vestiaire rock : simple, graphique, impossible à rater.",
    },
    {
      style: "Chic",
      title: "Cuir & cravate",
      photo: "h-brown-leather.jpg",
      alt: "Homme en veste perfecto en cuir marron, chemise bleu ciel et cravate bleu marine, lunettes rondes",
      occasion: "Vendredi au bureau",
      trend: "Smart casual",
      pieces: [
        piece("Couche", "Veste perfecto en cuir", "Marron", "#7b4c3a"),
        piece("Haut", "Chemise", "Bleu ciel", "#a9c6e0"),
        piece("Accessoire", "Cravate fine", "Bleu marine", "#1f2d4a"),
        piece("Accessoire", "Lunettes rondes", "Noir", "#222"),
      ],
      rule: "Marron + bleu",
      why: "Le marron réchauffe les bleus de la chemise et de la cravate : un accord classique du vestiaire masculin, ici rendu plus moderne par le cuir.",
    },
    {
      style: "Streetwear",
      title: "Noir & rouge",
      photo: "h-red-hoodie.jpg",
      alt: "Homme en hoodie rouge sous une doudoune légère noire, jean noir et lunettes de soleil",
      occasion: "Week-end, ville",
      trend: "Superposition",
      pieces: [
        piece("Haut", "Hoodie", "Rouge", "#d1222c"),
        piece("Couche", "Doudoune légère", "Noir", "#18181b"),
        piece("Bas", "Jean slim", "Noir", "#1c1c20"),
        piece("Accessoire", "Lunettes de soleil", "Noir", "#222"),
      ],
      rule: "Base sombre + 1 couleur vive",
      why: "Tout est noir sauf le hoodie : la couleur vive devient l’élément signature, sans jamais paraître criarde.",
    },
    {
      style: "Casual",
      title: "Pastel décontracté",
      photo: "h-pink-sweat.jpg",
      alt: "Homme en bonnet noir, sweat rose pâle, jean clair déchiré et baskets rose pâle",
      occasion: "Dimanche, balade",
      trend: "Pastels",
      pieces: [
        piece("Accessoire", "Bonnet", "Noir", "#1e1e20"),
        piece("Haut", "Sweat col rond", "Rose pâle", "#efd3d3"),
        piece("Bas", "Jean délavé déchiré", "Bleu clair", "#9db6d0"),
        piece("Chaussures", "Baskets en daim", "Rose pâle", "#e9cfcb"),
      ],
      rule: "Écho de couleur",
      why: "Le rose du sweat revient sur les baskets : l’œil relie le haut et le bas. Le bonnet noir ancre la tenue.",
    },
  ],
};

const STORAGE_KEY = "styleai:lookbook-gender";

function todayIndex() {
  return (new Date().getDay() + 6) % 7; // Lundi = 0
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function renderFeature(container, look, dayIndex, onStep) {
  const isToday = dayIndex === todayIndex();

  const figure = el("figure", "lb-photo");
  const img = el("img");
  img.src = IMG + look.photo;
  img.alt = look.alt;
  img.width = 900;
  img.height = 1200;
  img.decoding = "async";
  const tag = el("span", "lb-photo-tag", isToday ? "Aujourd’hui" : DAYS[dayIndex]);
  figure.append(img, tag);

  const detail = el("div", "lb-detail");
  const kicker = el("p", "lb-kicker");
  kicker.append(
    el("span", "lb-day", `${DAYS[dayIndex]}${isToday ? " · aujourd’hui" : ""}`),
    el("span", "lb-style", look.style),
  );
  const title = el("h3", "lb-title", look.title);

  const palette = el("div", "lb-palette");
  palette.setAttribute("aria-hidden", "true");
  look.pieces.forEach((p) => {
    const chip = el("span");
    chip.style.background = p.hex;
    palette.append(chip);
  });

  const list = el("ul", "lb-pieces");
  look.pieces.forEach((p) => {
    const li = el("li");
    const swatch = el("span", "lb-swatch");
    swatch.style.background = p.hex;
    swatch.setAttribute("aria-hidden", "true");
    const text = el("span", "lb-piece-text");
    text.append(el("span", "lb-slot", p.slot), el("strong", null, p.name));
    li.append(swatch, text, el("span", "lb-color", p.color));
    list.append(li);
  });

  const why = el("div", "lb-why");
  why.append(el("p", "lb-rule", `Accord : ${look.rule}`), el("p", null, look.why));

  const meta = el("ul", "lb-meta");
  [["Occasion", look.occasion], ["Tendance", look.trend]].forEach(([label, value]) => {
    const li = el("li");
    li.append(el("span", null, label), el("strong", null, value));
    meta.append(li);
  });

  const nav = el("div", "lb-nav");
  [["prev", "←", "Jour précédent", -1], ["next", "→", "Jour suivant", 1]].forEach(([name, arrow, label, step]) => {
    const btn = el("button", `lb-nav-${name}`, arrow);
    btn.type = "button";
    btn.setAttribute("aria-label", label);
    btn.addEventListener("click", () => onStep(step));
    nav.append(btn);
  });
  const top = el("div", "lb-detail-top");
  top.append(kicker, nav);

  detail.append(top, title, palette, list, why, meta);
  container.replaceChildren(figure, detail);
}

function renderWeek(container, looks, activeIndex, onSelect) {
  const items = looks.map((look, index) => {
    const button = el("button", "lb-day-card");
    button.type = "button";
    button.setAttribute("aria-pressed", String(index === activeIndex));
    if (index === todayIndex()) button.classList.add("is-today");
    const img = el("img");
    img.src = IMG + look.photo;
    img.alt = "";
    img.loading = "lazy";
    img.width = 160;
    img.height = 200;
    const label = el("span", "lb-day-label");
    label.append(el("strong", null, DAYS[index].slice(0, 3)), el("span", null, look.style));
    button.append(img, label);
    button.addEventListener("click", () => onSelect(index));
    const li = el("li");
    li.append(button);
    return li;
  });
  container.replaceChildren(...items);
}

export function initLookbook(root = document.getElementById("lookbook")) {
  if (!root) return;
  const feature = root.querySelector(".lb-feature");
  const week = root.querySelector(".lb-week");
  const toggles = root.querySelectorAll("[data-gender]");
  let gender = localStorage.getItem(STORAGE_KEY) === "homme" ? "homme" : "femme";
  let day = todayIndex();

  function update() {
    const looks = LOOKBOOK[gender];
    toggles.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.gender === gender)));
    feature.classList.remove("is-swapping");
    void feature.offsetWidth;
    feature.classList.add("is-swapping");
    renderFeature(feature, looks[day], day, (step) => {
      day = (day + step + 7) % 7;
      update();
    });
    renderWeek(week, looks, day, (index) => {
      day = index;
      update();
    });
  }

  toggles.forEach((toggle) =>
    toggle.addEventListener("click", () => {
      gender = toggle.dataset.gender;
      localStorage.setItem(STORAGE_KEY, gender);
      update();
    }),
  );
  update();
}

initLookbook();
