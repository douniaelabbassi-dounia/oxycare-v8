/* OxyCare – proposition 8 */
const WHATSAPP = "212677447844";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const waLink = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text || "Bonjour OxyCare, je souhaite des informations.")}`;

$$("[data-wa]").forEach(a => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });

/* Menu mobile */
const burger = $("#burger"), nav = $("#nav");
const setMenu = open => {
  nav.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
};
burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
$$("a", nav).forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/* Ombre de l'en-tête au défilement */
const header = $("#header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* Formulaire → WhatsApp */
const form = $("#contactForm");
form.addEventListener("submit", e => {
  e.preventDefault();
  const ok = form.name.value.trim() && form.phone.value.replace(/\D/g, "").length >= 9 && form.type.value;
  $("#formError").classList.toggle("is-visible", !ok);
  $("#formOk").classList.remove("is-visible");
  if (!ok) return;
  const msg = [
    "Bonjour OxyCare, je souhaite un devis.",
    `Service : ${form.type.value}`,
    `Nom : ${form.name.value.trim()}`,
    `Téléphone : ${form.phone.value.trim()}`,
    form.message.value.trim() && `Besoin : ${form.message.value.trim()}`,
  ].filter(Boolean).join("\n");
  window.open(waLink(msg), "_blank", "noopener");
  $("#formOk").classList.add("is-visible");
});

$$("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });
