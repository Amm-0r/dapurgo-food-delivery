/* ============================================================
   DapurGo Food Delivery App
   Activities implemented:
   - View Food Menu (browse items with photos, descriptions, prices)
   - Search Food Items (live search, highlights, recent searches)
   - Add Food to Cart (quick-add, customization modal, cart & order)
   ============================================================ */

const MENU_ITEMS = [
  {
    id: "nasi-lemak",
    name: "Nasi Lemak Ayam Berempah",
    category: "Malaysian Classics",
    price: 14.9,
    rating: 4.9,
    prepTime: "15–20 min",
    badge: "Bestseller",
    badgeType: "hot",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Nasi_lemak_2.jpg",
    description:
      "Fragrant coconut rice served on banana leaf with crispy spiced fried chicken leg, house sambal, roasted peanuts, crispy anchovies, cucumber, and egg.",
    tags: ["rice", "chicken", "spicy", "sambal", "malaysian", "nasi lemak"],
    spiceLevels: ["Mild", "Medium", "Extra Pedas"],
    addons: [
      { id: "extra-sambal", label: "Extra Sambal", price: 2.0 },
      { id: "fried-egg", label: "Sunny Side-Up Egg", price: 2.5 },
      { id: "extra-chicken", label: "Extra Ayam Berempah", price: 6.5 },
    ],
  },
  {
    id: "char-kuey-teow",
    name: "Penang Char Kuey Teow",
    category: "Rice & Noodles",
    price: 13.5,
    rating: 4.8,
    prepTime: "15–20 min",
    badge: "Wok Hei",
    badgeType: "default",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/04/Char_kway_teow.jpg",
    description:
      "Smoky wok-fried flat rice noodles tossed with plump prawns, fishcake, crunchy bean sprouts, garlic chives, and egg in rich savoury soy glaze.",
    tags: ["noodles", "prawns", "seafood", "penang", "spicy", "wok"],
    spiceLevels: ["Non-Spicy", "Medium", "Spicy"],
    addons: [
      { id: "extra-prawns", label: "Extra Prawns (3 pcs)", price: 4.5 },
      { id: "cockles", label: "Fresh Cockles (Kerang)", price: 3.5 },
      { id: "duck-egg", label: "Upgrade to Duck Egg", price: 2.5 },
    ],
  },
  {
    id: "chicken-burger",
    name: "Crispy Chicken Burger",
    category: "Burgers & Sides",
    price: 16.9,
    rating: 4.7,
    prepTime: "18–25 min",
    badge: "Popular",
    badgeType: "default",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Chicken_sandwich.jpg",
    description:
      "Golden buttermilk fried chicken fillet in a toasted brioche bun with crisp lettuce, tangy slaw, house pickles, and smoky spicy mayo.",
    tags: ["burger", "chicken", "crispy", "fried", "western", "fast food"],
    spiceLevels: ["Classic", "Spicy Mayo", "Fiery"],
    addons: [
      { id: "cheddar", label: "Melted Cheddar Slice", price: 2.0 },
      { id: "fries-side", label: "Side of Crispy Fries", price: 5.5 },
      { id: "cheese-sauce", label: "Warm Cheese Dip", price: 2.5 },
    ],
  },
  {
    id: "satay",
    name: "Chicken Satay Set (10 pcs)",
    category: "Malaysian Classics",
    price: 15.0,
    rating: 4.9,
    prepTime: "20–25 min",
    badge: "Fan Favourite",
    badgeType: "hot",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/20/CHICKEN_SATAY.jpg",
    description:
      "Char-grilled turmeric-marinated chicken skewers served with rich nutty peanut sauce, compressed rice cakes (ketupat), cucumber, and red onion.",
    tags: ["satay", "chicken", "grill", "skewer", "peanut", "malaysian"],
    spiceLevels: null,
    addons: [
      { id: "extra-kuah", label: "Extra Peanut Sauce", price: 2.5 },
      { id: "extra-ketupat", label: "Extra Ketupat (4 cubes)", price: 2.0 },
      { id: "add-5-sticks", label: "Add 5 More Skewers", price: 7.0 },
    ],
  },
  {
    id: "beef-burger",
    name: "Beef Smash Burger & Fries",
    category: "Burgers & Sides",
    price: 19.9,
    rating: 4.8,
    prepTime: "20–28 min",
    badge: "Chef's Pick",
    badgeType: "default",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Burger_and_fries_%281%29.jpg",
    description:
      "Double seared beef smash patties layered with melted cheddar, caramelized onions, crisp pickles, and house sauce beside skin-on french fries.",
    tags: ["burger", "beef", "cheese", "fries", "western", "smash"],
    spiceLevels: null,
    addons: [
      { id: "extra-patty", label: "Extra Beef Patty + Cheese", price: 6.0 },
      { id: "truffle-mayo", label: "Truffle Mayo Dip", price: 2.5 },
      { id: "jalapenos", label: "Pickled Jalapeños", price: 1.5 },
    ],
  },
  {
    id: "tomyam",
    name: "Tomyam Seafood Soup",
    category: "Rice & Noodles",
    price: 17.5,
    rating: 4.8,
    prepTime: "18–25 min",
    badge: "Spicy",
    badgeType: "hot",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e8/Tom_yam_kung_maenam.jpg",
    description:
      "Steaming aromatic red tomyam broth packed with tiger prawns, tender squid rings, mushrooms, lemongrass, kaffir lime leaves, and fresh cilantro.",
    tags: ["soup", "tomyam", "seafood", "prawns", "spicy", "thai", "sour"],
    spiceLevels: ["Mild Tang", "Medium", "Thai Hot"],
    addons: [
      { id: "steamed-rice", label: "Steamed Jasmine Rice", price: 2.5 },
      { id: "extra-seafood", label: "Extra Prawns & Squid", price: 6.0 },
      { id: "thai-omelette", label: "Crispy Thai Omelette", price: 4.0 },
    ],
  },
  {
    id: "teh-tarik",
    name: "Teh Tarik Kaw (Iced)",
    category: "Drinks & Desserts",
    price: 5.9,
    rating: 4.9,
    prepTime: "5–10 min",
    badge: "Refreshing",
    badgeType: "new",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/26/Teh_Tarik.jpg",
    description:
      "Signature Malaysian pulled milk tea brewed extra bold with creamy condensed milk and topped with thick velvety foam over crystal ice.",
    tags: ["drink", "tea", "teh tarik", "iced", "beverage", "sweet", "milk tea"],
    spiceLevels: null,
    addons: [
      { id: "less-sweet", label: "Less Sweet (Kurang Manis)", price: 0.0 },
      { id: "grass-jelly", label: "Add Grass Jelly (Cincau)", price: 1.5 },
    ],
  },
  {
    id: "mango-cheesecake",
    name: "Mango Cheesecake",
    category: "Drinks & Desserts",
    price: 12.9,
    rating: 4.7,
    prepTime: "5–10 min",
    badge: "New",
    badgeType: "new",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Mango_Cheesecake.jpg",
    description:
      "Silky no-bake mango cheesecake slice with a buttery biscuit crust, glossy mango glaze, ripe diced mango cubes, and a hint of fresh mint.",
    tags: ["dessert", "cake", "mango", "sweet", "cheesecake", "slice"],
    spiceLevels: null,
    addons: [
      { id: "mango-coulis", label: "Extra Mango Sauce", price: 1.5 },
      { id: "whipped-cream", label: "Fresh Whipped Cream", price: 1.5 },
    ],
  },
];

const CATEGORIES = [
  "All",
  "Malaysian Classics",
  "Rice & Noodles",
  "Burgers & Sides",
  "Drinks & Desserts",
];

const POPULAR_SEARCHES = [
  "Nasi Lemak",
  "Burger",
  "Satay",
  "Tomyam",
  "Teh Tarik",
  "Mango",
];

const LOCATIONS = [
  { name: "Subang Jaya SS15", detail: "Jalan SS 15/4D, 47500 Subang Jaya, Selangor" },
  { name: "UiTM Shah Alam", detail: "Seksyen 1, 40450 Shah Alam, Selangor" },
  { name: "KLCC, Kuala Lumpur", detail: "Jalan Ampang, 50088 Kuala Lumpur" },
  { name: "Bandar Sunway", detail: "Jalan Lagoon Selatan, 47500 Petaling Jaya" },
];

const PROMO_CODES = {
  DAPUR10: { type: "percent", value: 10, label: "10% off" },
  FREEDEL: { type: "free_delivery", value: 0, label: "Free delivery" },
};

const DELIVERY_FEE = 4.0;
const FREE_DELIVERY_THRESHOLD = 50.0;

const STORAGE_KEYS = {
  cart: "dapurgo_cart_v1",
  location: "dapurgo_location_v1",
  recentSearches: "dapurgo_recent_searches_v1",
};

/* ==================== App State ==================== */
const state = {
  activeCategory: "All",
  searchQuery: "",
  sortBy: "popular",
  cart: loadJSON(STORAGE_KEYS.cart, []),
  location: loadJSON(STORAGE_KEYS.location, LOCATIONS[0].name),
  recentSearches: loadJSON(STORAGE_KEYS.recentSearches, []),
  promoCode: null,
  modalItem: null,
  modalQty: 1,
  orderConfirmed: false,
};

/* ==================== DOM Helpers ==================== */
const $ = (selector) => document.querySelector(selector);

const els = {
  locationBtn: $("#locationBtn"),
  selectedLocation: $("#selectedLocation"),
  navMenuBtn: $("#navMenuBtn"),
  navSearchBtn: $("#navSearchBtn"),
  openCartBtn: $("#openCartBtn"),
  headerCartCount: $("#headerCartCount"),

  searchForm: $("#searchForm"),
  foodSearchInput: $("#foodSearchInput"),
  clearSearchBtn: $("#clearSearchBtn"),
  popularChips: $("#popularChips"),
  recentSearchesRow: $("#recentSearchesRow"),
  recentChips: $("#recentChips"),
  clearRecentBtn: $("#clearRecentBtn"),
  copyPromoBtn: $("#copyPromoBtn"),

  menuSection: $("#menuSection"),
  categoryBar: $("#categoryBar"),
  sortSelect: $("#sortSelect"),
  resultsSummary: $("#resultsSummary"),
  resetFiltersBtn: $("#resetFiltersBtn"),
  foodGrid: $("#foodGrid"),
  emptyState: $("#emptyState"),
  emptyStateText: $("#emptyStateText"),
  emptyResetBtn: $("#emptyResetBtn"),

  floatingCartBar: $("#floatingCartBar"),
  floatingCartBtn: $("#floatingCartBtn"),
  floatingCartCount: $("#floatingCartCount"),
  floatingCartTotal: $("#floatingCartTotal"),

  foodModalBackdrop: $("#foodModalBackdrop"),
  closeFoodModalBtn: $("#closeFoodModalBtn"),
  modalFoodImage: $("#modalFoodImage"),
  modalFoodBadge: $("#modalFoodBadge"),
  modalFoodCategory: $("#modalFoodCategory"),
  modalFoodRating: $("#modalFoodRating"),
  modalFoodPrep: $("#modalFoodPrep"),
  modalFoodTitle: $("#modalFoodTitle"),
  modalFoodDesc: $("#modalFoodDesc"),
  modalFoodPrice: $("#modalFoodPrice"),
  spiceGroup: $("#spiceGroup"),
  spiceOptions: $("#spiceOptions"),
  addonsGroup: $("#addonsGroup"),
  addonList: $("#addonList"),
  modalNoteInput: $("#modalNoteInput"),
  modalQtyDec: $("#modalQtyDec"),
  modalQtyValue: $("#modalQtyValue"),
  modalQtyInc: $("#modalQtyInc"),
  modalAddToCartBtn: $("#modalAddToCartBtn"),
  modalTotalPrice: $("#modalTotalPrice"),

  locationModalBackdrop: $("#locationModalBackdrop"),
  closeLocationModalBtn: $("#closeLocationModalBtn"),
  locationList: $("#locationList"),
  customLocationForm: $("#customLocationForm"),
  customLocationInput: $("#customLocationInput"),

  cartBackdrop: $("#cartBackdrop"),
  cartDrawer: $("#cartDrawer"),
  closeCartBtn: $("#closeCartBtn"),
  clearCartBtn: $("#clearCartBtn"),
  cartHeaderSubtitle: $("#cartHeaderSubtitle"),
  freeDeliveryBanner: $("#freeDeliveryBanner"),
  freeDeliveryText: $("#freeDeliveryText"),
  freeDeliveryFill: $("#freeDeliveryFill"),
  cartItems: $("#cartItems"),
  emptyCartState: $("#emptyCartState"),
  browseMenuFromCartBtn: $("#browseMenuFromCartBtn"),
  cartExtras: $("#cartExtras"),
  promoForm: $("#promoForm"),
  promoInput: $("#promoInput"),
  promoFeedback: $("#promoFeedback"),
  cartFooter: $("#cartFooter"),
  subtotalValue: $("#subtotalValue"),
  deliveryFeeValue: $("#deliveryFeeValue"),
  discountRow: $("#discountRow"),
  discountLabel: $("#discountLabel"),
  discountValue: $("#discountValue"),
  grandTotalValue: $("#grandTotalValue"),
  placeOrderBtn: $("#placeOrderBtn"),
  checkoutBtnTotal: $("#checkoutBtnTotal"),

  orderConfirmation: $("#orderConfirmation"),
  confirmedOrderId: $("#confirmedOrderId"),
  confirmedEta: $("#confirmedEta"),
  confirmedSummary: $("#confirmedSummary"),
  newOrderBtn: $("#newOrderBtn"),

  toastContainer: $("#toastContainer"),
};

/* ==================== Utility Functions ==================== */
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function formatRM(amount) {
  return `RM ${Number(amount).toFixed(2)}`;
}

const FALLBACK_IMAGE =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" fill="none"><rect width="400" height="300" fill="#F4EFE6"/><circle cx="200" cy="145" r="56" fill="#FDECE6"/><path d="M168 156a32 32 0 0 1 64 0m-72 0h80m-68 0 4.5 17a7 7 0 0 0 6.8 5.2h29.4a7 7 0 0 0 6.8-5.2l4.5-17" stroke="#E04F26" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="200" cy="118" r="4" fill="#E04F26"/><text x="200" y="228" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="600" fill="#655B54">DapurGo Dish</text></svg>`
  );

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (ch) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[ch];
  });
}

function highlightMatch(text, query) {
  const safeText = escapeHTML(text);
  const trimmed = query.trim();
  if (!trimmed) return safeText;
  const escapedQuery = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escapedQuery})`, "gi");
  return safeText.replace(regex, "<mark>$1</mark>");
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${escapeHTML(message)}</span>`;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "all 0.2s ease";
    setTimeout(() => toast.remove(), 220);
  }, 2200);
}

function getItemById(id) {
  return MENU_ITEMS.find((item) => item.id === id);
}

function getCartQtyForItem(itemId) {
  return state.cart
    .filter((entry) => entry.itemId === itemId)
    .reduce((sum, entry) => sum + entry.qty, 0);
}

function getCartCount() {
  return state.cart.reduce((sum, entry) => sum + entry.qty, 0);
}

function getCartSubtotal() {
  return state.cart.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0);
}

function calculateTotals() {
  const subtotal = getCartSubtotal();
  const promo = state.promoCode ? PROMO_CODES[state.promoCode] : null;
  let deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : DELIVERY_FEE;
  let discount = 0;

  if (promo && subtotal > 0) {
    if (promo.type === "percent") {
      discount = (subtotal * promo.value) / 100;
    } else if (promo.type === "free_delivery") {
      deliveryFee = 0;
    }
  }

  const total = Math.max(0, subtotal - discount + deliveryFee);
  return { subtotal, deliveryFee, discount, total, promo };
}

function saveCart() {
  saveJSON(STORAGE_KEYS.cart, state.cart);
}

/* ==================== Rendering: Categories & Search Suggestions ==================== */
function renderCategories() {
  els.categoryBar.innerHTML = CATEGORIES.map((cat) => {
    const active = cat === state.activeCategory;
    return `<button type="button" role="tab" aria-selected="${active}" class="category-pill ${active ? "is-active" : ""}" data-category="${escapeHTML(cat)}">${escapeHTML(cat)}</button>`;
  }).join("");

  els.categoryBar.querySelectorAll(".category-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeCategory = btn.dataset.category;
      renderCategories();
      renderMenu();
    });
  });
}

function renderPopularChips() {
  els.popularChips.innerHTML = POPULAR_SEARCHES.map(
    (term) => `<button type="button" class="chip-btn" data-term="${escapeHTML(term)}">${escapeHTML(term)}</button>`
  ).join("");

  els.popularChips.querySelectorAll(".chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => applySearchTerm(btn.dataset.term, true));
  });
}

function renderRecentSearches() {
  if (!state.recentSearches.length) {
    els.recentSearchesRow.hidden = true;
    return;
  }
  els.recentSearchesRow.hidden = false;
  els.recentChips.innerHTML = state.recentSearches
    .map(
      (term) =>
        `<button type="button" class="chip-btn" data-term="${escapeHTML(term)}">${escapeHTML(term)}</button>`
    )
    .join("");

  els.recentChips.querySelectorAll(".chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => applySearchTerm(btn.dataset.term, false));
  });
}

function recordRecentSearch(term) {
  const clean = term.trim();
  if (clean.length < 2) return;
  const deduped = state.recentSearches.filter(
    (t) => t.toLowerCase() !== clean.toLowerCase()
  );
  state.recentSearches = [clean, ...deduped].slice(0, 5);
  saveJSON(STORAGE_KEYS.recentSearches, state.recentSearches);
  renderRecentSearches();
}

function applySearchTerm(term, scrollToMenu) {
  state.searchQuery = term;
  els.foodSearchInput.value = term;
  els.clearSearchBtn.hidden = !term.trim();
  if (term.trim()) {
    recordRecentSearch(term);
  }
  renderMenu();
  if (scrollToMenu) {
    els.menuSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/* ==================== Rendering: Food Menu (Activity 2 + 3) ==================== */
function getFilteredAndSortedItems() {
  const q = state.searchQuery.trim().toLowerCase();

  const filtered = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      state.activeCategory === "All" || item.category === state.activeCategory;
    if (!matchesCategory) return false;

    if (!q) return true;
    const haystack = [
      item.name,
      item.description,
      item.category,
      ...item.tags,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  const sorted = [...filtered];
  if (state.sortBy === "price-asc") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "price-desc") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === "rating") {
    sorted.sort((a, b) => b.rating - a.rating);
  }
  return sorted;
}

function renderMenu() {
  const items = getFilteredAndSortedItems();
  const hasFilters = state.activeCategory !== "All" || state.searchQuery.trim() !== "";

  if (state.searchQuery.trim()) {
    els.resultsSummary.textContent = `Showing ${items.length} result${items.length === 1 ? "" : "s"} for "${state.searchQuery.trim()}"`;
  } else if (state.activeCategory !== "All") {
    els.resultsSummary.textContent = `Showing ${items.length} dish${items.length === 1 ? "" : "es"} in ${state.activeCategory}`;
  } else {
    els.resultsSummary.textContent = `Showing all ${items.length} dishes`;
  }

  els.resetFiltersBtn.hidden = !hasFilters;

  if (!items.length) {
    els.foodGrid.innerHTML = "";
    els.emptyState.hidden = false;
    els.emptyStateText.textContent = state.searchQuery.trim()
      ? `We couldn't find any dishes matching "${state.searchQuery.trim()}". Try searching for Nasi Lemak, Burger, Satay, or Tomyam.`
      : "No dishes found in this category.";
    return;
  }

  els.emptyState.hidden = true;
  els.foodGrid.innerHTML = items
    .map((item) => {
      const qtyInCart = getCartQtyForItem(item.id);
      const badgeClass =
        item.badgeType === "hot"
          ? "badge-hot"
          : item.badgeType === "new"
          ? "badge-new"
          : "";
      const titleHtml = highlightMatch(item.name, state.searchQuery);

      const actionHtml =
        qtyInCart > 0
          ? `
            <div class="inline-stepper" data-item-id="${item.id}">
              <button type="button" class="quick-dec" data-item-id="${item.id}" aria-label="Remove one ${escapeHTML(item.name)}">−</button>
              <span>${qtyInCart}</span>
              <button type="button" class="quick-inc" data-item-id="${item.id}" aria-label="Add one more ${escapeHTML(item.name)}">+</button>
            </div>`
          : `<button type="button" class="add-btn quick-add" data-item-id="${item.id}" aria-label="Add ${escapeHTML(item.name)} to cart">+ Add</button>`;

      return `
        <article class="food-card">
          <div class="card-media" data-open-modal="${item.id}" role="button" tabindex="0" aria-label="View details for ${escapeHTML(item.name)}">
            <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy" referrerpolicy="no-referrer" />
            ${item.badge ? `<span class="card-badge ${badgeClass}">${escapeHTML(item.badge)}</span>` : ""}
            <span class="card-prep">${escapeHTML(item.prepTime)}</span>
          </div>
          <div class="card-content">
            <div class="card-top-meta">
              <span class="card-category">${escapeHTML(item.category)}</span>
              <span class="card-rating" aria-label="Rated ${item.rating} out of 5">★ ${item.rating.toFixed(1)}</span>
            </div>
            <h3 class="card-title" data-open-modal="${item.id}">${titleHtml}</h3>
            <p class="card-desc">${escapeHTML(item.description)}</p>
            <div class="card-footer">
              <span class="card-price">${formatRM(item.price)}</span>
              ${actionHtml}
            </div>
          </div>
        </article>`;
    })
    .join("");

  // Image fallback for offline environments
  els.foodGrid.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.src !== FALLBACK_IMAGE) img.src = FALLBACK_IMAGE;
    }, { once: true });
  });

  // Bind card interactions
  els.foodGrid.querySelectorAll("[data-open-modal]").forEach((el) => {
    el.addEventListener("click", () => openFoodModal(el.dataset.openModal));
    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openFoodModal(el.dataset.openModal);
        }
      });
    }
  });

  els.foodGrid.querySelectorAll(".quick-add").forEach((btn) => {
    btn.addEventListener("click", () => quickAddToCart(btn.dataset.itemId));
  });

  els.foodGrid.querySelectorAll(".quick-inc").forEach((btn) => {
    btn.addEventListener("click", () => quickAddToCart(btn.dataset.itemId));
  });

  els.foodGrid.querySelectorAll(".quick-dec").forEach((btn) => {
    btn.addEventListener("click", () => quickDecrementFromCart(btn.dataset.itemId));
  });
}

/* ==================== Cart Logic (Activity 4) ==================== */
function makeCartKey(itemId, spice, addonIds, note) {
  const sortedAddons = [...addonIds].sort().join(",");
  return `${itemId}|${spice || ""}|${sortedAddons}|${(note || "").trim().toLowerCase()}`;
}

function addItemToCart({ item, qty = 1, spice = null, addons = [], note = "" }) {
  state.orderConfirmed = false;
  const addonIds = addons.map((a) => a.id);
  const addonTotal = addons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = item.price + addonTotal;
  const key = makeCartKey(item.id, spice, addonIds, note);

  const existing = state.cart.find((entry) => entry.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      key,
      itemId: item.id,
      name: item.name,
      image: item.image,
      unitPrice,
      qty,
      spice,
      addons,
      note: note.trim(),
    });
  }

  saveCart();
  updateCartUI(true);
  renderMenu();
  showToast(`Added ${qty > 1 ? `${qty}× ` : ""}${item.name} to cart`);
}

function quickAddToCart(itemId) {
  const item = getItemById(itemId);
  if (!item) return;
  const defaultSpice = item.spiceLevels ? item.spiceLevels[0] : null;
  addItemToCart({ item, qty: 1, spice: defaultSpice, addons: [], note: "" });
}

function quickDecrementFromCart(itemId) {
  // Decrement the last matching entry for this food item
  for (let i = state.cart.length - 1; i >= 0; i--) {
    if (state.cart[i].itemId === itemId) {
      state.cart[i].qty -= 1;
      if (state.cart[i].qty <= 0) {
        state.cart.splice(i, 1);
      }
      saveCart();
      updateCartUI(false);
      renderMenu();
      return;
    }
  }
}

function updateEntryQty(key, delta) {
  const idx = state.cart.findIndex((entry) => entry.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveCart();
  updateCartUI(false);
  renderMenu();
}

function removeEntry(key) {
  state.cart = state.cart.filter((entry) => entry.key !== key);
  saveCart();
  updateCartUI(false);
  renderMenu();
}

function bumpBadge() {
  els.headerCartCount.classList.remove("bump");
  void els.headerCartCount.offsetWidth;
  els.headerCartCount.classList.add("bump");
  setTimeout(() => els.headerCartCount.classList.remove("bump"), 280);
}

function updateCartUI(shouldBump = false) {
  const count = getCartCount();
  const totals = calculateTotals();

  els.headerCartCount.textContent = count;
  if (shouldBump) bumpBadge();

  els.cartHeaderSubtitle.textContent = `${count} item${count === 1 ? "" : "s"}`;

  // Mobile floating bar
  if (count > 0) {
    els.floatingCartBar.hidden = false;
    els.floatingCartCount.textContent = count;
    els.floatingCartTotal.textContent = formatRM(totals.total);
  } else {
    els.floatingCartBar.hidden = true;
  }

  // Confirmation view takes priority right after checkout
  if (state.orderConfirmed) {
    els.freeDeliveryBanner.hidden = true;
    els.cartItems.hidden = true;
    els.emptyCartState.hidden = true;
    els.cartExtras.hidden = true;
    els.cartFooter.hidden = true;
    els.clearCartBtn.hidden = true;
    els.orderConfirmation.hidden = false;
    return;
  }

  els.orderConfirmation.hidden = true;

  if (count === 0) {
    els.freeDeliveryBanner.hidden = true;
    els.cartItems.hidden = true;
    els.cartItems.innerHTML = "";
    els.emptyCartState.hidden = false;
    els.cartExtras.hidden = true;
    els.cartFooter.hidden = true;
    els.clearCartBtn.hidden = true;
    return;
  }

  els.emptyCartState.hidden = true;
  els.cartItems.hidden = false;
  els.cartExtras.hidden = false;
  els.cartFooter.hidden = false;
  els.clearCartBtn.hidden = false;

  // Free delivery progress bar
  els.freeDeliveryBanner.hidden = false;
  const pct = Math.min(100, (totals.subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  els.freeDeliveryFill.style.width = `${pct}%`;
  if (totals.subtotal >= FREE_DELIVERY_THRESHOLD || state.promoCode === "FREEDEL") {
    els.freeDeliveryFill.style.width = "100%";
    els.freeDeliveryFill.classList.add("is-complete");
    els.freeDeliveryText.innerHTML = `<strong>Free delivery unlocked!</strong> You saved ${formatRM(DELIVERY_FEE)}.`;
  } else {
    els.freeDeliveryFill.classList.remove("is-complete");
    const remaining = FREE_DELIVERY_THRESHOLD - totals.subtotal;
    els.freeDeliveryText.innerHTML = `Add <strong>${formatRM(remaining)}</strong> more to unlock free delivery.`;
  }

  // Cart item list
  els.cartItems.innerHTML = state.cart
    .map((entry) => {
      const details = [];
      if (entry.spice) details.push(`Spice: ${entry.spice}`);
      if (entry.addons && entry.addons.length) {
        details.push(entry.addons.map((a) => `+ ${a.label}`).join(", "));
      }
      if (entry.note) details.push(`Note: "${entry.note}"`);

      return `
        <div class="cart-item">
          <img src="${escapeHTML(entry.image)}" alt="${escapeHTML(entry.name)}" referrerpolicy="no-referrer" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <h4>${escapeHTML(entry.name)}</h4>
              <button type="button" class="remove-item-btn" data-remove="${escapeHTML(entry.key)}" aria-label="Remove ${escapeHTML(entry.name)}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            ${details.length ? `<p class="cart-item-meta">${escapeHTML(details.join(" · "))}</p>` : ""}
            <div class="cart-item-bottom">
              <div class="inline-stepper">
                <button type="button" class="cart-dec" data-key="${escapeHTML(entry.key)}" aria-label="Decrease quantity">−</button>
                <span>${entry.qty}</span>
                <button type="button" class="cart-inc" data-key="${escapeHTML(entry.key)}" aria-label="Increase quantity">+</button>
              </div>
              <span class="cart-item-price">${formatRM(entry.unitPrice * entry.qty)}</span>
            </div>
          </div>
        </div>`;
    })
    .join("");

  els.cartItems.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.src !== FALLBACK_IMAGE) img.src = FALLBACK_IMAGE;
    }, { once: true });
  });

  els.cartItems.querySelectorAll(".cart-inc").forEach((btn) => {
    btn.addEventListener("click", () => updateEntryQty(btn.dataset.key, 1));
  });
  els.cartItems.querySelectorAll(".cart-dec").forEach((btn) => {
    btn.addEventListener("click", () => updateEntryQty(btn.dataset.key, -1));
  });
  els.cartItems.querySelectorAll(".remove-item-btn").forEach((btn) => {
    btn.addEventListener("click", () => removeEntry(btn.dataset.remove));
  });

  // Totals
  els.subtotalValue.textContent = formatRM(totals.subtotal);
  els.deliveryFeeValue.textContent = totals.deliveryFee === 0 ? "FREE" : formatRM(totals.deliveryFee);

  if (totals.discount > 0 && totals.promo) {
    els.discountRow.hidden = false;
    els.discountLabel.textContent = state.promoCode;
    els.discountValue.textContent = `−${formatRM(totals.discount)}`;
  } else {
    els.discountRow.hidden = true;
  }

  els.grandTotalValue.textContent = formatRM(totals.total);
  els.checkoutBtnTotal.textContent = formatRM(totals.total);
}

/* ==================== Food Detail Modal ==================== */
function openFoodModal(itemId) {
  const item = getItemById(itemId);
  if (!item) return;

  state.modalItem = item;
  state.modalQty = 1;

  els.modalFoodImage.referrerPolicy = "no-referrer";
  els.modalFoodImage.onerror = () => {
    els.modalFoodImage.onerror = null;
    els.modalFoodImage.src = FALLBACK_IMAGE;
  };
  els.modalFoodImage.src = item.image;
  els.modalFoodImage.alt = item.name;
  els.modalFoodCategory.textContent = item.category;
  els.modalFoodRating.textContent = `★ ${item.rating.toFixed(1)}`;
  els.modalFoodPrep.textContent = `Prep: ${item.prepTime}`;
  els.modalFoodTitle.textContent = item.name;
  els.modalFoodDesc.textContent = item.description;
  els.modalFoodPrice.textContent = formatRM(item.price);
  els.modalNoteInput.value = "";
  els.modalQtyValue.textContent = "1";

  if (item.badge) {
    els.modalFoodBadge.hidden = false;
    els.modalFoodBadge.textContent = item.badge;
  } else {
    els.modalFoodBadge.hidden = true;
  }

  if (item.spiceLevels && item.spiceLevels.length) {
    els.spiceGroup.hidden = false;
    els.spiceOptions.innerHTML = item.spiceLevels
      .map(
        (level, idx) => `
        <label class="spice-pill">
          <input type="radio" name="spiceLevel" value="${escapeHTML(level)}" ${idx === 0 ? "checked" : ""} />
          <span>${escapeHTML(level)}</span>
        </label>`
      )
      .join("");
  } else {
    els.spiceGroup.hidden = true;
    els.spiceOptions.innerHTML = "";
  }

  if (item.addons && item.addons.length) {
    els.addonsGroup.hidden = false;
    els.addonList.innerHTML = item.addons
      .map(
        (addon) => `
        <label class="addon-row">
          <span class="addon-left">
            <input type="checkbox" value="${escapeHTML(addon.id)}" data-price="${addon.price}" />
            <span>${escapeHTML(addon.label)}</span>
          </span>
          <span class="addon-price">${addon.price > 0 ? `+ ${formatRM(addon.price)}` : "Free"}</span>
        </label>`
      )
      .join("");
    els.addonList.querySelectorAll("input").forEach((input) => {
      input.addEventListener("change", updateModalTotal);
    });
  } else {
    els.addonsGroup.hidden = true;
    els.addonList.innerHTML = "";
  }

  updateModalTotal();
  els.foodModalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeFoodModal() {
  els.foodModalBackdrop.hidden = true;
  state.modalItem = null;
  document.body.style.overflow = "";
}

function getSelectedModalAddons() {
  if (!state.modalItem || !state.modalItem.addons) return [];
  const checkedIds = Array.from(els.addonList.querySelectorAll("input:checked")).map(
    (el) => el.value
  );
  return state.modalItem.addons.filter((addon) => checkedIds.includes(addon.id));
}

function updateModalTotal() {
  if (!state.modalItem) return;
  const addonSum = getSelectedModalAddons().reduce((s, a) => s + a.price, 0);
  const total = (state.modalItem.price + addonSum) * state.modalQty;
  els.modalTotalPrice.textContent = formatRM(total);
}

/* ==================== Cart Drawer Open/Close & Checkout ==================== */
function openCartDrawer() {
  els.cartBackdrop.hidden = false;
  els.cartDrawer.classList.add("is-open");
  els.cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  els.cartBackdrop.hidden = true;
  els.cartDrawer.classList.remove("is-open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function applyPromoCode(rawCode) {
  const code = rawCode.trim().toUpperCase();
  if (!code) {
    state.promoCode = null;
    els.promoFeedback.hidden = true;
    updateCartUI(false);
    return;
  }

  if (PROMO_CODES[code]) {
    state.promoCode = code;
    els.promoInput.value = code;
    els.promoFeedback.hidden = false;
    els.promoFeedback.className = "promo-feedback is-success";
    els.promoFeedback.textContent = `Applied ${code}: ${PROMO_CODES[code].label}!`;
    updateCartUI(false);
  } else {
    els.promoFeedback.hidden = false;
    els.promoFeedback.className = "promo-feedback is-error";
    els.promoFeedback.textContent = `Code "${code}" is invalid. Try DAPUR10 or FREEDEL.`;
  }
}

function placeOrder() {
  if (!state.cart.length) return;
  const totals = calculateTotals();
  const paymentInput = document.querySelector('input[name="paymentMethod"]:checked');
  const paymentMethod = paymentInput ? paymentInput.value : "DuitNow QR";
  const orderNumber = `#DG-${Math.floor(1000 + Math.random() * 9000)}`;
  const itemCount = getCartCount();

  els.confirmedOrderId.textContent = orderNumber;
  els.confirmedEta.textContent = "Est. arrival in 20–30 mins";
  els.confirmedSummary.innerHTML = `
    <div class="sum-row"><span>Items</span><strong>${itemCount} dish${itemCount === 1 ? "" : "es"}</strong></div>
    <div class="sum-row"><span>Deliver to</span><strong>${escapeHTML(state.location)}</strong></div>
    <div class="sum-row"><span>Payment</span><strong>${escapeHTML(paymentMethod)}</strong></div>
    <div class="sum-row sum-total"><span>Total Paid</span><span>${formatRM(totals.total)}</span></div>
  `;

  state.cart = [];
  state.promoCode = null;
  state.orderConfirmed = true;
  els.promoInput.value = "";
  els.promoFeedback.hidden = true;
  saveCart();
  updateCartUI(false);
  renderMenu();
}

/* ==================== Location Picker ==================== */
function renderLocationList() {
  els.selectedLocation.textContent = state.location;
  els.locationList.innerHTML = LOCATIONS.map((loc) => {
    const selected = loc.name === state.location;
    return `
      <button type="button" class="location-option ${selected ? "is-selected" : ""}" data-location="${escapeHTML(loc.name)}">
        <div>
          <strong>${escapeHTML(loc.name)}</strong>
          <small>${escapeHTML(loc.detail)}</small>
        </div>
        ${selected ? `<span style="color:var(--primary);font-weight:700;font-size:0.82rem;">Selected</span>` : ""}
      </button>`;
  }).join("");

  els.locationList.querySelectorAll(".location-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.location = btn.dataset.location;
      saveJSON(STORAGE_KEYS.location, state.location);
      els.selectedLocation.textContent = state.location;
      closeLocationModal();
      showToast(`Delivery location set to ${state.location}`);
    });
  });
}

function openLocationModal() {
  renderLocationList();
  els.locationModalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLocationModal() {
  els.locationModalBackdrop.hidden = true;
  document.body.style.overflow = "";
}

/* ==================== Event Binding ==================== */
function bindEvents() {
  // Navigation tabs
  els.navMenuBtn.addEventListener("click", () => {
    els.navMenuBtn.classList.add("is-active");
    els.navSearchBtn.classList.remove("is-active");
    els.menuSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  els.navSearchBtn.addEventListener("click", () => {
    els.navSearchBtn.classList.add("is-active");
    els.navMenuBtn.classList.remove("is-active");
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => els.foodSearchInput.focus(), 200);
  });

  // Search (Activity 3)
  els.foodSearchInput.addEventListener("input", () => {
    state.searchQuery = els.foodSearchInput.value;
    els.clearSearchBtn.hidden = !state.searchQuery.trim();
    renderMenu();
  });

  els.searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    applySearchTerm(els.foodSearchInput.value, true);
  });

  els.clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    els.foodSearchInput.value = "";
    els.clearSearchBtn.hidden = true;
    els.foodSearchInput.focus();
    renderMenu();
  });

  els.clearRecentBtn.addEventListener("click", () => {
    state.recentSearches = [];
    saveJSON(STORAGE_KEYS.recentSearches, []);
    renderRecentSearches();
  });

  // Sort & resets
  els.sortSelect.addEventListener("change", () => {
    state.sortBy = els.sortSelect.value;
    renderMenu();
  });

  const resetAllFilters = () => {
    state.activeCategory = "All";
    state.searchQuery = "";
    els.foodSearchInput.value = "";
    els.clearSearchBtn.hidden = true;
    renderCategories();
    renderMenu();
  };

  els.resetFiltersBtn.addEventListener("click", resetAllFilters);
  els.emptyResetBtn.addEventListener("click", resetAllFilters);

  // Promo badge copy/apply
  els.copyPromoBtn.addEventListener("click", () => {
    applyPromoCode("DAPUR10");
    showToast("Promo DAPUR10 (10% off) ready in cart");
  });

  // Food detail modal
  els.closeFoodModalBtn.addEventListener("click", closeFoodModal);
  els.foodModalBackdrop.addEventListener("click", (e) => {
    if (e.target === els.foodModalBackdrop) closeFoodModal();
  });

  els.modalQtyInc.addEventListener("click", () => {
    state.modalQty = Math.min(20, state.modalQty + 1);
    els.modalQtyValue.textContent = String(state.modalQty);
    updateModalTotal();
  });

  els.modalQtyDec.addEventListener("click", () => {
    state.modalQty = Math.max(1, state.modalQty - 1);
    els.modalQtyValue.textContent = String(state.modalQty);
    updateModalTotal();
  });

  els.modalAddToCartBtn.addEventListener("click", () => {
    if (!state.modalItem) return;
    const spiceEl = els.spiceOptions.querySelector('input[name="spiceLevel"]:checked');
    const spice = spiceEl ? spiceEl.value : null;
    const addons = getSelectedModalAddons();
    const note = els.modalNoteInput.value;

    addItemToCart({
      item: state.modalItem,
      qty: state.modalQty,
      spice,
      addons,
      note,
    });
    closeFoodModal();
  });

  // Cart drawer
  els.openCartBtn.addEventListener("click", openCartDrawer);
  els.floatingCartBtn.addEventListener("click", openCartDrawer);
  els.closeCartBtn.addEventListener("click", closeCartDrawer);
  els.cartBackdrop.addEventListener("click", closeCartDrawer);
  els.browseMenuFromCartBtn.addEventListener("click", closeCartDrawer);

  els.clearCartBtn.addEventListener("click", () => {
    state.cart = [];
    state.promoCode = null;
    els.promoInput.value = "";
    els.promoFeedback.hidden = true;
    saveCart();
    updateCartUI(false);
    renderMenu();
    showToast("Cart cleared");
  });

  els.promoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    applyPromoCode(els.promoInput.value);
  });

  els.placeOrderBtn.addEventListener("click", placeOrder);

  els.newOrderBtn.addEventListener("click", () => {
    state.orderConfirmed = false;
    updateCartUI(false);
    closeCartDrawer();
    els.menuSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Location modal
  els.locationBtn.addEventListener("click", openLocationModal);
  els.closeLocationModalBtn.addEventListener("click", closeLocationModal);
  els.locationModalBackdrop.addEventListener("click", (e) => {
    if (e.target === els.locationModalBackdrop) closeLocationModal();
  });

  els.customLocationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const custom = els.customLocationInput.value.trim();
    if (!custom) return;
    state.location = custom;
    saveJSON(STORAGE_KEYS.location, state.location);
    els.selectedLocation.textContent = custom;
    els.customLocationInput.value = "";
    closeLocationModal();
    showToast(`Delivery location set to ${custom}`);
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!els.foodModalBackdrop.hidden) closeFoodModal();
      if (!els.locationModalBackdrop.hidden) closeLocationModal();
      if (els.cartDrawer.classList.contains("is-open")) closeCartDrawer();
    }
    if (
      e.key === "/" &&
      document.activeElement.tagName !== "INPUT" &&
      document.activeElement.tagName !== "TEXTAREA" &&
      els.foodModalBackdrop.hidden &&
      els.locationModalBackdrop.hidden
    ) {
      e.preventDefault();
      els.foodSearchInput.focus();
    }
  });
}

/* ==================== Initialize ==================== */
function init() {
  els.selectedLocation.textContent = state.location;
  renderCategories();
  renderPopularChips();
  renderRecentSearches();
  renderMenu();
  updateCartUI(false);
  bindEvents();
}

init();
