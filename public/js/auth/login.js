/* ===== Authentification ===== */
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const errorDiv = document.getElementById("error-message");
const tabs = document.querySelectorAll(".tab");
const signupButton = signupForm?.querySelector('button[type="submit"]');
let signupInProgress = false;

const logoutMessage = sessionStorage.getItem("styleai:logout-message");
if (logoutMessage && errorDiv) {
  errorDiv.style.display = "block";
  errorDiv.textContent = logoutMessage;
  sessionStorage.removeItem("styleai:logout-message");
}

/**
 * Affiche le formulaire demandé et synchronise l'état accessible des onglets.
 * @param {string} target - Identifiant du formulaire cible ("login-form" ou "signup-form")
 */
function showForm(target) {
  const isLogin = target === "login-form";
  if (loginForm) loginForm.style.display = isLogin ? "block" : "none";
  if (signupForm) signupForm.style.display = isLogin ? "none" : "block";

  tabs.forEach((tab) => {
    const active = tab.dataset.target === target;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  if (errorDiv) errorDiv.style.display = "none";
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    if (tab.dataset.target) showForm(tab.dataset.target);
  });
});

document.querySelectorAll("[data-switch]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    if (link.dataset.switch) showForm(link.dataset.switch);
  });
});

/**
 * Traduit un code d'erreur Firebase et affiche un message lisible dans la zone d'alerte.
 * @param {string} code - Code d'erreur Firebase Auth
 */
function showError(code) {
  if (!errorDiv) return;
  errorDiv.style.display = "block";
  errorDiv.style.background = "#fff0f0";
  errorDiv.style.color = "#a53b35";

  const messages = {
    "auth/user-not-found": "Aucun compte avec cet email",
    "auth/wrong-password": "Mot de passe incorrect",
    "auth/email-already-in-use": "Email déjà utilisé",
    "auth/weak-password": "Mot de passe trop court (6 caractères min)",
    "auth/invalid-email": "Email invalide",
    "auth/invalid-credential": "Identifiants invalides",
    "auth/operation-not-allowed": "L’authentification par e-mail et mot de passe est désactivée sur StyleAI.",
    "auth/network-request-failed": "Impossible de joindre le service de connexion. Vérifie ta connexion Internet et réessaie.",
    "auth/too-many-requests": "Trop de tentatives. Réessaie dans quelques minutes.",
  };

  errorDiv.textContent = messages[code] || "Le service de connexion a rencontré une erreur. Réessaie dans quelques instants.";
}

// La navigation entre les formulaires reste disponible pendant le chargement du SDK.
const firebaseAuth = Promise.all([
  import("../core/config.js"),
  import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"),
]).then(([{ auth }, sdk]) => {
  sdk.onAuthStateChanged(auth, (user) => {
    if (user && !signupInProgress) window.location.href = "wardrobe.html";
  });
  return { auth, sdk };
}).catch((error) => {
  console.error("[Auth] Chargement de Firebase impossible", error);
  throw Object.assign(new Error("Firebase indisponible", { cause: error }), {
    code: "auth/network-request-failed",
  });
});

firebaseAuth.catch((error) => {
  showError(error.code);
});

loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const emailInput = document.getElementById("login-email");
  const passwordInput = document.getElementById("login-password");
  if (!emailInput || !passwordInput) return;

  try {
    const { auth, sdk } = await firebaseAuth;
    await sdk.signInWithEmailAndPassword(
      auth,
      emailInput.value,
      passwordInput.value,
    );
    window.location.href = "wardrobe.html";
  } catch (error) {
    showError(error.code);
  }
});

signupForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (signupInProgress) return;
  const nameInput = document.getElementById("signup-name");
  const emailInput = document.getElementById("signup-email");
  const passwordInput = document.getElementById("signup-password");
  if (!nameInput || !emailInput || !passwordInput) return;
  const displayName = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  signupInProgress = true;
  if (signupButton) signupButton.disabled = true;
  if (errorDiv) errorDiv.style.display = "none";
  try {
    const { auth, sdk } = await firebaseAuth;
    const credential = await sdk.createUserWithEmailAndPassword(auth, email, password);
    try {
      await sdk.updateProfile(credential.user, { displayName });
    } catch (error) {
      // Le compte existe déjà et la session est ouverte.
      console.error("[Auth] Enregistrement du prénom impossible", error);
    }
    window.location.href = "wardrobe.html";
  } catch (error) {
    showError(error.code);
  } finally {
    signupInProgress = false;
    if (signupButton) signupButton.disabled = false;
  }
});

document.getElementById("forgot-password")?.addEventListener("click", async (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email")?.value;
  if (!email) {
    if (errorDiv) {
      errorDiv.style.display = "block";
      errorDiv.style.background = "#fff0f0";
      errorDiv.style.color = "#a53b35";
      errorDiv.textContent =
        "Veuillez entrer votre email pour réinitialiser le mot de passe.";
    }
    return;
  }

  try {
    const { auth, sdk } = await firebaseAuth;
    await sdk.sendPasswordResetEmail(auth, email);
    if (errorDiv) {
      errorDiv.style.display = "block";
      errorDiv.style.background = "#e6fffa";
      errorDiv.style.color = "#319795";
      errorDiv.textContent = "Email de réinitialisation envoyé !";
    }
  } catch (error) {
    showError(error.code);
  }
});
