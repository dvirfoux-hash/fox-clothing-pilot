const SHIPPING_FEE = 29;
const STORAGE_KEY = "foxClothingPilot.v1";
const PENDING_KEY = "foxClothingPilot.pending";

const CATEGORIES = [
  { id: "all", name: "הכל" },
  { id: "women", name: "נשים" },
  { id: "men", name: "גברים" },
  { id: "tops", name: "עליוניות" },
  { id: "bottoms", name: "מכנסיים וחצאיות" },
  { id: "dresses", name: "שמלות" },
];

const PRODUCTS = [
  {
    id: "tee-white",
    name: "חולצת טי כותנה",
    price: 89,
    categories: ["men", "tops"],
    colors: [
      { id: "white", name: "לבן", hex: "#f4f1ec" },
      { id: "black", name: "שחור", hex: "#1a1714" },
      { id: "sand", name: "חול", hex: "#d9cbb3" },
    ],
    sizes: ["S", "M", "L", "XL"],
    image: "images/p01-tshirt.jpg",
    desc: "חולצת טי רכה מכותנה, גזרה קלאסית ונוחה ליום־יום. מוצר לדוגמה לפיילוט בלבד.",
  },
  {
    id: "jeans-slim",
    name: "ג'ינס slim",
    price: 199,
    categories: ["men", "bottoms"],
    colors: [
      { id: "mid", name: "כחול בינוני", hex: "#5b7aa8" },
      { id: "dark", name: "כחול כהה", hex: "#24324a" },
    ],
    sizes: ["30", "32", "34", "36"],
    image: "images/p02-jeans.jpg",
    desc: "ג'ינס בגזרת slim, גמיש ונוח. מוצר לדוגמה לפיילוט בלבד.",
  },
  {
    id: "dress-white",
    name: "שמלה לבנה אוף־שולדר",
    price: 249,
    categories: ["women", "dresses"],
    colors: [
      { id: "white", name: "לבן", hex: "#f7f4ef" },
      { id: "cream", name: "קרם", hex: "#e8d9c0" },
    ],
    sizes: ["XS", "S", "M", "L"],
    image: "images/p03-dress.jpg",
    desc: "שמלה קלילה עם כתפיים חשופות, מתאימה לימים חמים. מוצר לדוגמה לפיילוט בלבד.",
  },
  {
    id: "hoodie-grey",
    name: "קפוצ'ון",
    price: 159,
    categories: ["men", "women", "tops"],
    colors: [
      { id: "grey", name: "אפור", hex: "#9aa0a6" },
      { id: "black", name: "שחור", hex: "#1a1714" },
      { id: "navy", name: "נייבי", hex: "#1f3347" },
    ],
    sizes: ["S", "M", "L", "XL"],
    image: "images/p04-sweatshirt.jpg",
    desc: "קפוצ'ון רך לגזרה נוחה, לגברים ולנשים. מוצר לדוגמה לפיילוט בלבד.",
  },
  {
    id: "shirt-oxford",
    name: "חולצה מכופתרת אוקספורד",
    price: 179,
    categories: ["men", "tops"],
    colors: [
      { id: "white", name: "לבן", hex: "#f4f1ec" },
      { id: "sky", name: "תכלת", hex: "#c5d4e3" },
    ],
    sizes: ["S", "M", "L", "XL"],
    image: "images/p05-shirt.jpg",
    desc: "חולצה מכופתרת מכותנה, גזרה קלאסית לעבודה ולשבת. מוצר לדוגמה לפיילוט בלבד.",
  },
  {
    id: "chinos",
    name: "מכנסי צ'ינו",
    price: 169,
    categories: ["men", "bottoms"],
    colors: [
      { id: "sand", name: "חאקי", hex: "#c4b394" },
      { id: "navy", name: "נייבי", hex: "#1f3347" },
      { id: "olive", name: "זית", hex: "#6b6a4a" },
    ],
    sizes: ["30", "32", "34", "36"],
    image: "images/p06-chinos.jpg",
    desc: "מכנסי צ'ינו בגימור נקי, קלים לשילוב. מוצר לדוגמה לפיילוט בלבד.",
  },
  {
    id: "bomber",
    name: "ג'קט בומבר קל",
    price: 229,
    categories: ["men", "women", "tops"],
    colors: [
      { id: "clay", name: "חרס", hex: "#c47a5a" },
      { id: "black", name: "שחור", hex: "#1a1714" },
    ],
    sizes: ["S", "M", "L", "XL"],
    image: "images/p07-jacket.jpg",
    desc: "ג'קט בומבר קל למשלבי ביניים. מוצר לדוגמה לפיילוט בלבד.",
  },
  {
    id: "polo-navy",
    name: "חולצת פולו",
    price: 139,
    categories: ["men", "tops"],
    colors: [
      { id: "navy", name: "נייבי", hex: "#1b3654" },
      { id: "white", name: "לבן", hex: "#f4f1ec" },
      { id: "green", name: "ירוק", hex: "#2f5d46" },
    ],
    sizes: ["S", "M", "L", "XL"],
    image: "images/p08-polo.jpg",
    desc: "פולו קלאסי מפיקה, בלי סמל. מוצר לדוגמה לפיילוט בלבד.",
  },
  {
    id: "skirt-black",
    name: "חצאית מתרחבת",
    price: 159,
    categories: ["women", "bottoms"],
    colors: [
      { id: "black", name: "שחור", hex: "#1a1714" },
      { id: "camel", name: "גמל", hex: "#c4a06a" },
    ],
    sizes: ["XS", "S", "M", "L"],
    image: "images/p09-skirt.jpg",
    desc: "חצאית קצרה בגזרה מתרחבת. מוצר לדוגמה לפיילוט בלבד.",
  },
  {
    id: "poncho",
    name: "פונצ'ו סרוג",
    price: 189,
    categories: ["women", "tops"],
    colors: [
      { id: "cream", name: "קרם", hex: "#e8dcc8" },
      { id: "sand", name: "חול", hex: "#cbb896" },
    ],
    sizes: ["אחד מידה"],
    image: "images/p10-cardigan.jpg",
    desc: "פונצ'ו סרוג עם פרנזים, שכבה קלה לימים קרירים. מוצר לדוגמה לפיילוט בלבד.",
  },
  {
    id: "blouse-emb",
    name: "חולצה רקומה",
    price: 129,
    categories: ["women", "tops"],
    colors: [
      { id: "white", name: "לבן", hex: "#f7f4ef" },
    ],
    sizes: ["XS", "S", "M", "L"],
    image: "images/p11-blouse.jpg",
    desc: "חולצה קצרה עם רקמה עדינה, לקשירה במותן. מוצר לדוגמה לפיילוט בלבד.",
  },
  {
    id: "joggers-rose",
    name: "מכנסי ג'וגר",
    price: 149,
    categories: ["women", "bottoms"],
    colors: [
      { id: "rose", name: "ורוד עתיק", hex: "#d4a89a" },
      { id: "black", name: "שחור", hex: "#1a1714" },
      { id: "sand", name: "חול", hex: "#d9cbb3" },
    ],
    sizes: ["XS", "S", "M", "L"],
    image: "images/p12-pants.jpg",
    desc: "מכנסי ג'וגר נוחים עם כיסים וגומי בקרסול. מוצר לדוגמה לפיילוט בלבד.",
  },
];

function ils(n) {
  return `${Number(n).toLocaleString("he-IL")} ₪`;
}

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return { cart: raw.cart || [], orders: raw.orders || [] };
  } catch {
    return { cart: [], orders: [] };
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState();

function cartCount() {
  return state.cart.reduce((s, l) => s + l.qty, 0);
}

function cartSubtotal() {
  return state.cart.reduce((s, l) => {
    const p = PRODUCTS.find((x) => x.id === l.id);
    return s + (p ? p.price * l.qty : 0);
  }, 0);
}

function productById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function catLabel(ids) {
  const map = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.name]));
  return ids.filter((id) => id !== "all").map((id) => map[id]).filter(Boolean).slice(0, 2).join(" · ");
}

function parseRoute() {
  const raw = (location.hash || "#/").replace(/^#/, "") || "/";
  const parts = raw.split("/").filter(Boolean);
  if (parts.length === 0) return { name: "home", cat: "all" };
  if (parts[0] === "c") return { name: "home", cat: parts[1] || "all" };
  if (parts[0] === "p") return { name: "product", id: parts[1] };
  if (parts[0] === "cart") return { name: "cart" };
  if (parts[0] === "checkout") return { name: "checkout" };
  if (parts[0] === "pay") return { name: "pay" };
  if (parts[0] === "success") return { name: "success", id: parts[1] };
  if (parts[0] === "admin") return { name: "admin" };
  return { name: "home", cat: "all" };
}

function go(hash) {
  location.hash = hash;
}

function cartIcon() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M6 7h15l-1.5 9h-12z"/><path d="M6 7 5 3H2"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>
  </svg>`;
}

function header() {
  const n = cartCount();
  return `
    <header class="header">
      <div class="wrap header-inner">
        <a class="brand" href="#/" aria-label="החנות — חזרה לדף הבית">
          <span class="brand-name">החנות</span>
          <span class="pill-demo">פיילוט</span>
        </a>
        <div class="header-actions">
          <a class="icon-btn" href="#/cart" aria-label="העגלה${n ? `, ${n} פריטים` : ""}">
            ${cartIcon()}
            ${n ? `<span class="cart-count">${n}</span>` : ""}
          </a>
        </div>
      </div>
    </header>
    <div class="demo-banner">זהו <strong>פיילוט לדוגמה</strong> · המוצרים, התמונות והמחירים אינם אמיתיים · אין סליקה ואין גביית כרטיס</div>
  `;
}

function footer() {
  return `
    <footer class="footer">
      <div class="wrap">
        <span class="brand-name">החנות</span>
        <p>פיילוט של חנות בגדים אונליין. המוצרים והתמונות הם דוגמה בלבד ואינם שייכים למותג אמיתי. המחירים כוללים מע״מ להמחשה בלבד.</p>
        <p style="margin-top:8px">בגרסה האמיתית התשלום יעבור בעמוד המאובטח של טרנזילה. <a href="#/admin">ניהול דמו</a></p>
      </div>
    </footer>
  `;
}

function renderHome(cat) {
  const current = CATEGORIES.some((c) => c.id === cat) ? cat : "all";
  const showHero = current === "all" && (!location.hash || location.hash === "#" || location.hash === "#/");
  const list = PRODUCTS.filter((p) => current === "all" || p.categories.includes(current));
  const catName = CATEGORIES.find((c) => c.id === current)?.name || "הכל";
  return `
    ${header()}
    <main>
      ${showHero ? `
        <section class="hero wrap">
          <div class="hero-kicker">פיילוט לדוגמה</div>
          <h1>החנות</h1>
          <p>כך יכולה להיראות חנות בגדים אונליין: קטלוג, בחירת מידה וצבע, עגלה, משלוח או איסוף עצמי, ותשלום מאובטח דרך טרנזילה. כל המוצרים כאן הם דוגמה בלבד.</p>
          <div class="hero-actions">
            <a class="btn" href="#/c/all">לקטלוג</a>
            <a class="btn btn-ghost" href="#/cart">לעגלה</a>
          </div>
        </section>
      ` : `<div class="wrap"><a class="back" href="#/">← לכל המוצרים</a></div>`}
      <div class="wrap" id="catalog">
        <nav class="cats" aria-label="קטגוריות">
          ${CATEGORIES.map((c) => `
            <a class="cat${c.id === current ? " is-on" : ""}" href="#/c/${c.id}">${c.name}</a>
          `).join("")}
        </nav>
        <div class="section-head">
          <h2>${current === "all" ? "הקטלוג" : catName}</h2>
          <span class="muted">${list.length} מוצרי דוגמה</span>
        </div>
        <div class="grid">
          ${list.map(productCard).join("")}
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
        <img src="${p.image}" alt="${escapeHtml(p.name)}" />
        <span class="ribbon">מוצר לדוגמה</span>
      </div>
      <div class="card-body">
        <div class="card-cat">${catLabel(p.categories)}</div>
        <div class="card-name">${escapeHtml(p.name)}</div>
        <div class="card-price">${ils(p.price)}</div>
      </div>
    </a>
  `;
}

function renderProduct(id) {
  const p = productById(id);
  if (!p) {
    return `${header()}<main class="wrap empty"><h1>המוצר לא נמצא</h1><a class="btn" href="#/">חזרה לחנות</a></main>${footer()}`;
  }
  const color = p.colors[0];
  const size = p.sizes[0];
  return `
    ${header()}
    <main class="wrap">
      <a class="back" href="#/c/all">← חזרה לקטלוג</a>
      <article class="product">
        <div class="product-img">
          <img src="${p.image}" alt="${escapeHtml(p.name)}" />
          <span class="ribbon">מוצר לדוגמה</span>
        </div>
        <div class="product-info">
          <div class="card-cat">${catLabel(p.categories)}</div>
          <h1>${escapeHtml(p.name)}</h1>
          <div class="price">${ils(p.price)} <span class="vat">כולל מע״מ (להמחשה)</span></div>
          <p class="desc">${escapeHtml(p.desc)}</p>
          <div class="field-label">צבע</div>
          <div class="swatches" id="colors">
            ${p.colors.map((c, i) => `
              <button type="button" class="swatch${i === 0 ? " is-on" : ""}" data-color="${c.id}" style="background:${c.hex}" title="${escapeHtml(c.name)}" aria-label="${escapeHtml(c.name)}"></button>
            `).join("")}
          </div>
          <div class="field-label">מידה</div>
          <div class="sizes" id="sizes">
            ${p.sizes.map((s, i) => `
              <button type="button" class="size${i === 0 ? " is-on" : ""}" data-size="${escapeHtml(s)}">${escapeHtml(s)}</button>
            `).join("")}
          </div>
          <div class="field-label">כמות</div>
          <div class="qty-row">
            <div class="qty">
              <button type="button" id="qty-minus" aria-label="הפחתה">−</button>
              <span id="qty-val">1</span>
              <button type="button" id="qty-plus" aria-label="הוספה">+</button>
            </div>
          </div>
          <p class="err" id="buy-err"></p>
          <div class="desktop-buy">
            <button type="button" class="btn btn-block" id="add-cart">הוספה לסל</button>
          </div>
        </div>
      </article>
    </main>
    <div class="sticky-buy">
      <button type="button" class="btn btn-block" id="add-cart-m">הוספה לסל · ${ils(p.price)}</button>
    </div>
    ${footer()}
  `;
}

function bindProduct(p) {
  let color = p.colors[0].id;
  let size = p.sizes[0];
  let qty = 1;
  const colors = document.getElementById("colors");
  const sizes = document.getElementById("sizes");
  colors.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-color]");
    if (!btn) return;
    color = btn.dataset.color;
    colors.querySelectorAll(".swatch").forEach((el) => el.classList.toggle("is-on", el === btn));
  });
  sizes.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-size]");
    if (!btn) return;
    size = btn.dataset.size;
    sizes.querySelectorAll(".size").forEach((el) => el.classList.toggle("is-on", el === btn));
  });
  const qtyVal = document.getElementById("qty-val");
  document.getElementById("qty-minus").onclick = () => {
    qty = Math.max(1, qty - 1);
    qtyVal.textContent = qty;
  };
  document.getElementById("qty-plus").onclick = () => {
    qty = Math.min(9, qty + 1);
    qtyVal.textContent = qty;
  };
  const add = () => {
    if (!color || !size) {
      document.getElementById("buy-err").textContent = "בחרו מידה וצבע.";
      return;
    }
    const key = `${p.id}|${color}|${size}`;
    const existing = state.cart.find((l) => `${l.id}|${l.color}|${l.size}` === key);
    if (existing) existing.qty = Math.min(9, existing.qty + qty);
    else state.cart.push({ id: p.id, color, size, qty });
    saveState(state);
    toast(`נוסף לסל. <a href="#/cart">לעגלה</a>`);
    render();
  };
  document.getElementById("add-cart")?.addEventListener("click", add);
  document.getElementById("add-cart-m")?.addEventListener("click", add);
}

function lineColorName(p, colorId) {
  return p.colors.find((c) => c.id === colorId)?.name || colorId;
}

function renderCart() {
  if (!state.cart.length) {
    return `${header()}<main class="wrap empty"><h1 class="page-title">העגלה ריקה</h1><p>עדיין לא נוספו מוצרים.</p><p style="margin-top:18px"><a class="btn" href="#/">לקטלוג</a></p></main>${footer()}`;
  }
  const sub = cartSubtotal();
  return `
    ${header()}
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
        <img src="${p.image}" alt="" />
        <div>
          <div class="line-name">${escapeHtml(p.name)}</div>
          <div class="line-meta">${escapeHtml(lineColorName(p, l.color))} · מידה ${escapeHtml(l.size)} · מוצר לדוגמה</div>
          <div class="qty" style="margin-top:8px">
            <button type="button" data-act="dec" data-i="${i}" aria-label="הפחתה">−</button>
            <span>${l.qty}</span>
            <button type="button" data-act="inc" data-i="${i}" aria-label="הוספה">+</button>
          </div>
          <button type="button" class="remove" data-act="rm" data-i="${i}">הסרה</button>
        </div>
        <div class="line-price">${ils(p.price * l.qty)}</div>
      </div>
    `;
  }).join("");
}

function bindCart() {
  document.querySelectorAll("[data-act]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.i);
      const act = btn.dataset.act;
      if (!state.cart[i]) return;
      if (act === "inc") state.cart[i].qty = Math.min(9, state.cart[i].qty + 1);
      if (act === "dec") state.cart[i].qty = Math.max(1, state.cart[i].qty - 1);
      if (act === "rm") state.cart.splice(i, 1);
      saveState(state);
      render();
    });
  });
}

function renderCheckout() {
  if (!state.cart.length) {
    go("#/cart");
    return renderCart();
  }
  const sub = cartSubtotal();
  return `
    ${header()}
    <main class="wrap">
      <a class="back" href="#/cart">← חזרה לעגלה</a>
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
              <span>חינם · נקודת איסוף לדוגמה בחריש</span>
            </button>
          </div>
          <form class="form" id="checkout-form">
            <div class="form-row two">
              <label class="fld">שם מלא
                <input name="name" required autocomplete="name" />
              </label>
              <label class="fld">טלפון
                <input name="phone" required inputmode="tel" autocomplete="tel" placeholder="050-0000000" />
              </label>
            </div>
            <div id="ship-fields">
              <div class="form-row">
                <label class="fld">עיר
                  <input name="city" autocomplete="address-level2" />
                </label>
              </div>
              <div class="form-row three">
                <label class="fld">רחוב
                  <input name="street" autocomplete="address-line1" />
                </label>
                <label class="fld">מספר בית
                  <input name="house" />
                </label>
                <label class="fld">דירה
                  <input name="apt" />
                </label>
              </div>
              <label class="fld">מיקוד
                <input name="zip" inputmode="numeric" autocomplete="postal-code" />
              </label>
            </div>
            <div id="pickup-fields" hidden>
              <div class="pay-note" style="margin:0">
                בפיילוט זה נקודת האיסוף היא דוגמה בלבד: <strong>חריש</strong>. בגרסה האמיתית תופיע כאן כתובת החנות שלכם.
              </div>
            </div>
            <label class="fld">הערות להזמנה
              <textarea name="notes" rows="3"></textarea>
            </label>
            <p class="err" id="co-err"></p>
            <button type="submit" class="btn btn-block">המשך לתשלום מאובטח (דמו)</button>
          </form>
        </div>
        <aside class="panel" id="co-sum">
          ${checkoutSummary("shipping")}
        </aside>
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
      return `<div class="summary-row"><span>${escapeHtml(p.name)} × ${l.qty}</span><span>${ils(p.price * l.qty)}</span></div>`;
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
    Object.entries(pending.customer).forEach(([k, v]) => {
      if (form.elements[k] != null) form.elements[k].value = v;
    });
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
  document.querySelectorAll(".choice").forEach((btn) => {
    btn.addEventListener("click", () => applyFulfill(btn.dataset.fulfill));
  });
  applyFulfill(fulfill);
  ["city", "street", "house"].forEach((n) => {
    const el = document.querySelector(`[name="${n}"]`);
    if (el) el.required = true;
  });
  document.getElementById("checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = Object.fromEntries(fd.entries());
    const err = document.getElementById("co-err");
    if (!data.name?.trim() || !data.phone?.trim()) {
      err.textContent = "מלאו שם וטלפון.";
      return;
    }
    if (fulfill === "shipping" && (!data.city?.trim() || !data.street?.trim() || !data.house?.trim())) {
      err.textContent = "למשלוח נדרשים עיר, רחוב ומספר בית.";
      return;
    }
    const sub = cartSubtotal();
    const shipping = fulfill === "shipping" ? SHIPPING_FEE : 0;
    const pending = {
      id: "P" + Date.now().toString().slice(-8),
      createdAt: new Date().toISOString(),
      fulfill,
      customer: data,
      items: state.cart.map((l) => {
        const p = productById(l.id);
        return { ...l, name: p?.name || l.id, price: p?.price || 0, image: p?.image };
      }),
      subtotal: sub,
      shipping,
      total: sub + shipping,
    };
    sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending));
    go("#/pay");
  });
}

function getPending() {
  try {
    return JSON.parse(sessionStorage.getItem(PENDING_KEY) || "null");
  } catch {
    return null;
  }
}

function renderPay() {
  const order = getPending();
  if (!order) {
    return `${header()}<main class="wrap empty"><h1>אין הזמנה ממתינה</h1><a class="btn" href="#/cart">לעגלה</a></main>${footer()}`;
  }
  const fulfillLabel = order.fulfill === "shipping" ? "משלוח עד הבית" : "איסוף עצמי (דוגמה: חריש)";
  return `
    ${header()}
    <div class="pay-page">
      <div class="pay-card">
        <div class="pay-head">
          <div>
            <div class="pay-brand">TRANZILA</div>
            <div class="lock">עמוד תשלום מאובטח</div>
          </div>
          <div class="lock">שלב דמו</div>
        </div>
        <div class="pay-demo-flag">סביבת הדגמה בלבד — אין סליקה אמיתית</div>
        <div class="pay-body">
          <div class="pay-row"><span>בית עסק</span><strong>החנות (פיילוט)</strong></div>
          <div class="pay-row"><span>מספר הזמנה</span><strong>${escapeHtml(order.id)}</strong></div>
          <div class="pay-row"><span>אופן קבלה</span><strong>${fulfillLabel}</strong></div>
          <div class="pay-amount">${ils(order.total)}</div>
          <div class="pay-note">
            בפיילוט זה <strong>לא מוזנים פרטי כרטיס אשראי</strong> ולא מתבצעת סליקה.
            בגרסה האמיתית תועברו מכאן לעמוד התשלום המאובטח של טרנזילה, והכסף ייכנס לחשבון העסק.
          </div>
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
    const saved = {
      ...order,
      status: "שולם (דמו)",
      paidAt: new Date().toISOString(),
    };
    state.orders.unshift(saved);
    state.cart = [];
    saveState(state);
    sessionStorage.removeItem(PENDING_KEY);
    go("#/success/" + saved.id);
  });
}

function renderSuccess(id) {
  const order = state.orders.find((o) => o.id === id) || state.orders[0];
  if (!order) {
    return `${header()}<main class="wrap empty"><h1>ההזמנה לא נמצאה</h1><a class="btn" href="#/">לחנות</a></main>${footer()}`;
  }
  const fulfillLabel = order.fulfill === "shipping" ? "משלוח עד הבית" : "איסוף עצמי (נקודת דוגמה בחריש)";
  return `
    ${header()}
    <main class="wrap success">
      <div class="success-mark">✓</div>
      <h1>ההזמנה נקלטה (דמו)</h1>
      <p class="muted">מספר הזמנה ${escapeHtml(order.id)} · ${ils(order.total)}</p>
      <p style="margin:12px auto; max-width:32em">זה היה תשלום מדומה בלבד. לא חויב כרטיס ולא נשלח אישור אמיתי. בגרסה האמיתית כאן יופיע אישור מטרנזילה, וההזמנה תישמר אצלכם בניהול.</p>
      <p class="muted">${fulfillLabel}</p>
      <p style="margin-top:22px; display:flex; gap:8px; justify-content:center; flex-wrap:wrap">
        <a class="btn" href="#/">חזרה לחנות</a>
        <a class="btn btn-ghost" href="#/admin">צפייה בהזמנה בניהול</a>
      </p>
    </main>
    ${footer()}
  `;
}

function renderAdmin() {
  const orders = state.orders;
  return `
    ${header()}
    <main class="wrap" style="padding-bottom:48px">
      <h1 class="page-title">ניהול דמו</h1>
      <p class="muted" style="margin-bottom:18px">ההזמנות והעגלה נשמרים בדפדפן זה בלבד (localStorage). בגרסה האמיתית יופיע כאן ממשק עם סיסמה, מלאי והזמנות משרת.</p>
      <div class="panel" style="margin-bottom:18px">
        <h2 style="font-family:var(--display); font-size:1.3rem; margin-bottom:10px">הזמנות (${orders.length})</h2>
        ${orders.length === 0 ? `<p class="muted">עדיין אין הזמנות בדפדפן הזה.</p>` : `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>מספר</th><th>תאריך</th><th>שם</th><th>קבלה</th><th>סכום</th><th>סטטוס</th></tr>
              </thead>
              <tbody>
                ${orders.map((o) => `
                  <tr>
                    <td>${escapeHtml(o.id)}</td>
                    <td>${formatDate(o.paidAt || o.createdAt)}</td>
                    <td>${escapeHtml(o.customer?.name || "")}<br><span class="muted">${escapeHtml(o.customer?.phone || "")}</span></td>
                    <td>${o.fulfill === "shipping" ? "משלוח" : "איסוף"}<br><span class="muted">${o.fulfill === "shipping" ? escapeHtml([o.customer.city, o.customer.street, o.customer.house].filter(Boolean).join(" ")) : "חריש (דוגמה)"}</span></td>
                    <td>${ils(o.total)}</td>
                    <td><span class="status">${escapeHtml(o.status || "")}</span></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
      <div class="panel">
        <h2 style="font-family:var(--display); font-size:1.3rem; margin-bottom:10px">מוצרי דוגמה (${PRODUCTS.length})</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th></th><th>שם</th><th>מחיר</th><th>קטגוריות</th></tr></thead>
            <tbody>
              ${PRODUCTS.map((p) => `
                <tr>
                  <td><img src="${p.image}" alt="" style="width:44px;height:58px;object-fit:cover;border-radius:6px" /></td>
                  <td><a href="#/p/${p.id}">${escapeHtml(p.name)}</a></td>
                  <td>${ils(p.price)}</td>
                  <td class="muted">${catLabel(p.categories)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </main>
    ${footer()}
  `;
}

function formatDate(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString("he-IL", {
      timeZone: "Asia/Jerusalem",
      dateStyle: "short",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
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
  if (route.name === "home") {
    app.innerHTML = renderHome(route.cat);
  } else if (route.name === "product") {
    const p = productById(route.id);
    app.innerHTML = renderProduct(route.id);
    if (p) bindProduct(p);
  } else if (route.name === "cart") {
    app.innerHTML = renderCart();
    bindCart();
  } else if (route.name === "checkout") {
    app.innerHTML = renderCheckout();
    if (state.cart.length) bindCheckout();
  } else if (route.name === "pay") {
    app.innerHTML = renderPay();
    bindPay();
  } else if (route.name === "success") {
    app.innerHTML = renderSuccess(route.id);
  } else if (route.name === "admin") {
    app.innerHTML = renderAdmin();
  }
}

window.addEventListener("hashchange", render);
document.addEventListener("DOMContentLoaded", render);
if (document.readyState !== "loading") render();
