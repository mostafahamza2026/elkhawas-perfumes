// رقم الواتساب بالصيغة الدولية من غير + (مثال: 201012345678)
const WHATSAPP_NUMBER = "201229091400";

const CATEGORY_LABELS = { men: "رجالي", women: "حريمي", oud: "عود", niche: "Niche" };

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const searchInput = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter-btn");

let products = [];
let currentCategory = "all";

const WHATSAPP_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>';

function formatPrice(n) {
  return Number(n).toLocaleString("ar-EG") + " جنيه";
}

function whatsappLink(product) {
  const msg = `السلام عليكم، عايز أطلب: ${product.name} - ${product.brand} (${product.size} مل) بسعر ${product.price} جنيه`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = String(str);
  return div.innerHTML;
}

/* ---------- Products ---------- */
function render() {
  const q = searchInput.value.trim().toLowerCase();
  const list = products.filter((p) => {
    const matchCat = currentCategory === "all" || p.category === currentCategory;
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="card" data-id="${escapeHtml(p.id)}">
        <div class="card-media">
          <img class="card-img" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy">
          <span class="card-tag">${CATEGORY_LABELS[p.category] || ""}</span>
        </div>
        <div class="card-body">
          <h3 class="card-name">${escapeHtml(p.name)}</h3>
          <p class="card-meta">${escapeHtml(p.brand)} · ${Number(p.size).toLocaleString("ar-EG")} مل</p>
          <p class="card-price">${formatPrice(p.price)}</p>
          <a class="btn-whatsapp" href="${whatsappLink(p)}" target="_blank" rel="noopener">
            ${WHATSAPP_ICON} اطلب على واتساب
          </a>
        </div>
      </article>`
    )
    .join("");

  empty.hidden = list.length > 0;
}

function setCategory(cat) {
  currentCategory = cat;
  filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.category === cat));
  render();
}

/* ---------- Product popup ---------- */
const popup = document.getElementById("product-popup");

function openPopup(p) {
  document.getElementById("popup-img").src = p.image;
  document.getElementById("popup-img").alt = p.name;
  document.getElementById("popup-tag").textContent = CATEGORY_LABELS[p.category] || "";
  document.getElementById("popup-name").textContent = p.name;
  document.getElementById("popup-meta").textContent = `${p.brand} · ${Number(p.size).toLocaleString("ar-EG")} مل`;
  document.getElementById("popup-price").textContent = formatPrice(p.price);
  const wa = document.getElementById("popup-wa");
  wa.href = whatsappLink(p);
  wa.innerHTML = WHATSAPP_ICON + " اطلب على واتساب";
  popup.showModal();
}

grid.addEventListener("click", (e) => {
  const media = e.target.closest(".card-media");
  if (!media) return;
  const id = media.closest(".card").dataset.id;
  const product = products.find((p) => String(p.id) === id);
  if (product) openPopup(product);
});

popup.querySelector(".popup-close").addEventListener("click", () => popup.close());
// Close when clicking the dark area outside the box
popup.addEventListener("click", (e) => {
  if (e.target === popup) popup.close();
});

filterButtons.forEach((btn) => btn.addEventListener("click", () => setCategory(btn.dataset.category)));
searchInput.addEventListener("input", render);

// Category tiles and slide buttons that pick a category
document.querySelectorAll(".js-cat-link").forEach((el) =>
  el.addEventListener("click", () => setCategory(el.dataset.category))
);

// Search icon jumps to the search box
document.querySelector(".js-search-jump").addEventListener("click", () => {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => searchInput.focus({ preventScroll: true }), 500);
});

/* ---------- WhatsApp links ---------- */
document.querySelectorAll(".js-wa").forEach((a) => {
  a.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  a.target = "_blank";
  a.rel = "noopener";
});

/* ---------- Mobile menu ---------- */
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Hero slider ---------- */
const slides = document.querySelectorAll(".slide");
const dotsBox = document.querySelector(".dots");
let current = 0;
let timer;

slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `شريحة ${i + 1}`);
  dot.addEventListener("click", () => goTo(i));
  dotsBox.appendChild(dot);
});
const dots = dotsBox.querySelectorAll("button");

function goTo(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, j) => s.classList.toggle("active", j === current));
  dots.forEach((d, j) => d.classList.toggle("active", j === current));
  clearInterval(timer);
  timer = setInterval(() => goTo(current + 1), 5000);
}
document.querySelector(".slide-arrow.next").addEventListener("click", () => goTo(current + 1));
document.querySelector(".slide-arrow.prev").addEventListener("click", () => goTo(current - 1));
goTo(0);

/* ---------- Back to top ---------- */
const toTop = document.querySelector(".to-top");
window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 600));
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Load products ---------- */
fetch("products.json")
  .then((res) => res.json())
  .then((data) => {
    products = data;
    render();
  })
  .catch(() => {
    empty.hidden = false;
    empty.textContent =
      "مقدرناش نحمّل المنتجات. لو فاتح الملف مباشرة من الجهاز، شغّله من سيرفر محلي (مثلاً: npx serve أو Live Server).";
  });