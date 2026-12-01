const SHIPPING_FEE = 29;
const STORAGE_KEY = "foxClothingPilot.v3";
const PENDING_KEY = "foxClothingPilot.pending";
const STORE_NAME = "Big&Tallmen";
const PHONE = "0545684149";
const PHONE_DISPLAY = "054-5684149";
const EMAIL = "michatallmen@gmail.com";
const ADDRESS = "רחוב היסמין, מושב גני טל";

const SIZES = {
  shoes: ["47", "48", "49", "50", "51", "52", "53"],
  bigTops: ["XL", "2XL", "3XL", "4XL", "5XL", "6XL"],
  bigBottoms: ["44", "46", "48", "50", "52", "54", "56", "58", "60"],
  tallTops: ["LT", "XLT", "2XLT", "3XLT", "4XLT"],
  tallBottoms: ["32L", "34L", "36L", "38L", "40L", "42L"],
};

const C = {
  white: { id: "white", name: "לבן", hex: "#f4f1ec" },
  black: { id: "black", name: "שחור", hex: "#1a1714" },
  sand: { id: "sand", name: "חול", hex: "#d9cbb3" },
  navy: { id: "navy", name: "נייבי", hex: "#1b3654" },
  grey: { id: "grey", name: "אפור", hex: "#9aa0a6" },
  mid: { id: "mid", name: "כחול בינוני", hex: "#5b7aa8" },
  dark: { id: "dark", name: "כחול כהה", hex: "#24324a" },
  sky: { id: "sky", name: "תכלת", hex: "#c5d4e3" },
  khaki: { id: "khaki", name: "חאקי", hex: "#c4b394" },
  olive: { id: "olive", name: "זית", hex: "#6b6a4a" },
  clay: { id: "clay", name: "חרס", hex: "#c47a5a" },
  green: { id: "green", name: "ירוק", hex: "#2f5d46" },
  brown: { id: "brown", name: "חום", hex: "#5c3d2e" },
  charcoal: { id: "charcoal", name: "פחם", hex: "#3c4043" },
};
const colors = (...ids) => ids.map((id) => C[id]);

const SECTIONS = [
  {
    id: "shoes",
    name: "נעליים",
    kicker: "SHOES",
    blurb: "נעליים לגברים החל ממידה 47 ומעלה.",
    sizesHint: "מידות 47–53",
    cats: [
      { id: "fashion", name: "אופנה" },
      { id: "events", name: "לאירועים" },
      { id: "sport", name: "ספורט" },
      { id: "sandals", name: "כפכפים/סנדלים" },
      { id: "birkenstock", name: "בירקנשטוק" },
    ],
  },
  {
    id: "sale",
    name: "מבצעים (SALE)",
    kicker: "SALE",
    blurb: "כל המוצרים שנמצאים כרגע במבצע. המחיר הישן מחוק, ומחיר המבצע מוצג במקומו.",
    virtual: true,
    cats: [
      { id: "tees", name: "טי שירטים" },
      { id: "shirts", name: "מכופתרות SALE" },
    ],
  },
  {
    id: "big",
    name: "מידות גדולות",
    kicker: "BIG / PLUS",
    blurb: "גזרות רחבות ונוחות לגברים. חולצות XL עד 6XL, ומכנסיים במידות 44 עד 60.",
    sizesHint: "חולצות XL–6XL · מכנסיים 44–60",
    cats: [
      { id: "blazers", name: "בלייזרים" },
      { id: "polo", name: "פולו" },
      { id: "hoodie-training", name: "קפוצ'ונים וטריינינג" },
      { id: "coats", name: "מעילים Big Size" },
      { id: "shirts", name: "מכופתרות" },
      { id: "tees", name: "טי שירטים" },
      { id: "knits", name: "סריגים" },
      { id: "pants", name: "מכנסיים" },
      { id: "shorts", name: "שורטים" },
    ],
  },
  {
    id: "tall",
    name: "אופנה לגבוהים",
    kicker: "TALL",
    blurb: "אורך שרוול, גוף ורגל מותאמים לגברים גבוהים. חולצות LT עד 4XLT, ומכנסיים באורך ארוך.",
    sizesHint: "חולצות LT–4XLT · מכנסיים 32L–42L",
    cats: [
      { id: "longsleeve", name: "שרוול ארוך" },
      { id: "shirts", name: "מכופתרות" },
      { id: "tees", name: "טי שירטים" },
      { id: "pants", name: "מכנסיים" },
      { id: "polo", name: "פולו" },
      { id: "shorts", name: "שורטים" },
      { id: "jackets", name: "מעילים וג'קטים" },
      { id: "training-pants", name: "מכנס טרינינג" },
    ],
  },
];

const BASE_PRODUCTS = [
  { id: "blazer-big", name: "בלייזר כחול", section: "big", category: "blazers", price: 349, sale: { type: "price", value: 279 }, sizes: SIZES.bigTops, colors: colors("navy", "black"), image: "images/p14-blazer.jpg", desc: "בלייזר בגזרה מרווחת למידות גדולות. מוצר לדוגמה לפיילוט בלבד." },
  { id: "polo-big", name: "חולצת פולו", section: "big", category: "polo", price: 159, sizes: SIZES.bigTops, colors: colors("navy", "white", "green"), image: "images/p08-polo.jpg", desc: "פולו קלאסי בגזרה רחבה. מוצר לדוגמה לפיילוט בלבד." },
  { id: "hoodie-big", name: "קפוצ'ון", section: "big", category: "hoodie-training", price: 189, sizes: SIZES.bigTops, colors: colors("grey", "black", "navy"), image: "images/p04-sweatshirt.jpg", desc: "קפוצ'ון רך ונוח, בגזרה מרווחת. מוצר לדוגמה לפיילוט בלבד." },
  { id: "sweats-big", name: "מכנסי טרנינג", section: "big", category: "hoodie-training", price: 169, sizes: SIZES.bigBottoms, colors: colors("grey", "black", "navy"), image: "images/p13-sweats.jpg", desc: "מכנסי טרנינג במידות גדולות. מוצר לדוגמה לפיילוט בלבד." },
  { id: "coat-big", name: "ג'קט בומבר", section: "big", category: "coats", price: 259, sizes: SIZES.bigTops, colors: colors("clay", "black"), image: "images/p07-jacket.jpg", desc: "מעיל קל בגזרת Big Size. מוצר לדוגמה לפיילוט בלבד." },
  { id: "oxford-big", name: "חולצה מכופתרת אוקספורד", section: "big", category: "shirts", price: 199, sale: { type: "percent", value: 20 }, sizes: SIZES.bigTops, colors: colors("white", "sky"), image: "images/p05-shirt.jpg", desc: "חולצה מכופתרת בגזרה מרווחת. מוצר לדוגמה לפיילוט בלבד." },
  { id: "tee-big", name: "טי שירט כותנה", section: "big", category: "tees", price: 99, sale: { type: "percent", value: 15 }, sizes: SIZES.bigTops, colors: colors("white", "black", "sand"), image: "images/p01-tshirt.jpg", desc: "טי שירט רך מכותנה, בגזרה רחבה. מוצר לדוגמה לפיילוט בלבד." },
  { id: "knit-big", name: "סריג צווארון עגול", section: "big", category: "knits", price: 229, sizes: SIZES.bigTops, colors: colors("charcoal", "navy", "black"), image: "images/p15-sweater.jpg", desc: "סריג חם בגזרה מרווחת. מוצר לדוגמה לפיילוט בלבד." },
  { id: "pants-big", name: "מכנסי צ'ינו", section: "big", category: "pants", price: 199, sizes: SIZES.bigBottoms, colors: colors("khaki", "navy", "olive"), image: "images/p06-chinos.jpg", desc: "מכנסיים במידות 44 עד 60. מוצר לדוגמה לפיילוט בלבד." },
  { id: "shorts-big", name: "שורטים", section: "big", category: "shorts", price: 149, sizes: SIZES.bigBottoms, colors: colors("khaki", "navy"), image: "images/p16-shorts.jpg", desc: "שורטים בגזרה מרווחת. מוצר לדוגמה לפיילוט בלבד." },

  { id: "ls-tall", name: "חולצה שרוול ארוך", section: "tall", category: "longsleeve", price: 129, sizes: SIZES.tallTops, colors: colors("navy", "black", "grey"), image: "images/p20-longsleeve.jpg", desc: "חולצה עם שרוול וגוף ארוכים לגבוהים. מוצר לדוגמה לפיילוט בלבד." },
  { id: "oxford-tall", name: "חולצה מכופתרת ארוכה", section: "tall", category: "shirts", price: 209, sizes: SIZES.tallTops, colors: colors("white", "sky"), image: "images/p05-shirt.jpg", desc: "מכופתרת בגזרת LT עד 4XLT. מוצר לדוגמה לפיילוט בלבד." },
  { id: "tee-tall", name: "טי שירט ארוך", section: "tall", category: "tees", price: 109, sizes: SIZES.tallTops, colors: colors("white", "black", "sand"), image: "images/p01-tshirt.jpg", desc: "טי שירט באורך מותאם לגבוהים. מוצר לדוגמה לפיילוט בלבד." },
  { id: "pants-tall", name: "מכנסי צ'ינו ארוכים", section: "tall", category: "pants", price: 209, sizes: SIZES.tallBottoms, colors: colors("khaki", "navy", "olive"), image: "images/p06-chinos.jpg", desc: "מכנסיים באורך רגל ארוך (32L עד 42L). מוצר לדוגמה לפיילוט בלבד." },
  { id: "polo-tall", name: "חולצת פולו ארוכה", section: "tall", category: "polo", price: 169, sizes: SIZES.tallTops, colors: colors("navy", "white", "green"), image: "images/p08-polo.jpg", desc: "פולו עם גוף ושרוולים ארוכים יותר. מוצר לדוגמה לפיילוט בלבד." },
  { id: "shorts-tall", name: "שורטים ארוכים", section: "tall", category: "shorts", price: 159, sizes: SIZES.tallBottoms, colors: colors("khaki", "navy"), image: "images/p16-shorts.jpg", desc: "שורטים באורך מותאם לגבוהים. מוצר לדוגמה לפיילוט בלבד." },
  { id: "jacket-tall", name: "ג'קט בומבר ארוך", section: "tall", category: "jackets", price: 269, sizes: SIZES.tallTops, colors: colors("clay", "black"), image: "images/p07-jacket.jpg", desc: "ג'קט עם שרוול וגוף ארוכים יותר. מוצר לדוגמה לפיילוט בלבד." },
  { id: "sweats-tall", name: "מכנס טרינינג ארוך", section: "tall", category: "training-pants", price: 179, sizes: SIZES.tallBottoms, colors: colors("grey", "black", "navy"), image: "images/p13-sweats.jpg", desc: "מכנס טרינינג באורך רגל ארוך. מוצר לדוגמה לפיילוט בלבד." },

  { id: "shoe-fashion", name: "נעלי אופנה", section: "shoes", category: "fashion", price: 329, sizes: SIZES.shoes, colors: colors("grey", "black", "white"), image: "images/p18-sneakers.jpg", desc: "נעלי אופנה במידות גדולות, החל מ-47. מוצר לדוגמה לפיילוט בלבד." },
  { id: "shoe-events", name: "נעליים לאירועים", section: "shoes", category: "events", price: 449, sale: { type: "price", value: 349, endDate: "2027-12-31" }, sizes: SIZES.shoes, colors: colors("black", "brown"), image: "images/p17-dress-shoes.jpg", desc: "נעלי עור לאירועים, ממידה 47. מוצר לדוגמה לפיילוט בלבד." },
  { id: "shoe-sport", name: "נעלי ספורט", section: "shoes", category: "sport", price: 299, sizes: SIZES.shoes, colors: colors("grey", "white", "navy"), image: "images/p18-sneakers.jpg", desc: "נעלי ספורט ממידה 47 ומעלה. מוצר לדוגמה לפיילוט בלבד." },
  { id: "sandals", name: "כפכפים", section: "shoes", category: "sandals", price: 179, sizes: SIZES.shoes, colors: colors("brown", "black"), image: "images/p19-sandals.jpg", desc: "כפכפי עור נוחים, ממידה 47. מוצר לדוגמה לפיילוט בלבד." },
  { id: "sandals-comfort", name: "סנדלי נוחות", section: "shoes", category: "birkenstock", price: 249, sizes: SIZES.shoes, colors: colors("brown", "black", "sand"), image: "images/p19-sandals.jpg", desc: "סנדלי נוחות לדוגמה בקטגוריה זו. המוצר אינו מותג אמיתי ומוצג לפיילוט בלבד." },
];

function ils(n) {
  return `${Number(n).toLocaleString("he-IL")} ₪`;
}

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      cart: raw.cart || [],
      orders: raw.orders || [],
      overrides: raw.overrides || {},
      extra: raw.extra || [],
      removed: raw.removed || [],
    };
  } catch {
    return { cart: [], orders: [], overrides: {}, extra: [], removed: [] };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState();

function catalog() {
  const base = BASE_PRODUCTS
    .filter((p) => !state.removed.includes(p.id))
    .map((p) => ({ ...p, ...(state.overrides[p.id] || {}) }));
  return [...base, ...state.extra];
}

function productById(id) {
  return catalog().find((p) => p.id === id);
}

function sectionById(id) {
  return SECTIONS.find((s) => s.id === id);
}

function catName(sectionId, catId) {
  return sectionById(sectionId)?.cats.find((c) => c.id === catId)?.name || catId || "";
}

function productMeta(p) {
  return [sectionById(p.section)?.name, catName(p.section, p.category)].filter(Boolean).join(" · ");
}

function productImage(p) {
  if (p.images && p.images.length) return p.images[0];
  return p.image || "";
}

function isOnSale(p) {
  const s = p?.sale;
  if (!s || s.value === "" || s.value == null) return false;
  if (Number(s.value) <= 0) return false;
  if (s.endDate) {
    const end = new Date(s.endDate + "T23:59:59");
    if (Number.isNaN(end.getTime()) || Date.now() > end.getTime()) return false;
  }
  if (s.type === "price" && Number(s.value) >= Number(p.price)) return false;
  return true;
}

function effectivePrice(p) {
  if (!isOnSale(p)) return Number(p.price);
  if (p.sale.type === "percent") {
    return Math.max(0, Math.round(Number(p.price) * (1 - Number(p.sale.value) / 100)));
  }
  return Number(p.sale.value);
}

function priceBlock(p, cls = "") {
  if (isOnSale(p)) {
    return `<span class="price-row ${cls}"><span class="price-old">${ils(p.price)}</span><span class="price-sale">${ils(effectivePrice(p))}</span></span>`;
  }
  return `<span class="price-row ${cls}"><span class="price">${ils(p.price)}</span></span>`;
}

function cartCount() {
  return state.cart.reduce((s, l) => s + l.qty, 0);
}

function cartSubtotal() {
  return state.cart.reduce((s, l) => {
    const p = productById(l.id);
    return s + (p ? effectivePrice(p) * l.qty : 0);
  }, 0);
}

function parseRoute() {
  const raw = (location.hash || "#/").replace(/^#/, "") || "/";
  const parts = raw.split("/").filter(Boolean);
  if (parts.length === 0) return { name: "home" };
  if (parts[0] === "s") return { name: "section", section: parts[1], cat: parts[2] || "all" };
  if (parts[0] === "p") return { name: "product", id: parts[1] };
  if (parts[0] === "contact") return { name: "contact" };
  if (parts[0] === "cart") return { name: "cart" };
  if (parts[0] === "checkout") return { name: "checkout" };
  if (parts[0] === "pay") return { name: "pay" };
  if (parts[0] === "success") return { name: "success", id: parts[1] };
  if (parts[0] === "admin" && parts[1] === "new") return { name: "admin-form" };
  if (parts[0] === "admin" && parts[1] === "edit") return { name: "admin-form", id: parts[2] };
  if (parts[0] === "admin") return { name: "admin" };
  return { name: "home" };
}

function go(hash) { location.hash = hash; }

function cartIcon() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h15l-1.5 9h-12z"/><path d="M6 7 5 3H2"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></svg>`;
}
function menuIcon() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`;
}
function closeIcon() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
}

function header() {
  const n = cartCount();
  const route = parseRoute();
  return `
    <div class="topbar">
      <a href="tel:${PHONE}">${PHONE_DISPLAY}</a>
      <span class="dim">פיילוט לדוגמה · אין סליקה אמיתית</span>
    </div>
    <header class="header">
      <div class="wrap header-row">
        <button type="button" class="icon-btn menu-btn" id="menu-open" aria-label="תפריט">${menuIcon()}</button>
        <a class="logo" href="#/" aria-label="${STORE_NAME} — חזרה לדף הבית">
          <img src="images/logo.png" alt="Big&amp;Tallmen — MIGHTY HIGH FASHION" />
        </a>
        <a class="icon-btn cart" href="#/cart" aria-label="העגלה${n ? `, ${n} פריטים` : ""}">
          ${cartIcon()}
          ${n ? `<span class="cart-count">${n}</span>` : ""}
        </a>
      </div>
      <nav class="desk-nav" aria-label="תפריט ראשי">
        <ul>
          ${SECTIONS.map((s) => {
            const on = route.section === s.id ? " is-on" : "";
            return `<li>
              <a class="${on}" href="#/s/${s.id}">${s.name}</a>
              ${s.cats.length ? `<div class="drop">${s.cats.map((c) => `<a href="#/s/${s.id}/${c.id}">${c.name}</a>`).join("")}</div>` : ""}
            </li>`;
          }).join("")}
          <li><a class="${route.name === "contact" ? "is-on" : ""}" href="#/contact">צור קשר</a></li>
        </ul>
      </nav>
    </header>
  `;
}

function drawerHtml() {
  return `
    <div class="drawer-bg" id="drawer-bg" hidden></div>
    <aside class="drawer" id="drawer" hidden>
      <div class="drawer-head">
        <strong>תפריט</strong>
        <button type="button" class="icon-btn" id="menu-close" aria-label="סגירה">${closeIcon()}</button>
      </div>
      ${SECTIONS.map((s) => s.cats.length ? `
        <div class="acc" data-acc="${s.id}">
          <button type="button" class="acc-btn">${s.name} <span>▾</span></button>
          <div class="acc-list">
            <a href="#/s/${s.id}">כל ${s.name}</a>
            ${s.cats.map((c) => `<a href="#/s/${s.id}/${c.id}">${c.name}</a>`).join("")}
          </div>
        </div>
      ` : `<a class="drawer-link" href="#/s/${s.id}">${s.name}</a>`).join("")}
      <a class="drawer-link" href="#/contact">צור קשר</a>
    </aside>
  `;
}

function bindHeader() {
  const open = document.getElementById("menu-open");
  const close = document.getElementById("menu-close");
  const bg = document.getElementById("drawer-bg");
  const drawer = document.getElementById("drawer");
  const show = (v) => {
    if (!drawer) return;
    drawer.hidden = !v;
    bg.hidden = !v;
    document.body.style.overflow = v ? "hidden" : "";
  };
  open?.addEventListener("click", () => show(true));
  close?.addEventListener("click", () => show(false));
  bg?.addEventListener("click", () => show(false));
  drawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => show(false)));
  drawer?.querySelectorAll(".acc-btn").forEach((btn) => {
    btn.addEventListener("click", () => btn.parentElement.classList.toggle("is-open"));
  });
}

function footer() {
  return `
    <footer class="footer">
      <div class="wrap footer-grid">
        <div>
          <img class="logo-foot" src="images/logo.png" alt="Big&amp;Tallmen" />
          <p class="muted">פיילוט לדוגמה · המוצרים והתמונות אינם מלאי אמיתי · המחירים כוללים מע״מ להמחשה.</p>
        </div>
        <div>
          <h3>על החנות</h3>
          <p>החנות מיועדת לגברים בגובה 1.90 מטר ומעלה, או לגברים במידות גדולות.</p>
        </div>
        <div>
          <h3>מידע נוסף</h3>
          <p>ביגוד אופנתי למידות גדולות ולגבוהים. אם לא מצאתם את המידה, השאירו הודעה ונחזור אליכם.</p>
        </div>
        <div>
          <h3>צור קשר</h3>
          <p>${ADDRESS}<br>טלפון: <a href="tel:${PHONE}">${PHONE_DISPLAY}</a><br>פקס: 03-6094464<br><a href="mailto:${EMAIL}">${EMAIL}</a></p>
          <p style="margin-top:8px"><a href="#/contact">לעמוד צור קשר</a> · <a href="#/admin">ניהול דמו</a></p>
        </div>
      </div>
    </footer>
  `;
}

function renderHome() {
  return `
    ${header()}
    ${drawerHtml()}
    <main>
      <section class="hero wrap">
        <div class="hero-kicker">MIGHTY HIGH FASHION</div>
        <h1>בגדי גברים במידות גדולות ולגבוהים</h1>
        <p>כך יכולה להיראות החנות: מדורים לפי התפריט שלכם, קטגוריות נפרדות, עגלה, משלוח או איסוף, ותשלום מאובטח דרך טרנזילה. כל המוצרים כאן הם דוגמה בלבד.</p>
      </section>
      <div class="wrap section-cards">
        ${SECTIONS.map((s) => `
          <a class="section-card" href="#/s/${s.id}">
            <div class="section-kicker">${s.kicker}</div>
            <h2>${s.name}</h2>
            <p>${s.blurb}</p>
            <span class="section-cta">לקטלוג</span>
          </a>
        `).join("")}
      </div>
    </main>
    ${footer()}
  `;
}

function sectionProducts(sectionId, catId) {
  const all = catalog();
  if (sectionId === "sale") {
    const onSale = all.filter(isOnSale);
    if (catId === "all") return onSale;
    return onSale.filter((p) => p.category === catId);
  }
  return all.filter((p) => p.section === sectionId && (catId === "all" || p.category === catId));
}

function crumbs(items) {
  return `<nav class="crumbs" aria-label="ניווט">${items.map((it, i) => i < items.length - 1 ? `<a href="${it.href}">${it.label}</a> <span>›</span> ` : `<span>${it.label}</span>`).join("")}</nav>`;
}

function renderSection(sectionId, catId) {
  const section = sectionById(sectionId);
  if (!section) {
    return `${header()}${drawerHtml()}<main class="wrap empty"><h1>המדור לא נמצא</h1><a class="btn" href="#/">חזרה לדף הבית</a></main>${footer()}`;
  }
  const current = section.cats.some((c) => c.id === catId) ? catId : "all";
  const list = sectionProducts(section.id, current);
  const title = current === "all" ? section.name : catName(section.id, current);
  return `
    ${header()}
    ${drawerHtml()}
    <main>
      <div class="wrap">
        ${crumbs([{ href: "#/", label: "דף הבית" }, { href: "#/s/" + section.id, label: section.name }].concat(current === "all" ? [] : [{ href: "#/s/" + section.id + "/" + current, label: title }]))}
        <div class="section-hero">
          <div class="section-kicker">${section.kicker}</div>
          <h1>${section.name}</h1>
          <p class="muted">${section.blurb}</p>
        </div>
        ${section.cats.length ? `
          <nav class="cats" aria-label="קטגוריות במדור ${section.name}">
            <a class="cat${current === "all" ? " is-on" : ""}" href="#/s/${section.id}">הכל</a>
            ${section.cats.map((c) => `<a class="cat${c.id === current ? " is-on" : ""}" href="#/s/${section.id}/${c.id}">${c.name}</a>`).join("")}
          </nav>
        ` : ""}
        <div class="section-head">
          <h2>${title}</h2>
          <span class="muted">${list.length} מוצרים</span>
        </div>
        <div class="grid">
          ${list.length ? list.map(productCard).join("") : `<p class="empty">אין מוצרים להצגה בקטגוריה זו.</p>`}
        </div>
      </div>
    </main>
    ${footer()}
  `;
}

function productCard(p) {
  return `
    <a class="card" href="#/p/${p.id}">
      <div class="card-img">
        <img src="${productImage(p)}" alt="${escapeHtml(p.name)}" />
        <span class="ribbon">מוצר לדוגמה</span>
        ${isOnSale(p) ? `<span class="badge-sale">מבצע</span>` : ""}
      </div>
      <div class="card-body">
        <div class="card-cat">${escapeHtml(productMeta(p))}</div>
        <div class="card-name">${escapeHtml(p.name)}</div>
        ${priceBlock(p)}
      </div>
    </a>
  `;
}

function renderProduct(id) {
  const p = productById(id);
  if (!p) {
    return `${header()}${drawerHtml()}<main class="wrap empty"><h1>המוצר לא נמצא</h1><a class="btn" href="#/">חזרה לחנות</a></main>${footer()}`;
  }
  const imgs = (p.images && p.images.length ? p.images : [p.image]).filter(Boolean);
  const section = sectionById(p.section);
  const backHref = `#/s/${p.section}${p.category ? "/" + p.category : ""}`;
  return `
    ${header()}
    ${drawerHtml()}
    <main class="wrap">
      ${crumbs([{ href: "#/", label: "דף הבית" }, { href: "#/s/" + p.section, label: escapeHtml(section?.name || "") }].concat(p.category ? [{ href: backHref, label: escapeHtml(catName(p.section, p.category)) }] : []).concat([{ href: "#/p/" + p.id, label: escapeHtml(p.name) }]))}
      <article class="product">
        <div>
          <div class="product-img">
            <img id="main-photo" src="${imgs[0]}" alt="${escapeHtml(p.name)}" />
            <span class="ribbon">מוצר לדוגמה</span>
            ${isOnSale(p) ? `<span class="badge-sale">מבצע</span>` : ""}
          </div>
          ${imgs.length > 1 ? `<div class="thumbs" id="thumbs">${imgs.map((src, i) => `<button type="button" class="${i === 0 ? "is-on" : ""}" data-src="${src}"><img src="${src}" alt=""></button>`).join("")}</div>` : ""}
        </div>
        <div class="product-info">
          <div class="card-cat">${escapeHtml(productMeta(p))}</div>
          <h1>${escapeHtml(p.name)}</h1>
          ${priceBlock(p)} <span class="muted">כולל מע״מ (להמחשה)</span>
          <p class="desc">${escapeHtml(p.desc || "")}</p>
          ${section?.sizesHint ? `<p class="muted">מידות במדור זה: ${escapeHtml(section.sizesHint)}</p>` : ""}
          ${isOnSale(p) && p.sale.endDate ? `<p class="muted">המבצע עד ${escapeHtml(p.sale.endDate)}</p>` : ""}
          <div class="field-label">צבע</div>
          <div class="swatches" id="colors">
            ${(p.colors || []).map((c, i) => `<button type="button" class="swatch${i === 0 ? " is-on" : ""}" data-color="${c.id}" style="background:${c.hex}" title="${escapeHtml(c.name)}" aria-label="${escapeHtml(c.name)}"></button>`).join("")}
          </div>
          <div class="field-label">מידה</div>
          <div class="sizes" id="sizes">
            ${(p.sizes || []).map((s, i) => `<button type="button" class="size${i === 0 ? " is-on" : ""}" data-size="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join("")}
          </div>
          <div class="field-label">כמות</div>
          <div class="qty">
            <button type="button" id="qty-minus" aria-label="הפחתה">−</button>
            <span id="qty-val">1</span>
            <button type="button" id="qty-plus" aria-label="הוספה">+</button>
          </div>
          <p class="err" id="buy-err"></p>
          <div class="desktop-buy"><button type="button" class="btn btn-block" id="add-cart">הוספה לסל</button></div>
        </div>
      </article>
    </main>
    <div class="sticky-buy">
      <button type="button" class="btn btn-block" id="add-cart-m">הוספה לסל · ${ils(effectivePrice(p))}</button>
    </div>
    ${footer()}
  `;
}

function bindProduct(p) {
  let color = p.colors?.[0]?.id;
  let size = p.sizes?.[0];
  let qty = 1;
  document.getElementById("thumbs")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-src]");
    if (!btn) return;
    document.getElementById("main-photo").src = btn.dataset.src;
    document.querySelectorAll("#thumbs button").forEach((el) => el.classList.toggle("is-on", el === btn));
  });
  document.getElementById("colors")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-color]");
    if (!btn) return;
    color = btn.dataset.color;
    document.querySelectorAll("#colors .swatch").forEach((el) => el.classList.toggle("is-on", el === btn));
  });
  document.getElementById("sizes")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-size]");
    if (!btn) return;
    size = btn.dataset.size;
    document.querySelectorAll("#sizes .size").forEach((el) => el.classList.toggle("is-on", el === btn));
  });
  const qtyVal = document.getElementById("qty-val");
  document.getElementById("qty-minus").onclick = () => { qty = Math.max(1, qty - 1); qtyVal.textContent = qty; };
  document.getElementById("qty-plus").onclick = () => { qty = Math.min(9, qty + 1); qtyVal.textContent = qty; };
  const add = () => {
    if (!color || !size) {
      document.getElementById("buy-err").textContent = "בחרו מידה וצבע.";
      return;
    }
    const key = `${p.id}|${color}|${size}`;
    const existing = state.cart.find((l) => `${l.id}|${l.color}|${l.size}` === key);
    if (existing) existing.qty = Math.min(9, existing.qty + qty);
    else state.cart.push({ id: p.id, color, size, qty });
    saveState();
    toast(`נוסף לסל. <a href="#/cart">לעגלה</a>`);
    render();
  };
  document.getElementById("add-cart")?.addEventListener("click", add);
  document.getElementById("add-cart-m")?.addEventListener("click", add);
}

function lineColorName(p, colorId) {
  return p.colors?.find((c) => c.id === colorId)?.name || colorId;
}

function renderCart() {
  const valid = state.cart.filter((l) => productById(l.id));
  if (valid.length !== state.cart.length) { state.cart = valid; saveState(); }
  if (!state.cart.length) {
    return `${header()}${drawerHtml()}<main class="wrap empty"><h1 class="page-title">העגלה ריקה</h1><p>עדיין לא נוספו מוצרים.</p><p style="margin-top:18px"><a class="btn" href="#/">לקטלוג</a></p></main>${footer()}`;
  }
  const sub = cartSubtotal();
  return `
    ${header()}${drawerHtml()}
    <main class="wrap">
      <h1 class="page-title">העגלה</h1>
      <p class="muted" style="margin-bottom:16px">${cartCount()} פריטים · הכל מוצרי דוגמה</p>
      <div class="layout">
        <div class="panel">${cartLines()}</div>
        <aside class="panel">
          <div class="summary-row"><span>ביניים</span><span>${ils(sub)}</span></div>
          <div class="summary-row muted"><span>משלוח</span><span>יחושב בקופה</span></div>
          <div class="summary-row total"><span>לתשלום ביניים</span><span>${ils(sub)}</span></div>
          <a class="btn btn-block" href="#/checkout" style="margin-top:16px">לקופה</a>
          <a class="btn btn-ghost btn-block" href="#/" style="margin-top:8px">המשך בקנייה</a>
        </aside>
      </div>
    </main>
    ${footer()}
  `;
}

function cartLines() {
  return state.cart.map((l, i) => {
    const p = productById(l.id);
    if (!p) return "";
    return `
      <div class="line">
        <img src="${productImage(p)}" alt="" />
        <div>
          <div class="line-name">${escapeHtml(p.name)}</div>
          <div class="line-meta">${escapeHtml(productMeta(p))} · ${escapeHtml(lineColorName(p, l.color))} · מידה ${escapeHtml(l.size)}</div>
          <div class="qty" style="margin-top:8px">
            <button type="button" data-act="dec" data-i="${i}" aria-label="הפחתה">−</button>
            <span>${l.qty}</span>
            <button type="button" data-act="inc" data-i="${i}" aria-label="הוספה">+</button>
          </div>
          <button type="button" class="remove" data-act="rm" data-i="${i}">הסרה</button>
        </div>
        <div class="line-price">${ils(effectivePrice(p) * l.qty)}</div>
      </div>
    `;
  }).join("");
}

function bindCart() {
  document.querySelectorAll("[data-act]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.i);
      if (!state.cart[i]) return;
      if (btn.dataset.act === "inc") state.cart[i].qty = Math.min(9, state.cart[i].qty + 1);
      if (btn.dataset.act === "dec") state.cart[i].qty = Math.max(1, state.cart[i].qty - 1);
      if (btn.dataset.act === "rm") state.cart.splice(i, 1);
      saveState();
      render();
    });
  });
}

function renderCheckout() {
  if (!state.cart.length) { go("#/cart"); return renderCart(); }
  const sub = cartSubtotal();
  return `
    ${header()}${drawerHtml()}
    <main class="wrap">
      <a class="back" href="#/cart">חזרה לעגלה</a>
      <h1 class="page-title">קופה</h1>
      <p class="muted" style="margin-bottom:16px">בחרו משלוח או איסוף עצמי. בשלב הבא יוצג עמוד תשלום לדוגמה של טרנזילה — בלי סליקה אמיתית.</p>
      <div class="layout">
        <div class="panel">
          <div class="field-label" style="margin-top:0">אופן קבלה</div>
          <div class="choices">
            <button type="button" class="choice is-on" data-fulfill="shipping" id="ch-ship">
              <strong>משלוח עד הבית</strong>
              <span>${ils(SHIPPING_FEE)} · נשלח לכתובת שתמלאו כאן</span>
            </button>
            <button type="button" class="choice" data-fulfill="pickup" id="ch-pick">
              <strong>איסוף עצמי מהחנות</strong>
              <span>חינם · ${ADDRESS}</span>
            </button>
          </div>
          <form class="form" id="checkout-form">
            <div class="form-row two">
              <label class="fld">שם מלא <input name="name" required autocomplete="name" /></label>
              <label class="fld">טלפון <input name="phone" required inputmode="tel" autocomplete="tel" placeholder="050-0000000" /></label>
            </div>
            <div id="ship-fields">
              <label class="fld">עיר <input name="city" autocomplete="address-level2" /></label>
              <div class="form-row three">
                <label class="fld">רחוב <input name="street" autocomplete="address-line1" /></label>
                <label class="fld">מספר בית <input name="house" /></label>
                <label class="fld">דירה <input name="apt" /></label>
              </div>
              <label class="fld">מיקוד <input name="zip" inputmode="numeric" autocomplete="postal-code" /></label>
            </div>
            <div id="pickup-fields" hidden>
              <div class="pay-note" style="margin:0">איסוף מכתובת החנות: <strong>${ADDRESS}</strong>.</div>
            </div>
            <label class="fld">הערות להזמנה <textarea name="notes" rows="3"></textarea></label>
            <p class="err" id="co-err"></p>
            <button type="submit" class="btn btn-block">המשך לתשלום מאובטח (דמו)</button>
          </form>
        </div>
        <aside class="panel" id="co-sum">${checkoutSummary("shipping")}</aside>
      </div>
    </main>
    ${footer()}
  `;
}

function checkoutSummary(fulfill) {
  const sub = cartSubtotal();
  const ship = fulfill === "shipping" ? SHIPPING_FEE : 0;
  return `
    <div class="muted" style="margin-bottom:10px">סיכום הזמנה</div>
    ${state.cart.map((l) => {
      const p = productById(l.id);
      if (!p) return "";
      return `<div class="summary-row"><span>${escapeHtml(p.name)} × ${l.qty}</span><span>${ils(effectivePrice(p) * l.qty)}</span></div>`;
    }).join("")}
    <div class="summary-row"><span>ביניים</span><span>${ils(sub)}</span></div>
    <div class="summary-row"><span>${fulfill === "shipping" ? "משלוח" : "איסוף עצמי"}</span><span>${ship ? ils(ship) : "חינם"}</span></div>
    <div class="summary-row total"><span>לתשלום</span><span>${ils(sub + ship)}</span></div>
  `;
}

function bindCheckout() {
  const pending = getPending();
  let fulfill = pending?.fulfill === "pickup" ? "pickup" : "shipping";
  if (pending?.customer) {
    const form = document.getElementById("checkout-form");
    Object.entries(pending.customer).forEach(([k, v]) => { if (form.elements[k] != null) form.elements[k].value = v; });
  }
  const shipFields = document.getElementById("ship-fields");
  const pickupFields = document.getElementById("pickup-fields");
  const sum = document.getElementById("co-sum");
  function applyFulfill(next) {
    fulfill = next;
    document.querySelectorAll(".choice").forEach((el) => el.classList.toggle("is-on", el.dataset.fulfill === fulfill));
    shipFields.hidden = fulfill !== "shipping";
    pickupFields.hidden = fulfill !== "pickup";
    ["city", "street", "house"].forEach((n) => {
      const el = document.querySelector(`[name="${n}"]`);
      if (el) el.required = fulfill === "shipping";
    });
    sum.innerHTML = checkoutSummary(fulfill);
  }
  document.querySelectorAll(".choice").forEach((btn) => btn.addEventListener("click", () => applyFulfill(btn.dataset.fulfill)));
  applyFulfill(fulfill);
  document.getElementById("checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const err = document.getElementById("co-err");
    if (!data.name?.trim() || !data.phone?.trim()) { err.textContent = "מלאו שם וטלפון."; return; }
    if (fulfill === "shipping" && (!data.city?.trim() || !data.street?.trim() || !data.house?.trim())) {
      err.textContent = "למשלוח נדרשים עיר, רחוב ומספר בית.";
      return;
    }
    const sub = cartSubtotal();
    const shipping = fulfill === "shipping" ? SHIPPING_FEE : 0;
    const order = {
      id: "P" + Date.now().toString().slice(-8),
      createdAt: new Date().toISOString(),
      fulfill,
      customer: data,
      items: state.cart.map((l) => {
        const p = productById(l.id);
        return { ...l, name: p?.name || l.id, price: p ? effectivePrice(p) : 0, image: p ? productImage(p) : "" };
      }),
      subtotal: sub,
      shipping,
      total: sub + shipping,
    };
    sessionStorage.setItem(PENDING_KEY, JSON.stringify(order));
    go("#/pay");
  });
}

function getPending() {
  try { return JSON.parse(sessionStorage.getItem(PENDING_KEY) || "null"); }
  catch { return null; }
}

function renderPay() {
  const order = getPending();
  if (!order) {
    return `${header()}${drawerHtml()}<main class="wrap empty"><h1>אין הזמנה ממתינה</h1><a class="btn" href="#/cart">לעגלה</a></main>${footer()}`;
  }
  const fulfillLabel = order.fulfill === "shipping" ? "משלוח עד הבית" : "איסוף עצמי";
  return `
    ${header()}
    <div class="pay-page">
      <div class="pay-card">
        <div class="pay-head">
          <div><div class="pay-brand">TRANZILA</div><div class="lock">עמוד תשלום מאובטח</div></div>
          <div class="lock">שלב דמו</div>
        </div>
        <div class="pay-demo-flag">סביבת הדגמה בלבד — אין סליקה אמיתית</div>
        <div class="pay-body">
          <div class="pay-row"><span>בית עסק</span><strong>Big&amp;Tallmen (פיילוט)</strong></div>
          <div class="pay-row"><span>מספר הזמנה</span><strong>${escapeHtml(order.id)}</strong></div>
          <div class="pay-row"><span>אופן קבלה</span><strong>${fulfillLabel}</strong></div>
          <div class="pay-amount">${ils(order.total)}</div>
          <div class="pay-note">בפיילוט זה <strong>לא מוזנים פרטי כרטיס אשראי</strong> ולא מתבצעת סליקה. בגרסה האמיתית תועברו מכאן לעמוד התשלום המאובטח של טרנזילה.</div>
          <div class="pay-actions">
            <button type="button" class="btn btn-block" id="pay-ok">סימולציה: תשלום הצליח</button>
            <button type="button" class="btn btn-ghost btn-block" id="pay-cancel">ביטול וחזרה לקופה</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function bindPay() {
  const order = getPending();
  document.getElementById("pay-cancel")?.addEventListener("click", () => go("#/checkout"));
  document.getElementById("pay-ok")?.addEventListener("click", () => {
    if (!order) return;
    state.orders.unshift({ ...order, status: "שולם (דמו)", paidAt: new Date().toISOString() });
    state.cart = [];
    saveState();
    sessionStorage.removeItem(PENDING_KEY);
    go("#/success/" + order.id);
  });
}

function renderSuccess(id) {
  const order = state.orders.find((o) => o.id === id) || state.orders[0];
  if (!order) {
    return `${header()}${drawerHtml()}<main class="wrap empty"><h1>ההזמנה לא נמצאה</h1><a class="btn" href="#/">לחנות</a></main>${footer()}`;
  }
  const fulfillLabel = order.fulfill === "shipping" ? "משלוח עד הבית" : "איסוף עצמי";
  return `
    ${header()}${drawerHtml()}
    <main class="wrap success">
      <div class="success-mark">✓</div>
      <h1>ההזמנה נקלטה (דמו)</h1>
      <p class="muted">מספר הזמנה ${escapeHtml(order.id)} · ${ils(order.total)}</p>
      <p style="margin:12px auto;max-width:32em">זה היה תשלום מדומה בלבד. לא חויב כרטיס. בגרסה האמיתית כאן יופיע אישור מטרנזילה.</p>
      <p class="muted">${fulfillLabel}</p>
      <p style="margin-top:22px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        <a class="btn" href="#/">חזרה לחנות</a>
        <a class="btn btn-ghost" href="#/admin">צפייה בהזמנה בניהול</a>
      </p>
    </main>
    ${footer()}
  `;
}

function renderContact() {
  return `
    ${header()}${drawerHtml()}
    <main class="wrap contact">
      ${crumbs([{ href: "#/", label: "דף הבית" }, { href: "#/contact", label: "צור קשר" }])}
      <h1 class="page-title">צור קשר</h1>
      <div class="layout">
        <div class="panel">
          <p>החנות מיועדת לגברים בגובה 1.90 מטר ומעלה, או לגברים במידות גדולות. בעל החנות, מיכה פוקס (גובה 2.04 מטר), הקים אותה כדי לתת מענה הולם ללבוש ולהנעלה — בלי להתפשר על סגנון ואיכות.</p>
          <p style="margin-top:14px"><strong>כתובת:</strong> ${ADDRESS}</p>
          <p><strong>טלפון:</strong> <a href="tel:${PHONE}">${PHONE_DISPLAY}</a></p>
          <p><strong>פקס:</strong> 03-6094464</p>
          <p><strong>דוא״ל:</strong> <a href="mailto:${EMAIL}">${EMAIL}</a></p>
        </div>
        <form class="panel form" id="contact-form">
          <label class="fld">שם מלא * <input name="name" required autocomplete="name" /></label>
          <label class="fld">טלפון * <input name="phone" required inputmode="tel" autocomplete="tel" /></label>
          <label class="fld">דוא״ל <input name="email" type="email" autocomplete="email" /></label>
          <label class="fld">הודעה <textarea name="message" required rows="4"></textarea></label>
          <p class="muted">בפיילוט ההודעה נשמרת בדפדפן בלבד ואינה נשלחת באמת.</p>
          <p class="err" id="contact-err"></p>
          <button type="submit" class="btn btn-block">שליחה</button>
        </form>
      </div>
    </main>
    ${footer()}
  `;
}

function renderAdmin() {
  const list = catalog();
  return `
    ${header()}${drawerHtml()}
    <main class="wrap" style="padding-bottom:48px">
      <h1 class="page-title">ניהול דמו</h1>
      <p class="muted" style="margin-bottom:16px">כאן אפשר להוסיף מוצרים, לשנות מחיר, להגדיר מבצע ולהסיר מוצר. השינויים נשמרים <strong>בדפדפן הזה בלבד</strong> (localStorage). בגרסה האמיתית יידרש שרת כדי שהשינויים יופיעו אצל כל הלקוחות.</p>
      <p style="margin-bottom:16px"><a class="btn" href="#/admin/new">הוספת מוצר</a></p>
      <div class="panel" style="margin-bottom:18px">
        <h2 style="font-size:1.2rem;margin-bottom:10px">הזמנות (${state.orders.length})</h2>
        ${state.orders.length === 0 ? `<p class="muted">עדיין אין הזמנות בדפדפן הזה.</p>` : `
          <div class="table-wrap"><table>
            <thead><tr><th>מספר</th><th>תאריך</th><th>שם</th><th>קבלה</th><th>סכום</th><th>סטטוס</th></tr></thead>
            <tbody>
              ${state.orders.map((o) => `
                <tr>
                  <td>${escapeHtml(o.id)}</td>
                  <td>${formatDate(o.paidAt || o.createdAt)}</td>
                  <td>${escapeHtml(o.customer?.name || "")}<br><span class="muted">${escapeHtml(o.customer?.phone || "")}</span></td>
                  <td>${o.fulfill === "shipping" ? "משלוח" : "איסוף"}</td>
                  <td>${ils(o.total)}</td>
                  <td><span class="status">${escapeHtml(o.status || "")}</span></td>
                </tr>`).join("")}
            </tbody>
          </table></div>`}
      </div>
      <div class="panel">
        <h2 style="font-size:1.2rem;margin-bottom:10px">מוצרים (${list.length})</h2>
        <div class="table-wrap"><table>
          <thead><tr><th></th><th>שם</th><th>מדור</th><th>קטגוריה</th><th>מחיר</th><th>מבצע</th><th></th></tr></thead>
          <tbody>
            ${list.map((p) => `
              <tr>
                <td><img src="${productImage(p)}" alt="" style="width:44px;height:58px;object-fit:cover;border-radius:6px" /></td>
                <td><a href="#/p/${p.id}">${escapeHtml(p.name)}</a></td>
                <td>${escapeHtml(sectionById(p.section)?.name || p.section)}</td>
                <td>${escapeHtml(catName(p.section, p.category))}</td>
                <td>${priceBlock(p)}</td>
                <td>${isOnSale(p) ? `<span class="status sale">מבצע</span>` : "—"}</td>
                <td class="admin-actions">
                  <a href="#/admin/edit/${p.id}">עריכה</a>
                  <button type="button" class="danger" data-del="${p.id}">הסרה</button>
                </td>
              </tr>`).join("")}
          </tbody>
        </table></div>
      </div>
    </main>
    ${footer()}
  `;
}

function bindAdmin() {
  document.querySelectorAll("[data-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.del;
      const p = productById(id);
      if (!p || !confirm(`להסיר את «${p.name}» מהחנות בדפדפן זה?`)) return;
      if (state.extra.some((x) => x.id === id)) state.extra = state.extra.filter((x) => x.id !== id);
      else if (!state.removed.includes(id)) state.removed.push(id);
      delete state.overrides[id];
      state.cart = state.cart.filter((l) => l.id !== id);
      saveState();
      toast("המוצר הוסר.");
      render();
    });
  });
}

function sizePresetFor(sectionId, categoryId) {
  if (sectionId === "shoes") return SIZES.shoes;
  const bottoms = ["pants", "shorts", "hoodie-training", "training-pants"];
  if (sectionId === "tall") return bottoms.includes(categoryId) ? SIZES.tallBottoms : SIZES.tallTops;
  if (sectionId === "big") return bottoms.includes(categoryId) ? SIZES.bigBottoms : SIZES.bigTops;
  return SIZES.bigTops;
}

function renderAdminForm(id) {
  const existing = id ? productById(id) : null;
  if (id && !existing) {
    return `${header()}${drawerHtml()}<main class="wrap empty"><h1>המוצר לא נמצא</h1><a class="btn" href="#/admin">חזרה לניהול</a></main>${footer()}`;
  }
  const p = existing || {
    name: "", section: "big", category: "tees", price: "", sale: null,
    sizes: SIZES.bigTops, colors: colors("white", "black", "navy"),
    images: [], desc: "מוצר לדוגמה לפיילוט בלבד.",
  };
  const imgs = (p.images && p.images.length ? p.images : (p.image ? [p.image] : []));
  const sale = p.sale || { type: "price", value: "", endDate: "" };
  const saleOn = !!(existing && isOnSale(p)) || !!(p.sale && p.sale.value);
  return `
    ${header()}${drawerHtml()}
    <main class="wrap" style="padding-bottom:48px">
      <a class="back" href="#/admin">חזרה לניהול</a>
      <h1 class="page-title">${existing ? "עריכת מוצר" : "הוספת מוצר"}</h1>
      <form class="panel form" id="product-form">
        <label class="fld">שם המוצר <input name="name" required value="${escapeHtml(p.name)}" /></label>
        <div class="form-row two">
          <label class="fld">מדור
            <select name="section" id="f-section">
              ${SECTIONS.filter((s) => !s.virtual).map((s) => `<option value="${s.id}" ${p.section === s.id ? "selected" : ""}>${s.name}</option>`).join("")}
            </select>
          </label>
          <label class="fld">קטגוריה
            <select name="category" id="f-category"></select>
          </label>
        </div>
        <label class="fld">מחיר רגיל (₪) <input name="price" type="number" min="0" step="1" required value="${escapeHtml(p.price)}" /></label>
        <div class="panel" style="background:var(--teal-soft)">
          <label style="display:flex;gap:8px;align-items:center;font-weight:800">
            <input type="checkbox" name="saleOn" id="sale-on" ${saleOn ? "checked" : ""} /> במבצע
          </label>
          <div id="sale-fields" ${saleOn ? "" : "hidden"} style="display:grid;gap:10px;margin-top:10px">
            <div class="form-row two">
              <label class="fld">סוג המבצע
                <select name="saleType" id="sale-type">
                  <option value="price" ${sale.type !== "percent" ? "selected" : ""}>מחיר מבצע (₪)</option>
                  <option value="percent" ${sale.type === "percent" ? "selected" : ""}>אחוז הנחה</option>
                </select>
              </label>
              <label class="fld" id="sale-val-label">${sale.type === "percent" ? "אחוז הנחה" : "מחיר מבצע (₪)"}
                <input name="saleValue" type="number" min="0" step="1" value="${escapeHtml(sale.value ?? "")}" />
              </label>
            </div>
            <label class="fld">תוקף המבצע (לא חובה) <input name="saleEnd" type="date" value="${escapeHtml(sale.endDate || "")}" /></label>
          </div>
        </div>
        <div>
          <div class="field-label" style="margin-top:0">מידות</div>
          <div class="size-checks" id="size-checks"></div>
          <label class="fld" style="margin-top:8px">מידה נוספת (לא חובה) <input name="extraSize" placeholder="למשל 7XL או 62" /></label>
        </div>
        <div>
          <div class="field-label">צבעים</div>
          <div class="color-rows" id="color-rows"></div>
          <button type="button" class="btn btn-ghost" id="add-color" style="margin-top:8px;min-height:40px">הוספת צבע</button>
        </div>
        <label class="fld">תיאור <textarea name="desc" rows="3">${escapeHtml(p.desc || "")}</textarea></label>
        <label class="fld">תמונות
          <input name="photos" id="photos" type="file" accept="image/*" multiple />
        </label>
        <div class="photo-previews" id="photo-previews">
          ${imgs.map((src) => `<img src="${src}" alt="">`).join("")}
        </div>
        <input type="hidden" name="existingImages" value="${escapeHtml(JSON.stringify(imgs))}" />
        <p class="err" id="form-err"></p>
        <button type="submit" class="btn btn-block">${existing ? "שמירת שינויים" : "הוספת המוצר"}</button>
      </form>
    </main>
    ${footer()}
  `;
}

function bindAdminForm(id) {
  const existing = id ? productById(id) : null;
  const sectionSel = document.getElementById("f-section");
  const catSel = document.getElementById("f-category");
  const sizeBox = document.getElementById("size-checks");
  const selectedSizes = new Set(existing?.sizes || sizePresetFor(sectionSel.value, existing?.category));
  const colorState = (existing?.colors || colors("white", "black", "navy")).map((c) => ({ ...c }));
  let newPhotos = [];

  function fillCats(keep) {
    const sec = sectionById(sectionSel.value);
    const cur = keep || catSel.value || existing?.category;
    catSel.innerHTML = (sec?.cats || []).map((c) => `<option value="${c.id}" ${c.id === cur ? "selected" : ""}>${c.name}</option>`).join("");
  }
  function renderSizes() {
    const preset = sizePresetFor(sectionSel.value, catSel.value);
    const all = [...new Set([...preset, ...selectedSizes])];
    sizeBox.innerHTML = all.map((s) => `<label><input type="checkbox" value="${escapeHtml(s)}" ${selectedSizes.has(s) ? "checked" : ""} /> ${escapeHtml(s)}</label>`).join("");
    sizeBox.querySelectorAll("input").forEach((inp) => {
      inp.addEventListener("change", () => {
        if (inp.checked) selectedSizes.add(inp.value);
        else selectedSizes.delete(inp.value);
      });
    });
  }
  function renderColors() {
    document.getElementById("color-rows").innerHTML = colorState.map((c, i) => `
      <div class="color-row">
        <input data-ci="${i}" data-k="name" value="${escapeHtml(c.name)}" placeholder="שם הצבע" />
        <input data-ci="${i}" data-k="hex" type="color" value="${/^#/.test(c.hex) ? c.hex : "#888888"}" />
        <button type="button" data-rmc="${i}" aria-label="הסרת צבע">✕</button>
      </div>`).join("");
    document.querySelectorAll("[data-ci]").forEach((inp) => {
      inp.addEventListener("input", () => { colorState[Number(inp.dataset.ci)][inp.dataset.k] = inp.value; });
    });
    document.querySelectorAll("[data-rmc]").forEach((btn) => {
      btn.addEventListener("click", () => { colorState.splice(Number(btn.dataset.rmc), 1); renderColors(); });
    });
  }

  fillCats(existing?.category);
  renderSizes();
  renderColors();

  sectionSel.addEventListener("change", () => {
    fillCats();
    sizePresetFor(sectionSel.value, catSel.value).forEach((s) => selectedSizes.add(s));
    renderSizes();
  });
  catSel.addEventListener("change", () => renderSizes());
  document.getElementById("add-color").addEventListener("click", () => {
    colorState.push({ id: "c" + Date.now(), name: "צבע חדש", hex: "#4a8a9e" });
    renderColors();
  });

  const saleOn = document.getElementById("sale-on");
  const saleFields = document.getElementById("sale-fields");
  const saleType = document.getElementById("sale-type");
  const saleLabel = document.getElementById("sale-val-label");
  saleOn.addEventListener("change", () => { saleFields.hidden = !saleOn.checked; });
  saleType.addEventListener("change", () => {
    const text = saleType.value === "percent" ? "אחוז הנחה" : "מחיר מבצע (₪)";
    saleLabel.childNodes[0].textContent = text;
  });

  document.getElementById("photos").addEventListener("change", async (e) => {
    const files = [...e.target.files];
    newPhotos = [];
    for (const f of files) newPhotos.push(await fileToDataUrl(f));
    const prev = document.getElementById("photo-previews");
    const existingImgs = JSON.parse(document.querySelector("[name=existingImages]").value || "[]");
    prev.innerHTML = [...existingImgs, ...newPhotos].map((src) => `<img src="${src}" alt="">`).join("");
  });

  document.getElementById("product-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = String(fd.get("name") || "").trim();
    const price = Number(fd.get("price"));
    const err = document.getElementById("form-err");
    const extraSize = String(fd.get("extraSize") || "").trim();
    if (extraSize) selectedSizes.add(extraSize);
    const sizes = [...selectedSizes];
    const cols = colorState.filter((c) => c.name.trim()).map((c, i) => ({
      id: c.id || slug(c.name) + i,
      name: c.name.trim(),
      hex: c.hex || "#888888",
    }));
    if (!name || !(price >= 0) || !sizes.length || !cols.length) {
      err.textContent = "מלאו שם, מחיר, לפחות מידה אחת ולפחות צבע אחד.";
      return;
    }
    let sale = null;
    if (fd.get("saleOn")) {
      const type = fd.get("saleType") || "price";
      const value = Number(fd.get("saleValue"));
      const endDate = String(fd.get("saleEnd") || "");
      if (!(value > 0)) { err.textContent = "למבצע יש למלא מחיר מבצע או אחוז הנחה."; return; }
      if (type === "price" && value >= price) { err.textContent = "מחיר המבצע חייב להיות נמוך מהמחיר הרגיל."; return; }
      if (type === "percent" && value >= 100) { err.textContent = "אחוז ההנחה חייב להיות קטן מ-100."; return; }
      sale = { type, value, endDate };
    }
    const existingImgs = JSON.parse(fd.get("existingImages") || "[]");
    const images = [...existingImgs, ...newPhotos];
    if (!images.length) { err.textContent = "יש להוסיף לפחות תמונה אחת."; return; }
    const payload = {
      name,
      section: fd.get("section"),
      category: fd.get("category"),
      price,
      sale,
      sizes,
      colors: cols,
      images,
      image: images[0],
      desc: String(fd.get("desc") || "").trim(),
    };
    if (existing) {
      if (state.extra.some((x) => x.id === existing.id)) {
        state.extra = state.extra.map((x) => x.id === existing.id ? { ...x, ...payload } : x);
      } else {
        state.overrides[existing.id] = { ...(state.overrides[existing.id] || {}), ...payload };
      }
      toast("המוצר עודכן.");
    } else {
      const newId = "c" + Date.now();
      state.extra.push({ id: newId, ...payload });
      toast("המוצר נוסף.");
    }
    saveState();
    go("#/admin");
  });
}

function slug(s) {
  return String(s).trim().toLowerCase().replace(/\s+/g, "-").replace(/[^\w\-א-ת]+/gi, "") || "c";
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const max = 900;
      let w = img.width, h = img.height;
      if (Math.max(w, h) > max) {
        const r = max / Math.max(w, h);
        w = Math.round(w * r); h = Math.round(h * r);
      }
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.72));
    };
    img.onerror = reject;
    img.src = url;
  });
}

function formatDate(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString("he-IL", { timeZone: "Asia/Jerusalem", dateStyle: "short", timeStyle: "short" });
  } catch { return iso; }
}

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toast(html) {
  const el = document.getElementById("toast");
  el.innerHTML = html;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.hidden = true; }, 2800);
}

function render() {
  const route = parseRoute();
  const app = document.getElementById("app");
  window.scrollTo(0, 0);
  if (route.name === "home") app.innerHTML = renderHome();
  else if (route.name === "section") app.innerHTML = renderSection(route.section, route.cat);
  else if (route.name === "product") {
    const p = productById(route.id);
    app.innerHTML = renderProduct(route.id);
    if (p) bindProduct(p);
  } else if (route.name === "contact") {
    app.innerHTML = renderContact();
    document.getElementById("contact-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      toast("ההודעה נקלטה בדמו. בגרסה האמיתית היא תישלח לחנות.");
      e.target.reset();
    });
  }
  else if (route.name === "cart") { app.innerHTML = renderCart(); bindCart(); }
  else if (route.name === "checkout") {
    app.innerHTML = renderCheckout();
    if (state.cart.length) bindCheckout();
  } else if (route.name === "pay") { app.innerHTML = renderPay(); bindPay(); }
  else if (route.name === "success") app.innerHTML = renderSuccess(route.id);
  else if (route.name === "admin") { app.innerHTML = renderAdmin(); bindAdmin(); }
  else if (route.name === "admin-form") { app.innerHTML = renderAdminForm(route.id); bindAdminForm(route.id); }
  bindHeader();
}

window.addEventListener("hashchange", render);
document.addEventListener("DOMContentLoaded", render);
if (document.readyState !== "loading") render();
