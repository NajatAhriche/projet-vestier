# StyleAI — système visuel

## Décision de direction

Le générateur UI/UX Pro Max recommande une composition éditoriale minimaliste, une hiérarchie serif/sans serif et des mouvements sobres.

### V1 — palette nocturne « Maison de couture nocturne » (12 novembre 2026)

Première version sombre : encre `#0B0B0C`, surfaces `#121415`/`#1A1D1E`,
champagne `#D8C3A0`, rayons 2–4 px, conteneur 1440 px.

### V2 — palette claire « Éditorial naturel » (29 novembre 2026)

La palette nocturne a été remplacée par un thème clair pour améliorer la
lisibilité, donner un aspect plus lumineux et aéré. Les variables CSS utilisent
`color-mix()` pour dériver les teintes secondaires à partir de trois primitives.

## Tokens (V2)

| Rôle | Valeur |
| --- | --- |
| Fond | `#F7F5F0` (lin clair) |
| Encre | `#243B35` (vert profond) |
| Accent | `#B76E4B` (terre cuite) |
| Muted | `color-mix(ink 68%, bg)` |
| Filet | `color-mix(ink 18%, bg)` |
| Carte | `color-mix(bg 94%, ink)` |
| Carte élevée | `color-mix(bg 82%, ink)` |
| Ombre | `color-mix(ink 8%, transparent)` |
| Rayon petit | `8px` |
| Rayon moyen | `14px` |
| Rayon grand | `22px` |
| Pill | `999px` |

Titres : Cormorant Garamond, puis Georgia. Interface : Inter, puis system-ui. Échelle basée sur 4/8 px, conteneur maximal 1280 px. Rayons 8/14/22 px pour les composants, pill (999 px) pour les boutons et badges. Mouvement : transform/opacity, courbe `cubic-bezier(.22,1,.36,1)`, durée 420 ms, arrêt via `prefers-reduced-motion`.

## Composants et états

- Boutons à libellé explicite, minimum 44 px de hauteur tactile, accent pour l'action principale, contour fin pour l'action secondaire.
- Champs avec libellés persistants, fond lin et focus accent nettement visible.
- Cartes et listes sur surfaces claires, filets fins, ombres légères et coins arrondis.
- États vides avec icône SVG filaire, chargements réservant leur espace et erreurs textuelles près de l'action concernée.
- Images de vêtements cadrées en 3:4, objet `cover`, espace réservé pendant le chargement ; les images des utilisateurs restent leurs fichiers existants.
- Navigation bureau en en-tête ; navigation mobile fixe en bas avec les trois pages existantes, espace inférieur sûr. Aucun lien Profil n'est affiché car aucune page Profil n'existe.

## Responsive et accessibilité

Mobile-first : 360/480/768/1024/1280/1536 px. La garde-robe utilise deux colonnes au téléphone puis 3–4 colonnes. Le planning passe en rangée scroll-snap au mobile et 7 colonnes sur grand écran. Les modales deviennent des feuilles basses au téléphone. Aucun contenu essentiel ne repose uniquement sur la couleur, focus clavier visible et mouvements réduits pris en compte.

## Anti-patterns proscrits

Vêtements dessinés, emojis comme icônes, texte d'action seulement au survol, défilement horizontal de page, focus masqué, animations de dimensions, modification des règles métier ou identifiants consommés par le JavaScript.

## Références

- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- [MDN — images responsives](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images)
- [MDN — performance CSS et animations](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/CSS)
- [WCAG 2.2 — Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance)

## Photographies

- Hero éditorial : [David Banjo, Unsplash](https://unsplash.com/photos/a-stylish-woman-in-a-dark-coat-and-boots-Y_BSnYYtU24), licence Unsplash. Variantes locales WebP 960 et 1600 px.
- Atelier : [Zainab Iqbal, Unsplash](https://unsplash.com/photos/tailor-shop-with-suits-and-fabric-lcI46gCA_6U), licence Unsplash. Variantes locales WebP 640 et 1200 px.
