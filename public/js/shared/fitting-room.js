import { createFittingRenderer } from "./fitting-model.js";
import { SLOTS, normalizeGarmentSlot } from "./outfit-matcher.js";

let dialog;
let currentPieces;
let render;

export function canTryOn(pieces) {
  const slots = new Set(pieces.map(normalizeGarmentSlot));
  const hasTop = slots.has(SLOTS.BASE) || slots.has(SLOTS.COUCHE) || slots.has(SLOTS.VESTE);
  return slots.has(SLOTS.CHAUSSURES) && (slots.has(SLOTS.ROBE) || (hasTop && slots.has(SLOTS.BAS)));
}

function createDialog() {
  const element = document.createElement("dialog");
  element.className = "fitting-room";
  element.setAttribute("aria-labelledby", "fitting-title");
  element.innerHTML = `
    <header class="fitting-header">
      <h2 id="fitting-title">Essayage 3D</h2>
      <form method="dialog"><button class="btn btn-secondary">Fermer</button></form>
    </header>
    <fieldset class="fitting-choice">
      <legend>Choisis un avatar</legend>
      <label><input type="radio" name="fitting-avatar" value="femme"> Femme</label>
      <label><input type="radio" name="fitting-avatar" value="homme"> Homme</label>
    </fieldset>
    <section class="fitting-preview" hidden aria-label="Aperçu de l’essayage">
      <figure class="fitting-stage">
        <canvas width="540" height="650" role="img"></canvas>
      </figure>
      <div class="fitting-controls">
        <label class="fitting-rotation">Tourner l’avatar
          <input type="range" min="-180" max="180" value="-12">
        </label>
        <label class="fitting-detail"><input type="checkbox"> Vue rapprochée</label>
      </div>
      <ul class="fitting-garments" aria-label="Pièces de la tenue"></ul>
    </section>
  `;
  const preview = element.querySelector(".fitting-preview");
  const angle = element.querySelector('input[type="range"]');
  const detail = element.querySelector('input[type="checkbox"]');
  const canvas = element.querySelector("canvas");
  let frame = 0;
  function refresh() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => render?.(Number(angle.value), detail.checked));
  }
  element.querySelector(".fitting-choice").addEventListener("change", (event) => {
    const avatar = event.target.value;
    render = createFittingRenderer(canvas, currentPieces, avatar);
    canvas.setAttribute("aria-label", `Avatar ${avatar} portant la sélection`);
    const garments = currentPieces.map((piece) => {
      const item = document.createElement("li");
      item.textContent = piece.name;
      return item;
    });
    element.querySelector(".fitting-garments").replaceChildren(...garments);
    preview.hidden = false;
    refresh();
  });
  angle.addEventListener("input", refresh);
  detail.addEventListener("change", refresh);
  document.body.appendChild(element);
  return element;
}

export function openFittingRoom(pieces) {
  if (!canTryOn(pieces)) return;
  dialog ||= createDialog();
  currentPieces = pieces;
  render = undefined;
  const choices = dialog.querySelectorAll('input[name="fitting-avatar"]');
  choices.forEach((choice) => { choice.checked = false; });
  dialog.querySelector(".fitting-preview").hidden = true;
  dialog.querySelector('input[type="range"]').value = -12;
  dialog.querySelector('input[type="checkbox"]').checked = false;
  dialog.showModal();
  choices[0].focus();
}

export function createFittingButton(pieces, text = "Essayer en 3D") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn btn-secondary";
  button.textContent = text;
  button.addEventListener("click", () => openFittingRoom(pieces));
  return button;
}
