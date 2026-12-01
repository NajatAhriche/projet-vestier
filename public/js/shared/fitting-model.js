import { GARMENT_TYPES as TYPES, SLOTS, normalizeGarmentSlot } from "./outfit-matcher.js";

const palette = {
  "bleu marine": "#243951", blanc: "#e9e3d7", beige: "#b59a79", noir: "#27272b",
  vert: "#466354", bleu: "#557499", gris: "#66696b", marron: "#78503d",
  rouge: "#ad4848", rose: "#cf8797", orange: "#c97148", jaune: "#c6a346",
  violet: "#745480", bordeaux: "#713e4a", kaki: "#65694a", camel: "#ad7a51",
  crème: "#eee2ca", écru: "#ebdfcb", turquoise: "#41898a",
};

function colorFor(piece) {
  const name = String(piece.colors || "").toLowerCase();
  return Object.entries(palette).find(([key]) => new RegExp(`(?:^|[^\\p{L}])${key}(?:$|[^\\p{L}])`, "u").test(name))?.[1] || "#858585";
}

// Each ring defines height, width, depth and the position of its center.
function mesh(faces, color, rings, opening = 0, segments = 28) {
  for (let side = 0; side < segments; side++) {
    const start = opening + (2 * Math.PI - 2 * opening) * side / segments;
    const end = opening + (2 * Math.PI - 2 * opening) * (side + 1) / segments;
    const point = ([y, width, depth, x = 0, z = 0], angle) => [
      x + Math.sin(angle) * width, y, z + Math.cos(angle) * depth,
    ];
    for (let level = 1; level < rings.length; level++) {
      const lower = rings[level - 1];
      const upper = rings[level];
      const elevation = Math.atan2(lower[2] - upper[2], upper[0] - lower[0]);
      faces.push({ color, elevation, normal: (start + end) / 2, points: [
        point(lower, start), point(lower, end), point(upper, end), point(upper, start),
      ] });
    }
  }
}

function ellipsoid(faces, color, [x, y, z], [width, height, depth]) {
  const rings = Array.from({ length: 9 }, (_, index) => {
    const latitude = Math.PI * index / 8;
    const radius = Math.sin(latitude);
    return [y - height * Math.cos(latitude), width * radius, depth * radius, x, z];
  });
  mesh(faces, color, rings, 0, 12);
}

function addAvatarHead(faces, avatar) {
  const woman = avatar === "femme";
  const skin = woman ? "#ae7358" : "#c58d71";
  const skinShadow = woman ? "#965b47" : "#ae705b";
  const hair = woman ? "#29201e" : "#302722";
  const feature = (color, center, size) => ellipsoid(faces, color, center, size);

  mesh(faces, skin, [[1.587, .091, .075], [1.71, .065, .065], [1.771, .073, .08]]);
  mesh(faces, skin, [[1.692, .027, .041, 0, .047], [1.723, .059, .074, 0, .025],
    [1.769, woman ? .093 : .105, .094, 0, .012], [1.822, .111, .107, 0, .009],
    [1.886, .107, .101], [1.933, .078, .078], [1.952, 0, 0]]);
  mesh(faces, hair, [[woman ? 1.745 : 1.81, woman ? .075 : .084, .054, 0, -.046],
    [1.811, .11, .093, 0, -.022], [1.882, .113, .106, 0, -.014], [1.939, .101, .088, 0, -.011],
    [1.975, .07, .063, 0, -.004], [1.989, 0, 0]], woman ? .71 : 1);
  feature(hair, [woman ? -.026 : .008, 1.942, .017], [.104, .048, .088]);
  if (woman) {
    feature(hair, [0, 1.925, -.108], [.072, .065, .054]);
    feature("#3b2923", [-.067, 1.932, .038], [.044, .014, .075]);
  } else {
    feature("#40352d", [-.039, 1.957, .013], [.066, .027, .076]);
  }

  for (const sign of [-1, 1]) {
    feature(skin, [sign * .107, 1.808, .005], [.022, .035, .019]);
    feature(skinShadow, [sign * .121, 1.808, .015], [.009, .018, .008]);
    feature(hair, [sign * .045, 1.854, .106], [.027, .006, .01]);
    feature(skinShadow, [sign * .045, 1.829, .108], [.023, .009, .01]);
    feature("#e4d7ca", [sign * .045, 1.829, .115], [.018, .0055, .0065]);
    feature(woman ? "#3d302a" : "#34433f", [sign * .044, 1.829, .121], [.007, .006, .005]);
  }
  feature(skin, [0, 1.811, .117], [.013, .031, .018]);
  feature(skin, [0, 1.791, .13], [.02, .014, .02]);
  feature(skinShadow, [0, 1.756, .105], [.027, .008, .015]);
  feature(woman ? "#9a504b" : "#a56356", [0, 1.753, .114], [.021, .004, .008]);
  return skin;
}

function model(pieces, avatar, garmentOnly) {
  const shoulder = avatar === "femme" ? 0.225 : 0.275;
  const waist = avatar === "femme" ? 0.15 : 0.195;
  const hip = avatar === "femme" ? 0.234 : 0.21;
  const neutral = "#928b80";
  const faces = [];
  const add = (color, rings, opening) => mesh(faces, color, rings, opening);
  const skin = garmentOnly ? null : addAvatarHead(faces, avatar);
  const slots = new Map(pieces.map((piece) => [normalizeGarmentSlot(piece), piece]));
  const base = slots.get(SLOTS.BASE);
  const layer = slots.get(SLOTS.COUCHE);
  const coat = slots.get(SLOTS.VESTE);
  const dress = slots.get(SLOTS.ROBE);
  const bottom = slots.get(SLOTS.BAS);
  const shoes = slots.get(SLOTS.CHAUSSURES);
  const accessories = garmentOnly ? [] : pieces.filter((piece) => normalizeGarmentSlot(piece) === SLOTS.ACCESSOIRE);
  const top = layer || dress || base;
  const color = top ? colorFor(top) : neutral;

  if (!garmentOnly) {
    for (const sign of [-1, 1]) {
      const hand = sign * (shoulder + .116);
      add(skin, [[.982, .026, .027, hand, .015], [1.11, .049, .045, sign * (shoulder + .092), .012],
        [1.24, .047, .045, sign * (shoulder + .066)], [1.46, .06, .058, sign * (shoulder + .018)]]);
      ellipsoid(faces, skin, [hand, .947, .015], [.033, .056, .025]);
      ellipsoid(faces, skin, [hand - sign * .026, .939, .032], [.013, .029, .016]);
    }
  }

  if (!garmentOnly || top) {
    const sleeveless = top?.type === TYPES.DEBARDEUR || top?.type === TYPES.ROBE;
    add(color, [[1.065, hip * .91, .126], [1.098, hip * .91, .125],
      [1.17, (hip + waist) * .49, .119], [1.26, waist, .112], [1.38, (waist + shoulder) * .51, .132],
      [1.49, shoulder * .95, .133], [1.545, shoulder * .94, .125],
      [1.597, shoulder * .8, .105], [1.632, .117, .084], [1.65, .079, .078]]);
    if (!sleeveless) {
      const short = top?.type === TYPES.TSHIRT || top?.type === TYPES.POLO;
      for (const sign of [-1, 1]) {
        const opening = [short ? 1.37 : .99, short ? .064 : .045, short ? .061 : .042, sign * (shoulder + (short ? .04 : .12))];
        const sleeve = short ? [opening] : [opening,
          [1.045, .052, .05, sign * (shoulder + .108)],
          [1.209, .061, .055, sign * (shoulder + .078)],
          [1.359, .069, .067, sign * (shoulder + .049)]];
        add(color, [...sleeve, [1.46, .078, .073, sign * (shoulder + .018)],
          [1.521, .077, .071, sign * (shoulder - .003)],
          [1.566, .056, .054, sign * (shoulder - .027)],
          [1.589, .027, .03, sign * (shoulder - .044)]]);
      }
    }
    if (layer && base) {
      add(colorFor(base), [[1.606, .085, .087], [1.632, .101, .091], [1.668, .076, .075]]);
    }
    if (top?.type === TYPES.CHEMISE || top?.type === TYPES.POLO) {
      for (const sign of [-1, 1]) {
        ellipsoid(faces, color, [sign * .056, 1.586, .096], [.038, .034, .03]);
      }
    }
    if (top?.type === TYPES.HOODIE) {
      add(color, [[1.51, .13, .102, 0, -.056], [1.66, .107, .11, 0, -.05], [1.73, .061, .07, 0, -.046]], 1.05);
    }
  }

  if (coat) {
    const outer = colorFor(coat);
    add(outer, [[coat.type === TYPES.MANTEAU ? .77 : .99, hip + .033, .156], [1.27, waist + .047, .147], [1.52, shoulder + .043, .151], [1.61, shoulder * .88, .127], [1.684, .092, .087]], .51);
    for (const sign of [-1, 1]) {
      add(outer, [[.98, .064, .06, sign * (shoulder + .12)], [1.42, .088, .088, sign * (shoulder + .042)], [1.59, .057, .065, sign * shoulder]]);
    }
  }

  if (dress || bottom?.type === TYPES.JUPE) {
    add(colorFor(dress || bottom), [[.58, hip + .04, .155], [.86, hip + .022, .147], [1.24, waist, .121]]);
  }
  if (!garmentOnly || (bottom && bottom.type !== TYPES.JUPE)) {
    const exposed = dress || bottom?.type === TYPES.JUPE;
    const short = bottom?.type === TYPES.SHORT;
    for (const sign of [-1, 1]) {
      const x = sign * hip * .52;
      if (!garmentOnly && (exposed || short)) {
        add(skin, [[.095, .056, .062, x], [.46, .084, .085, x], [1.04, .109, .119, x]]);
      }
      if (!exposed) {
        add(bottom ? colorFor(bottom) : neutral, [[short ? .66 : .125, short ? .091 : .066, .075, x], [.79, .104, .101, x], [1.065, .115, .127, x]]);
      }
    }
  }
  if (!garmentOnly || shoes) {
    for (const sign of [-1, 1]) {
      const x = sign * hip * .52;
      const height = shoes?.type === TYPES.BOTTES ? .35 : .13;
      add(shoes?.type === TYPES.BASKETS ? "#dad5cc" : "#403b38", [[0, .079, .135, x, .054], [.045, .081, .134, x, .054]]);
      add(shoes ? colorFor(shoes) : neutral, [[.044, .079, .135, x, .054], [.092, .076, .109, x, .043], [height, .063, .064, x]]);
    }
  }
  for (const accessory of accessories) {
    const accent = colorFor(accessory);
    if (accessory.type === TYPES.SAC) {
      add(accent, [[.77, .12, .075, shoulder + .15], [.96, .12, .075, shoulder + .15], [1.008, .09, .064, shoulder + .15]]);
    } else if (accessory.type === TYPES.CEINTURE) {
      add(accent, [[1.026, hip + .012, .139], [1.067, hip + .012, .139]]);
    } else {
      add(accent, [[accessory.type === TYPES.CRAVATE ? 1.21 : 1.53, .048, .022, 0, .138], [1.55, .082, .025, 0, .124], [1.647, .061, .025, 0, .08]]);
    }
  }
  return faces;
}

function draw(canvas, faces, angle, thumbnail, portrait = false) {
  const context = canvas.getContext("2d");
  if (!context || !faces.length) return;
  const { width, height } = canvas;
  const turn = angle * Math.PI / 180;
  const sin = Math.sin(turn);
  const cos = Math.cos(turn);
  const rotation = ([x, y, z]) => [x * cos + z * sin, y, z * cos - x * sin];
  const rotated = faces.map((face) => ({ ...face, points: face.points.map(rotation) }));
  const heights = faces.flatMap(({ points }) => points.map((point) => point[1]));
  const middle = portrait ? 1.53 : (Math.max(...heights) + Math.min(...heights)) / 2;
  const scale = thumbnail ? Math.min(width * .89, height * .74 / (Math.max(...heights) - Math.min(...heights))) : height * (portrait ? .89 : .42);
  const depth = ({ points }) => points.reduce((sum, point) => sum + point[2], 0);
  context.clearRect(0, 0, width, height);
  if (!thumbnail && !portrait) {
    const shadow = context.createRadialGradient(width / 2, height * .927, 0, width / 2, height * .927, width * .27);
    shadow.addColorStop(0, "#291e1545");
    shadow.addColorStop(1, "#291e1500");
    context.save();
    context.translate(0, height * .927);
    context.scale(1, .2);
    context.translate(0, -height * .927);
    context.fillStyle = shadow;
    context.fillRect(0, 0, width, height * 2);
    context.restore();
  }
  rotated.sort((a, b) => depth(a) - depth(b));
  for (const face of rotated) {
    const light = Math.min(1, .83 + .15 * Math.cos(face.normal + turn + .56) * Math.cos(face.elevation)
      + .11 * Math.sin(face.elevation));
    const hex = Number.parseInt(face.color.slice(1), 16);
    const rgb = [16, 8, 0].map((shift) => Math.round(((hex >> shift) & 255) * light));
    context.fillStyle = `rgb(${rgb.join(",")})`;
    context.strokeStyle = context.fillStyle;
    context.lineWidth = .65;
    context.beginPath();
    face.points.forEach(([x, y, z], index) => {
      const projection = scale * 5 / (5 - z);
      const px = width / 2 + x * projection;
      const py = height / 2 - (y - middle - z * .07) * projection;
      if (index === 0) context.moveTo(px, py);
      else context.lineTo(px, py);
    });
    context.closePath();
    context.fill();
    context.stroke();
  }
}

export function createFittingRenderer(canvas, pieces, avatar) {
  const faces = model(pieces, avatar, false);
  return (angle, portrait = false) => draw(canvas, faces, angle, false, portrait);
}

export function createGarmentThumbnail(piece, className) {
  const canvas = document.createElement("canvas");
  canvas.className = className;
  canvas.width = 180;
  canvas.height = 240;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", piece.name || "Vêtement");
  draw(canvas, model([piece], "homme", true), -24, true);
  return canvas;
}
