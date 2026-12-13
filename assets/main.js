// Teklif formu bu adrese e-posta olarak gönderilir.
const CONTACT_EMAIL = "sedatenessc@gmail.com";

document.getElementById("year").textContent = new Date().getFullYear();

// Kaydırınca menüye alt çizgi
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Proje filtreleri
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.toggle("is-active", b === btn));
    const f = btn.dataset.filter;
    projects.forEach((p) => {
      const show = f === "all" || p.dataset.tags.split(" ").includes(f);
      p.classList.toggle("is-hidden", !show);
    });
  });
});

// Görünür oldukça beliren bölümler
const revealTargets = document.querySelectorAll(".service, .project, .steps li, .faq details, .section-head, .quote-form");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });
}

// Teklif formu: e-posta uygulamasında hazır mesaj açar
const form = document.getElementById("quoteForm");
const errorBox = document.getElementById("formError");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const required = ["aciklama", "ad", "iletisim"];
  let firstInvalid = null;
  required.forEach((name) => {
    const el = form.elements[name];
    const bad = !String(data.get(name) || "").trim();
    el.classList.toggle("invalid", bad);
    if (bad && !firstInvalid) firstInvalid = el;
  });
  if (firstInvalid) {
    errorBox.textContent = "Lütfen yıldızlı alanları doldurun.";
    errorBox.hidden = false;
    firstInvalid.focus();
    return;
  }
  errorBox.hidden = true;

  const types = data.getAll("tur");
  const ad = data.get("ad").trim();
  const subject = `Teklif talebi: ${types.length ? types.join(", ") : "Yeni proje"} (${ad})`;
  const body = [
    `Ad: ${ad}`,
    `İletişim: ${data.get("iletisim").trim()}`,
    `Hizmet: ${types.join(", ") || "-"}`,
    `Bütçe: ${data.get("butce") || "-"}`,
    `Zaman: ${data.get("sure") || "-"}`,
    "",
    "Proje:",
    data.get("aciklama").trim(),
  ].join("\n");

  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

form.querySelectorAll("input, textarea").forEach((el) =>
  el.addEventListener("input", () => el.classList.remove("invalid"))
);
