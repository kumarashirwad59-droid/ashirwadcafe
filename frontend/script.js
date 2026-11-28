/* ==========================================================================
   Ashirwad Cafe Management System - Phase 1 & Phase 2 JavaScript
   Phase 1: Complete Menu Data (31 items), Search, Category Filter & Availability
   Phase 2: Add-on & Food Customization System (10 Add-ons, Special
            Instructions, Live Price Breakdown, Edit & Remove Add-ons)
   ========================================================================== */

"use strict";

// 1. COMPLETE MENU DATA (Matches all 6 categories & 31 items with INR prices)
const MENU_ITEMS = [
  // -------------------- 1. COFFEE (6 items) --------------------
  {
    id: 1,
    name: "Espresso",
    category: "Coffee",
    price: 80,
    description: "Strong, concentrated shot of freshly roasted Arabica coffee with rich crema.",
    image: "../static/images/espresso.svg",
    available: true,
    featured: false
  },
  {
    id: 2,
    name: "Cappuccino",
    category: "Coffee",
    price: 120,
    description: "Classic espresso balanced with steamed milk and a thick layer of velvety foam.",
    image: "../static/images/cappuccino.svg",
    available: true,
    featured: true
  },
  {
    id: 3,
    name: "Latte",
    category: "Coffee",
    price: 130,
    description: "Smooth espresso poured into creamy steamed milk with a light micro-foam finish.",
    image: "../static/images/latte.svg",
    available: true,
    featured: false
  },
  {
    id: 4,
    name: "Cold Coffee",
    category: "Coffee",
    price: 140,
    description: "Chilled blended coffee with milk, ice, and a frothy cafe-style finish.",
    image: "../static/images/cold-coffee.svg",
    available: true,
    featured: true
  },
  {
    id: 5,
    name: "Mocha",
    category: "Coffee",
    price: 150,
    description: "Rich espresso blended with dark chocolate syrup, steamed milk, and whipped cream.",
    image: "../static/images/mocha.svg",
    available: true,
    featured: false
  },
  {
    id: 6,
    name: "Americano",
    category: "Coffee",
    price: 100,
    description: "Smooth double espresso diluted with hot water for a clean, bold brew.",
    image: "../static/images/americano.svg",
    available: true,
    featured: false
  },

  // -------------------- 2. TEA (4 items) --------------------
  {
    id: 7,
    name: "Normal Tea",
    category: "Tea",
    price: 30,
    description: "Traditional Indian milk tea brewed with Assam tea leaves and light sweetness.",
    image: "../static/images/normal-tea.svg",
    available: true,
    featured: false
  },
  {
    id: 8,
    name: "Masala Tea",
    category: "Tea",
    price: 40,
    description: "Aromatic spiced chai infused with cardamom, cinnamon, cloves, and ginger.",
    image: "../static/images/masala-tea.svg",
    available: true,
    featured: true
  },
  {
    id: 9,
    name: "Green Tea",
    category: "Tea",
    price: 60,
    description: "Light, soothing antioxidant-rich green tea leaves steeped to perfection.",
    image: "../static/images/green-tea.svg",
    available: true,
    featured: false
  },
  {
    id: 10,
    name: "Ginger Tea",
    category: "Tea",
    price: 40,
    description: "Warming adrak chai freshly crushed with ginger roots for an instant refresh.",
    image: "../static/images/ginger-tea.svg",
    available: true,
    featured: false
  },

  // -------------------- 3. FAST FOOD (7 items) --------------------
  {
    id: 11,
    name: "Veg Burger",
    category: "Fast Food",
    price: 100,
    description: "Crispy vegetable patty with fresh lettuce, tomato, onion, and tangy mayo in a toasted bun.",
    image: "../static/images/veg-burger.svg",
    available: true,
    featured: false
  },
  {
    id: 12,
    name: "Cheese Burger",
    category: "Fast Food",
    price: 140,
    description: "Golden veg patty layered with melted cheddar cheese, crunchy veggies, and signature sauce.",
    image: "../static/images/cheese-burger.svg",
    available: true,
    featured: true
  },
  {
    id: 13,
    name: "Pizza",
    category: "Fast Food",
    price: 199,
    description: "Hand-stretched crust topped with rich tomato sauce, mozzarella, bell peppers, and corn.",
    image: "../static/images/pizza.svg",
    available: true,
    featured: false
  },
  {
    id: 14,
    name: "Veg Sandwich",
    category: "Fast Food",
    price: 90,
    description: "Fresh three-layer sandwich stuffed with cucumber, tomato, potato, and mint chutney.",
    image: "../static/images/veg-sandwich.svg",
    available: true,
    featured: false
  },
  {
    id: 15,
    name: "French Fries",
    category: "Fast Food",
    price: 80,
    description: "Crispy golden potato fries lightly salted and served hot with tomato ketchup.",
    image: "../static/images/french-fries.svg",
    available: true,
    featured: false
  },
  {
    id: 16,
    name: "Garlic Bread",
    category: "Fast Food",
    price: 120,
    description: "Toasted baguette slices brushed with herb garlic butter and melted mozzarella.",
    image: "../static/images/garlic-bread.svg",
    available: true,
    featured: false
  },
  {
    id: 17,
    name: "Paneer Wrap",
    category: "Fast Food",
    price: 130,
    description: "Soft tortilla rolled with spiced grilled paneer cubes, crunchy slaw, and mint mayo.",
    image: "../static/images/paneer-wrap.svg",
    available: true,
    featured: false
  },

  // -------------------- 4. MAIN COURSE (5 items) --------------------
  {
    id: 18,
    name: "White Sauce Pasta",
    category: "Main Course",
    price: 180,
    description: "Penne pasta tossed in creamy Alfredo sauce with sweet corn, broccoli, and herbs.",
    image: "../static/images/white-sauce-pasta.svg",
    available: true,
    featured: false
  },
  {
    id: 19,
    name: "Red Sauce Pasta",
    category: "Main Course",
    price: 170,
    description: "Tangy Arrabbiata tomato-basil pasta finished with olive oil, olives, and oregano.",
    image: "../static/images/red-sauce-pasta.svg",
    available: true,
    featured: false
  },
  {
    id: 20,
    name: "Veg Fried Rice",
    category: "Main Course",
    price: 150,
    description: "Wok-tossed basmati rice with finely chopped veggies, spring onions, and soy seasoning.",
    image: "../static/images/veg-fried-rice.svg",
    available: true,
    featured: false
  },
  {
    id: 21,
    name: "Paneer Pizza",
    category: "Main Course",
    price: 230,
    description: "Loaded 8-inch pizza topped with marinated tandoori paneer cubes, capsicum, and cheese.",
    image: "../static/images/paneer-pizza.svg",
    available: true,
    featured: true
  },
  {
    id: 22,
    name: "Veg Noodles",
    category: "Main Course",
    price: 140,
    description: "Street-style Hakka noodles stir-fried with cabbage, carrots, capsicum, and pepper.",
    image: "../static/images/veg-noodles.svg",
    available: true,
    featured: false
  },

  // -------------------- 5. DESSERTS (4 items) --------------------
  {
    id: 23,
    name: "Chocolate Brownie",
    category: "Desserts",
    price: 100,
    description: "Warm, fudgy dark chocolate brownie with a crisp crinkle top and cocoa drizzle.",
    image: "../static/images/chocolate-brownie.svg",
    available: true,
    featured: true
  },
  {
    id: 24,
    name: "Chocolate Cake",
    category: "Desserts",
    price: 120,
    description: "Moist chocolate sponge layered with smooth chocolate ganache frosting.",
    image: "../static/images/chocolate-cake.svg",
    available: true,
    featured: false
  },
  {
    id: 25,
    name: "Ice Cream",
    category: "Desserts",
    price: 80,
    description: "Chilled triple-scoop dessert cup featuring vanilla, chocolate, and strawberry.",
    image: "../static/images/ice-cream.svg",
    available: true,
    featured: false
  },
  {
    id: 26,
    name: "Chocolate Pastry",
    category: "Desserts",
    price: 90,
    description: "Fresh bakery pastry slice layered with whipped cocoa cream and chocolate shavings.",
    image: "../static/images/chocolate-pastry.svg",
    available: true,
    featured: false
  },

  // -------------------- 6. BEVERAGES (5 items) --------------------
  {
    id: 27,
    name: "Fresh Lime Soda",
    category: "Beverages",
    price: 70,
    description: "Sparkling chilled soda mixed with freshly squeezed lemon juice and a pinch of salt.",
    image: "../static/images/fresh-lime-soda.svg",
    available: true,
    featured: false
  },
  {
    id: 28,
    name: "Oreo Shake",
    category: "Beverages",
    price: 150,
    description: "Thick milkshake blended with crushed Oreo cookies, vanilla ice cream, and milk.",
    image: "../static/images/oreo-shake.svg",
    available: true,
    featured: false
  },
  {
    id: 29,
    name: "Mango Shake",
    category: "Beverages",
    price: 120,
    description: "Creamy Alphonso mango shake chilled and served thick with real fruit pulp.",
    image: "../static/images/mango-shake.svg",
    available: true,
    featured: false
  },
  {
    id: 30,
    name: "Strawberry Shake",
    category: "Beverages",
    price: 130,
    description: "Refreshing pink milkshake crafted with sweet strawberry puree and chilled cream.",
    image: "../static/images/strawberry-shake.svg",
    available: true,
    featured: false
  },
  {
    id: 31,
    name: "Mineral Water",
    category: "Beverages",
    price: 20,
    description: "Sealed 1-litre packaged purified drinking water bottle served chilled or room temp.",
    image: "../static/images/mineral-water.svg",
    available: true,
    featured: false
  }
];

// 2. PHASE 2: AVAILABLE ADD-ONS (All 10 Add-ons with exact INR prices)
const ADDONS = [
  { id: 1, name: "Extra Cheese", price: 30, categories: ["Fast Food", "Main Course"] },
  { id: 2, name: "Extra Paneer", price: 40, categories: ["Fast Food", "Main Course"] },
  { id: 3, name: "Extra Mayonnaise", price: 20, categories: ["Fast Food"] },
  { id: 4, name: "Extra Sauce", price: 15, categories: ["Fast Food", "Main Course"] },
  { id: 5, name: "Extra Coffee Shot", price: 30, categories: ["Coffee"] },
  { id: 6, name: "Whipped Cream", price: 25, categories: ["Coffee", "Desserts", "Beverages"] },
  { id: 7, name: "Chocolate Syrup", price: 20, categories: ["Coffee", "Desserts", "Beverages"] },
  { id: 8, name: "Extra Toppings", price: 30, categories: ["Fast Food", "Main Course", "Desserts"] },
  { id: 9, name: "Extra French Fries", price: 50, categories: ["Fast Food", "Main Course"] },
  { id: 10, name: "Ice Cream Scoop", price: 40, categories: ["Coffee", "Desserts", "Beverages"] }
];

// Preset Special Kitchen Instructions
const SPECIAL_INSTRUCTIONS = [
  "Less spicy",
  "No onion",
  "Extra cheese",
  "Less sugar",
  "No ice"
];

// 3. CART STORAGE, BILL OPTIONS & CUSTOMIZATION HELPERS
const CART_STORAGE_KEY = "ashirwad_cafe_cart";
const BILL_OPTIONS_KEY = "ashirwad_cafe_bill_options";
const GST_RATE = 0.05; // 5% GST

const COUPONS = {
  CAFE10: { type: "percent", value: 10, minSubtotal: 0, maxDiscount: 150 },
  WELCOME50: { type: "flat", value: 50, minSubtotal: 300, maxDiscount: 50 },
  STUDENT15: { type: "percent", value: 15, minSubtotal: 250, maxDiscount: 200 }
};

function formatINR(value) {
  const num = Number(value || 0);
  const rounded = Math.round(num * 100) / 100;
  return Number.isInteger(rounded) ? `\u20B9${rounded}` : `\u20B9${rounded.toFixed(2)}`;
}

function getBillOptions() {
  try {
    const raw = localStorage.getItem(BILL_OPTIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      packagingMode: parsed.packagingMode === "dinein" ? "dinein" : "takeaway",
      packagingFee: Number.isFinite(Number(parsed.packagingFee))
        ? Math.max(0, Math.min(100, Number(parsed.packagingFee)))
        : 10,
      couponCode: (parsed.couponCode || "").toUpperCase()
    };
  } catch (err) {
    return { packagingMode: "takeaway", packagingFee: 10, couponCode: "" };
  }
}

function saveBillOptions(options) {
  localStorage.setItem(BILL_OPTIONS_KEY, JSON.stringify(options));
}

function getCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    // Normalize legacy Phase 1 cart items smoothly
    return parsed.map((entry) => ({
      lineId: entry.lineId || `item-${entry.id}-plain`,
      id: entry.id,
      name: entry.name,
      category: entry.category,
      image: entry.image,
      basePrice: Number(entry.basePrice ?? entry.price ?? 0),
      quantity: Number(entry.quantity || 1),
      addons: Array.isArray(entry.addons) ? entry.addons : [],
      instructions: Array.isArray(entry.instructions) ? entry.instructions : [],
      customNote: entry.customNote || ""
    }));
  } catch (err) {
    console.error("Failed to read cart from localStorage:", err);
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateCartBadge();
  renderCartDrawer();
  renderCartPage();
  refreshVisibleAddButtons();
}

function buildCartSignature(itemId, addons, instructions, customNote) {
  const addonIds = addons.map((a) => a.id).sort((a, b) => a - b).join(",");
  const instrList = [...instructions].sort().join("|");
  const note = (customNote || "").trim().toLowerCase();
  return `${itemId}__[${addonIds}]__[${instrList}]__[${note}]`;
}

function getCartItemCount(itemId) {
  return getCart()
    .filter((entry) => entry.id === itemId)
    .reduce((sum, entry) => sum + entry.quantity, 0);
}

function getAddonUnitTotal(addons) {
  return (addons || []).reduce((sum, addon) => sum + Number(addon.price || 0), 0);
}

function updateCartQty(lineId, delta) {
  const cart = getCart();
  const target = cart.find((entry) => entry.lineId === lineId);
  if (!target) return;

  target.quantity += delta;
  const updated = target.quantity <= 0
    ? cart.filter((entry) => entry.lineId !== lineId)
    : cart;

  saveCart(updated);
}

function removeFromCart(lineId) {
  const updated = getCart().filter((entry) => entry.lineId !== lineId);
  saveCart(updated);
  showToast("Item removed from cart.");
}

function removeAddonFromCartItem(lineId, addonId) {
  const cart = getCart();
  const target = cart.find((entry) => entry.lineId === lineId);
  if (!target) return;

  const removedAddon = target.addons.find((a) => a.id === addonId);
  target.addons = target.addons.filter((a) => a.id !== addonId);
  target.signature = buildCartSignature(
    target.id,
    target.addons,
    target.instructions,
    target.customNote
  );

  saveCart(cart);
  if (removedAddon) {
    showToast(`Removed ${removedAddon.name} from ${target.name}.`);
  }
}

function clearCart() {
  saveCart([]);
  showToast("Cart cleared.");
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const totalQty = getCart().reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = totalQty;
}

// 4. QUICK CART DRAWER RENDERING (Shows original price & add-on charges separately)
function renderCartDrawer() {
  const container = document.getElementById("cart-drawer-items");
  const baseTotalEl = document.getElementById("cart-drawer-base-total");
  const addonsTotalEl = document.getElementById("cart-drawer-addons-total");
  const subtotalEl = document.getElementById("cart-drawer-subtotal");
  if (!container || !subtotalEl) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-msg">
        <p>Your cart is empty.</p>
        <p>Select any menu item to customize add-ons and add it to your cart!</p>
      </div>
    `;
    if (baseTotalEl) baseTotalEl.textContent = "\u20B90";
    if (addonsTotalEl) addonsTotalEl.textContent = "\u20B90";
    subtotalEl.textContent = "\u20B90";
    return;
  }

  let totalBaseCharges = 0;
  let totalAddonCharges = 0;

  container.innerHTML = cart
    .map((entry) => {
      const unitAddon = getAddonUnitTotal(entry.addons);
      const lineBase = entry.basePrice * entry.quantity;
      const lineAddon = unitAddon * entry.quantity;
      const lineTotal = lineBase + lineAddon;

      totalBaseCharges += lineBase;
      totalAddonCharges += lineAddon;

      const addonChipsHTML = entry.addons.length > 0
        ? `
          <div class="cart-addons-list">
            ${entry.addons
              .map(
                (addon) => `
                  <span class="cart-addon-chip">
                    ${addon.name} (+\u20B9${addon.price})
                    <button
                      type="button"
                      onclick="removeAddonFromCartItem('${entry.lineId}', ${addon.id})"
                      title="Remove ${addon.name}"
                      aria-label="Remove ${addon.name}"
                    >&times;</button>
                  </span>
                `
              )
              .join("")}
          </div>
        `
        : "";

      const instructionsAll = [...entry.instructions];
      if (entry.customNote) instructionsAll.push(entry.customNote);

      const instructionsHTML = instructionsAll.length > 0
        ? `<p class="cart-instructions-line">Note: ${instructionsAll.join(", ")}</p>`
        : "";

      return `
        <div class="cart-item-row">
          <img src="${entry.image}" alt="${entry.name}" />
          <div class="cart-item-info">
            <h4>${entry.name}</h4>
            <p class="cart-item-price-meta">
              Base: \u20B9${entry.basePrice} &times; ${entry.quantity} = \u20B9${lineBase}
              ${lineAddon > 0 ? `<br />Add-ons: +\u20B9${unitAddon} &times; ${entry.quantity} = +\u20B9${lineAddon}` : ""}
              <br /><strong>Item Total: \u20B9${lineTotal}</strong>
            </p>
            ${addonChipsHTML}
            ${instructionsHTML}
            <div class="cart-item-actions-row">
              <button
                type="button"
                class="edit-custom-btn"
                onclick="openCustomizeModal(${entry.id}, '${entry.lineId}')"
              >
                Edit Add-ons
              </button>
              <div class="cart-qty-controls">
                <button type="button" class="qty-btn" onclick="updateCartQty('${entry.lineId}', -1)" aria-label="Decrease quantity">-</button>
                <span>${entry.quantity}</span>
                <button type="button" class="qty-btn" onclick="updateCartQty('${entry.lineId}', 1)" aria-label="Increase quantity">+</button>
              </div>
            </div>
          </div>
          <button
            type="button"
            class="cart-remove-btn"
            onclick="removeFromCart('${entry.lineId}')"
            aria-label="Remove ${entry.name}"
          >&times;</button>
        </div>
      `;
    })
    .join("");

  if (baseTotalEl) baseTotalEl.textContent = `\u20B9${totalBaseCharges}`;
  if (addonsTotalEl) addonsTotalEl.textContent = `\u20B9${totalAddonCharges}`;
  subtotalEl.textContent = `\u20B9${totalBaseCharges + totalAddonCharges}`;
}

function initCartDrawer() {
  const openBtn = document.getElementById("open-cart-btn");
  const closeBtn = document.getElementById("close-cart-btn");
  const continueBtn = document.getElementById("continue-shopping-btn");
  const clearBtn = document.getElementById("clear-cart-btn");
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("cart-overlay");

  function openDrawer() {
    if (drawer && overlay) {
      drawer.classList.add("open");
      overlay.classList.add("open");
    }
  }

  function closeDrawer() {
    if (drawer && overlay) {
      drawer.classList.remove("open");
      overlay.classList.remove("open");
    }
  }

  if (openBtn) openBtn.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  if (continueBtn) continueBtn.addEventListener("click", closeDrawer);
  if (overlay) overlay.addEventListener("click", closeDrawer);
  if (clearBtn) clearBtn.addEventListener("click", clearCart);
}

// 5. PHASE 2: INTERACTIVE CUSTOMIZATION MODAL CONTROLLER
const customizeState = {
  item: null,
  editLineId: null,
  quantity: 1,
  selectedAddonIds: new Set(),
  selectedInstructions: new Set(),
  customNote: "",
  showAllAddons: false
};

function openCustomizeModal(itemId, editLineId = null) {
  const item = MENU_ITEMS.find((entry) => entry.id === itemId);
  if (!item || !item.available) {
    showToast("Sorry, this item is currently unavailable.");
    return;
  }

  customizeState.item = item;
  customizeState.editLineId = editLineId;
  customizeState.selectedAddonIds = new Set();
  customizeState.selectedInstructions = new Set();
  customizeState.customNote = "";
  customizeState.quantity = 1;
  customizeState.showAllAddons = false;

  // If editing an existing cart entry, pre-fill its saved customization
  if (editLineId) {
    const existing = getCart().find((entry) => entry.lineId === editLineId);
    if (existing) {
      customizeState.quantity = existing.quantity;
      existing.addons.forEach((a) => customizeState.selectedAddonIds.add(a.id));
      existing.instructions.forEach((inst) => customizeState.selectedInstructions.add(inst));
      customizeState.customNote = existing.customNote || "";
      // Ensure selected non-recommended add-ons remain visible when editing
      const hasOtherAddon = existing.addons.some(
        (a) => !ADDONS.find((def) => def.id === a.id)?.categories.includes(item.category)
      );
      if (hasOtherAddon) customizeState.showAllAddons = true;
    }
  }

  // Populate modal header & details
  const imgEl = document.getElementById("modal-food-image");
  const catEl = document.getElementById("modal-food-category");
  const nameEl = document.getElementById("modal-food-name");
  const baseEl = document.getElementById("modal-food-base-price");
  const descEl = document.getElementById("modal-food-desc");
  const noteInput = document.getElementById("modal-custom-note");

  if (imgEl) {
    imgEl.src = item.image;
    imgEl.alt = item.name;
  }
  if (catEl) catEl.textContent = item.category;
  if (nameEl) nameEl.textContent = item.name;
  if (baseEl) baseEl.textContent = `\u20B9${item.price}`;
  if (descEl) descEl.textContent = item.description;
  if (noteInput) noteInput.value = customizeState.customNote;

  renderModalAddons();
  renderModalInstructions();
  updateModalTotals();

  const modal = document.getElementById("customize-modal");
  const overlay = document.getElementById("customize-overlay");
  if (modal && overlay) {
    modal.classList.add("open");
    overlay.classList.add("open");
  }
}

function closeCustomizeModal() {
  const modal = document.getElementById("customize-modal");
  const overlay = document.getElementById("customize-overlay");
  if (modal && overlay) {
    modal.classList.remove("open");
    overlay.classList.remove("open");
  }
  customizeState.item = null;
  customizeState.editLineId = null;
}

function renderModalAddons() {
  const container = document.getElementById("modal-addons-list");
  const toggleBtn = document.getElementById("toggle-all-addons-btn");
  if (!container || !customizeState.item) return;

  const category = customizeState.item.category;
  const recommended = ADDONS.filter((a) => a.categories.includes(category));
  const listToDisplay =
    customizeState.showAllAddons || recommended.length === 0 ? ADDONS : recommended;

  if (toggleBtn) {
    toggleBtn.textContent = customizeState.showAllAddons
      ? "Show Recommended Only"
      : `Show All ${ADDONS.length} Add-ons`;
    toggleBtn.classList.toggle("hidden", recommended.length === 0);
  }

  container.innerHTML = listToDisplay
    .map((addon) => {
      const isChecked = customizeState.selectedAddonIds.has(addon.id);
      const isRec = addon.categories.includes(category);
      return `
        <label class="addon-option ${isChecked ? "selected" : ""}">
          <span class="addon-left">
            <input
              type="checkbox"
              ${isChecked ? "checked" : ""}
              onchange="toggleModalAddon(${addon.id})"
            />
            <span class="addon-name">
              ${addon.name}
              ${isRec ? '<span class="addon-rec-tag">Popular</span>' : ""}
            </span>
          </span>
          <span class="addon-price">+\u20B9${addon.price}</span>
        </label>
      `;
    })
    .join("");
}

function toggleModalAddon(addonId) {
  if (customizeState.selectedAddonIds.has(addonId)) {
    customizeState.selectedAddonIds.delete(addonId);
  } else {
    customizeState.selectedAddonIds.add(addonId);
  }
  renderModalAddons();
  updateModalTotals();
}

function renderModalInstructions() {
  const container = document.getElementById("modal-instructions-list");
  if (!container) return;

  container.innerHTML = SPECIAL_INSTRUCTIONS.map((label) => {
    const isSelected = customizeState.selectedInstructions.has(label);
    return `
      <button
        type="button"
        class="instruction-chip ${isSelected ? "selected" : ""}"
        onclick="toggleModalInstruction('${label}')"
      >
        ${label}
      </button>
    `;
  }).join("");
}

function toggleModalInstruction(label) {
  if (customizeState.selectedInstructions.has(label)) {
    customizeState.selectedInstructions.delete(label);
  } else {
    customizeState.selectedInstructions.add(label);
  }
  renderModalInstructions();
}

function updateModalTotals() {
  if (!customizeState.item) return;

  const qty = customizeState.quantity;
  const unitBase = customizeState.item.price;
  const selectedAddons = ADDONS.filter((a) => customizeState.selectedAddonIds.has(a.id));
  const unitAddons = getAddonUnitTotal(selectedAddons);

  const baseTotal = unitBase * qty;
  const addonsTotal = unitAddons * qty;
  const grandTotal = baseTotal + addonsTotal;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("modal-qty-value", String(qty));
  setText("bd-qty-1", String(qty));
  setText("bd-qty-2", String(qty));
  setText("bd-unit-base", `\u20B9${unitBase}`);
  setText("bd-unit-addons", `\u20B9${unitAddons}`);
  setText("bd-base-total", `\u20B9${baseTotal}`);
  setText("bd-addons-total", `+\u20B9${addonsTotal}`);
  setText("bd-grand-total", `\u20B9${grandTotal}`);

  const confirmBtn = document.getElementById("modal-confirm-btn");
  if (confirmBtn) {
    const actionLabel = customizeState.editLineId ? "Update Cart" : "Add to Cart";
    confirmBtn.textContent = `${actionLabel} \u2022 \u20B9${grandTotal}`;
  }
}

function confirmCustomization() {
  if (!customizeState.item) return;

  const item = customizeState.item;
  const selectedAddons = ADDONS.filter((a) => customizeState.selectedAddonIds.has(a.id))
    .map((a) => ({ id: a.id, name: a.name, price: a.price }));
  const instructions = [...customizeState.selectedInstructions];
  const noteEl = document.getElementById("modal-custom-note");
  const customNote = noteEl ? noteEl.value.trim() : "";
  const signature = buildCartSignature(item.id, selectedAddons, instructions, customNote);

  const cart = getCart();

  if (customizeState.editLineId) {
    const target = cart.find((entry) => entry.lineId === customizeState.editLineId);
    if (target) {
      target.quantity = customizeState.quantity;
      target.addons = selectedAddons;
      target.instructions = instructions;
      target.customNote = customNote;
      target.signature = signature;
      saveCart(cart);
      closeCustomizeModal();
      showToast(`Updated customization for ${item.name}.`);
      return;
    }
  }

  // Merge only if item + exact add-ons + exact instructions match
  const matchingLine = cart.find((entry) => entry.signature === signature);
  if (matchingLine) {
    matchingLine.quantity += customizeState.quantity;
  } else {
    cart.push({
      lineId: `line-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      signature,
      id: item.id,
      name: item.name,
      category: item.category,
      image: item.image,
      basePrice: item.price,
      quantity: customizeState.quantity,
      addons: selectedAddons,
      instructions,
      customNote
    });
  }

  saveCart(cart);
  closeCustomizeModal();
  const addonSummary = selectedAddons.length > 0 ? ` with ${selectedAddons.length} add-on(s)` : "";
  showToast(`${item.name}${addonSummary} added to cart!`);
}

function initCustomizeModal() {
  const closeBtn = document.getElementById("close-customize-btn");
  const overlay = document.getElementById("customize-overlay");
  const minusBtn = document.getElementById("modal-qty-minus");
  const plusBtn = document.getElementById("modal-qty-plus");
  const toggleAddonsBtn = document.getElementById("toggle-all-addons-btn");
  const resetAddonsBtn = document.getElementById("modal-reset-addons-btn");
  const confirmBtn = document.getElementById("modal-confirm-btn");

  if (closeBtn) closeBtn.addEventListener("click", closeCustomizeModal);
  if (overlay) overlay.addEventListener("click", closeCustomizeModal);

  if (minusBtn) {
    minusBtn.addEventListener("click", () => {
      if (customizeState.quantity > 1) {
        customizeState.quantity -= 1;
        updateModalTotals();
      }
    });
  }

  if (plusBtn) {
    plusBtn.addEventListener("click", () => {
      customizeState.quantity += 1;
      updateModalTotals();
    });
  }

  if (toggleAddonsBtn) {
    toggleAddonsBtn.addEventListener("click", () => {
      customizeState.showAllAddons = !customizeState.showAllAddons;
      renderModalAddons();
    });
  }

  if (resetAddonsBtn) {
    resetAddonsBtn.addEventListener("click", () => {
      customizeState.selectedAddonIds.clear();
      customizeState.selectedInstructions.clear();
      customizeState.customNote = "";
      const noteEl = document.getElementById("modal-custom-note");
      if (noteEl) noteEl.value = "";
      renderModalAddons();
      renderModalInstructions();
      updateModalTotals();
    });
  }

  if (confirmBtn) {
    confirmBtn.addEventListener("click", confirmCustomization);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCustomizeModal();
    }
  });
}

// 6. TOAST NOTIFICATION HELPER
function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2500);
}

// 7. FOOD CARD HTML BUILDER (Opens Phase 2 Customization Modal on Click)
function createFoodCardHTML(item) {
  const qtyInCart = getCartItemCount(item.id);
  const availabilityBadge = item.available
    ? `<span class="badge-available">Available</span>`
    : `<span class="badge-unavailable">Out of Stock</span>`;

  const buttonText = !item.available
    ? "Unavailable"
    : qtyInCart > 0
      ? `Customize (${qtyInCart} in Cart)`
      : "Customize & Add";

  return `
    <article class="food-card ${item.available ? "" : "unavailable"}" data-id="${item.id}">
      <div class="food-img-wrap">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <span class="food-category-pill">${item.category}</span>
        ${availabilityBadge}
      </div>
      <div class="food-body">
        <div class="food-title-row">
          <span class="veg-dot" title="Vegetarian"></span>
          <h3>${item.name}</h3>
        </div>
        <p class="food-desc">${item.description}</p>
        <div class="food-footer">
          <span class="price">\u20B9${item.price}</span>
          <button
            type="button"
            class="add-cart-btn ${qtyInCart > 0 ? "in-cart" : ""}"
            data-item-id="${item.id}"
            onclick="openCustomizeModal(${item.id})"
            ${item.available ? "" : "disabled"}
          >
            ${buttonText}
          </button>
        </div>
      </div>
    </article>
  `;
}

function refreshVisibleAddButtons() {
  document.querySelectorAll(".add-cart-btn[data-item-id]").forEach((btn) => {
    const id = Number(btn.getAttribute("data-item-id"));
    const item = MENU_ITEMS.find((entry) => entry.id === id);
    if (!item || !item.available) return;

    const qty = getCartItemCount(id);
    if (qty > 0) {
      btn.textContent = `Customize (${qty} in Cart)`;
      btn.classList.add("in-cart");
    } else {
      btn.textContent = "Customize & Add";
      btn.classList.remove("in-cart");
    }
  });
}

// 8. HOMEPAGE SPECIALS RENDERER
function renderSpecials() {
  const specialsGrid = document.getElementById("specials-grid");
  if (!specialsGrid) return;

  const featuredItems = MENU_ITEMS.filter((item) => item.featured);
  specialsGrid.innerHTML = featuredItems.map(createFoodCardHTML).join("");
}

// 9. MENU PAGE FILTERING, SEARCHING & SORTING
function initMenuPage() {
  const menuGrid = document.getElementById("menu-grid");
  if (!menuGrid) return; // Exit if we are on index.html

  const searchInput = document.getElementById("menu-search");
  const clearSearchBtn = document.getElementById("clear-search");
  const availabilitySelect = document.getElementById("availability-filter");
  const sortSelect = document.getElementById("sort-select");
  const filterButtons = document.querySelectorAll("#category-filters .filter-btn");
  const emptyState = document.getElementById("empty-state");
  const countPill = document.getElementById("menu-count-pill");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");

  const urlParams = new URLSearchParams(window.location.search);
  let activeCategory = urlParams.get("category") || "All";

  const validCategories = ["All", "Coffee", "Tea", "Fast Food", "Main Course", "Desserts", "Beverages"];
  if (!validCategories.includes(activeCategory)) {
    activeCategory = "All";
  }

  function syncActiveCategoryButton() {
    filterButtons.forEach((btn) => {
      const btnCat = btn.getAttribute("data-category");
      btn.classList.toggle("active", btnCat === activeCategory);
    });
  }

  function renderFilteredMenu() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const availabilityMode = availabilitySelect ? availabilitySelect.value : "all";
    const sortMode = sortSelect ? sortSelect.value : "default";

    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle("hidden", query.length === 0);
    }

    let filtered = MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesAvailability = availabilityMode === "all" || item.available;
      const matchesSearch =
        query === "" ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesAvailability && matchesSearch;
    });

    if (sortMode === "price-asc") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortMode === "price-desc") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortMode === "name-asc") {
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }

    if (countPill) {
      countPill.textContent = `Showing ${filtered.length} of ${MENU_ITEMS.length} items`;
    }

    if (filtered.length === 0) {
      menuGrid.innerHTML = "";
      emptyState.classList.remove("hidden");
    } else {
      emptyState.classList.add("hidden");
      menuGrid.innerHTML = filtered.map(createFoodCardHTML).join("");
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-category");
      syncActiveCategoryButton();
      renderFilteredMenu();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", renderFilteredMenu);
  }
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      renderFilteredMenu();
      searchInput.focus();
    });
  }
  if (availabilitySelect) {
    availabilitySelect.addEventListener("change", renderFilteredMenu);
  }
  if (sortSelect) {
    sortSelect.addEventListener("change", renderFilteredMenu);
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      activeCategory = "All";
      if (searchInput) searchInput.value = "";
      if (availabilitySelect) availabilitySelect.value = "all";
      if (sortSelect) sortSelect.value = "default";
      syncActiveCategoryButton();
      renderFilteredMenu();
    });
  }

  syncActiveCategoryButton();
  renderFilteredMenu();
}

// 10. PHASE 3: SHOPPING CART PAGE & AUTOMATIC BILL CALCULATION
function calculateBillLocal(cart, options) {
  let baseTotal = 0;
  let addonsTotal = 0;

  cart.forEach((entry) => {
    const unitAddons = getAddonUnitTotal(entry.addons);
    baseTotal += entry.basePrice * entry.quantity;
    addonsTotal += unitAddons * entry.quantity;
  });

  baseTotal = Math.round(baseTotal * 100) / 100;
  addonsTotal = Math.round(addonsTotal * 100) / 100;
  const subtotal = Math.round((baseTotal + addonsTotal) * 100) / 100;

  let discount = 0;
  let couponValid = false;
  let couponMessage = "";
  const code = (options.couponCode || "").trim().toUpperCase();

  if (code) {
    const coupon = COUPONS[code];
    if (!coupon) {
      couponMessage = "Invalid coupon code. Try CAFE10, WELCOME50, or STUDENT15.";
    } else if (subtotal < coupon.minSubtotal) {
      couponMessage = `Add \u20B9${Math.ceil(coupon.minSubtotal - subtotal)} more to use ${code} (Min \u20B9${coupon.minSubtotal}).`;
    } else {
      couponValid = true;
      if (coupon.type === "percent") {
        discount = Math.min(subtotal * (coupon.value / 100), coupon.maxDiscount);
      } else {
        discount = Math.min(coupon.value, subtotal);
      }
      discount = Math.round(Math.min(discount, subtotal) * 100) / 100;
      couponMessage = `Coupon ${code} applied! You saved ${formatINR(discount)}.`;
    }
  }

  const taxableAmount = Math.round(Math.max(0, subtotal - discount) * 100) / 100;
  const gstAmount = Math.round(taxableAmount * GST_RATE * 100) / 100;
  const packagingCharges =
    subtotal === 0 || options.packagingMode === "dinein"
      ? 0
      : Math.round(Math.max(0, Number(options.packagingFee || 0)) * 100) / 100;
  const grandTotal = Math.round((taxableAmount + gstAmount + packagingCharges) * 100) / 100;

  return {
    baseTotal,
    addonsTotal,
    subtotal,
    couponCode: couponValid ? code : "",
    couponValid,
    couponMessage,
    discount,
    taxableAmount,
    gstAmount,
    packagingCharges,
    grandTotal
  };
}

function applyBillValuesToDOM(bill) {
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("bill-base-total", formatINR(bill.baseTotal));
  setText("bill-addons-total", `+${formatINR(bill.addonsTotal)}`);
  setText("bill-subtotal", formatINR(bill.subtotal));
  setText("bill-gst", formatINR(bill.gstAmount));
  setText("bill-packaging", formatINR(bill.packagingCharges));
  setText("bill-grand-total", formatINR(bill.grandTotal));

  const discountRow = document.getElementById("bill-discount-row");
  if (discountRow) {
    discountRow.classList.toggle("hidden", bill.discount <= 0);
  }
  setText("bill-coupon-label", bill.couponCode);
  setText("bill-discount", `-${formatINR(bill.discount)}`);

  const feedbackEl = document.getElementById("coupon-feedback");
  const removeCouponBtn = document.getElementById("remove-coupon-btn");
  if (feedbackEl) {
    feedbackEl.textContent = bill.couponMessage;
    feedbackEl.className = "coupon-feedback " + (bill.couponValid ? "success" : bill.couponMessage ? "error" : "");
  }
  if (removeCouponBtn) {
    removeCouponBtn.classList.toggle("hidden", !bill.couponValid);
  }
}

async function syncBillWithFlask(cart, options) {
  const badge = document.getElementById("backend-sync-status");
  if (!badge || cart.length === 0) return;
  if (!window.location.protocol.startsWith("http")) return;

  try {
    const res = await fetch("/api/calculate-bill", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: cart.map((entry) => ({
          id: entry.id,
          quantity: entry.quantity,
          addons: entry.addons.map((a) => ({ id: a.id }))
        })),
        coupon_code: options.couponCode,
        packaging_mode: options.packagingMode,
        packaging_fee: options.packagingFee
      })
    });

    if (!res.ok) return;
    const data = await res.json();
    if (data.success && data.bill) {
      applyBillValuesToDOM({
        baseTotal: data.bill.base_total,
        addonsTotal: data.bill.addons_total,
        subtotal: data.bill.subtotal,
        couponCode: data.bill.coupon_code,
        couponValid: data.bill.coupon_valid,
        couponMessage: data.bill.coupon_message,
        discount: data.bill.discount,
        taxableAmount: data.bill.taxable_amount,
        gstAmount: data.bill.gst_amount,
        packagingCharges: data.bill.packaging_charges,
        grandTotal: data.bill.grand_total
      });
      badge.textContent = "Verified by Flask";
    }
  } catch (err) {
    badge.textContent = "Live JS Calculation";
  }
}

function renderCartPage() {
  const listEl = document.getElementById("cart-page-items");
  const emptyView = document.getElementById("cart-empty-view");
  const populatedView = document.getElementById("cart-populated-view");
  if (!listEl || !emptyView || !populatedView) return;

  const cart = getCart();
  const options = getBillOptions();
  const totalQty = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const countPill = document.getElementById("cart-items-pill");
  const lineCountEl = document.getElementById("cart-line-count");
  if (countPill) countPill.textContent = `${totalQty} item${totalQty === 1 ? "" : "s"} in cart`;
  if (lineCountEl) lineCountEl.textContent = String(cart.length);

  if (cart.length === 0) {
    emptyView.classList.remove("hidden");
    populatedView.classList.add("hidden");
    return;
  }

  emptyView.classList.add("hidden");
  populatedView.classList.remove("hidden");

  listEl.innerHTML = cart
    .map((entry) => {
      const unitAddon = getAddonUnitTotal(entry.addons);
      const lineBase = entry.basePrice * entry.quantity;
      const lineAddon = unitAddon * entry.quantity;
      const lineTotal = lineBase + lineAddon;

      const addonChipsHTML = entry.addons.length > 0
        ? `
          <div class="cart-addons-list">
            ${entry.addons
              .map(
                (addon) => `
                  <span class="cart-addon-chip">
                    ${addon.name} (${formatINR(addon.price)} &times; ${entry.quantity} = ${formatINR(addon.price * entry.quantity)})
                    <button
                      type="button"
                      onclick="removeAddonFromCartItem('${entry.lineId}', ${addon.id})"
                      aria-label="Remove ${addon.name}"
                    >&times;</button>
                  </span>
                `
              )
              .join("")}
          </div>
        `
        : "";

      const instructionsAll = [...entry.instructions];
      if (entry.customNote) instructionsAll.push(entry.customNote);
      const instructionsHTML = instructionsAll.length > 0
        ? `<p class="cart-instructions-line">Special Instructions: ${instructionsAll.join(", ")}</p>`
        : "";

      return `
        <article class="cart-page-item">
          <img class="cart-page-img" src="${entry.image}" alt="${entry.name}" />
          <div class="cart-page-details">
            <div class="cart-page-top">
              <div>
                <span class="cart-page-cat">${entry.category}</span>
                <h3>${entry.name}</h3>
              </div>
              <span class="cart-page-line-total">${formatINR(lineTotal)}</span>
            </div>
            <p class="cart-page-breakdown">
              Base: ${formatINR(entry.basePrice)} &times; ${entry.quantity} = <strong>${formatINR(lineBase)}</strong>
              ${lineAddon > 0 ? ` &bull; Add-ons: +${formatINR(unitAddon)} &times; ${entry.quantity} = <strong>+${formatINR(lineAddon)}</strong>` : ""}
            </p>
            ${addonChipsHTML}
            ${instructionsHTML}
            <div class="cart-page-controls">
              <div class="cart-page-control-left">
                <div class="cart-qty-controls">
                  <button type="button" class="qty-btn" onclick="updateCartQty('${entry.lineId}', -1)" aria-label="Decrease quantity">-</button>
                  <span><strong>${entry.quantity}</strong></span>
                  <button type="button" class="qty-btn" onclick="updateCartQty('${entry.lineId}', 1)" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="edit-custom-btn" onclick="openCustomizeModal(${entry.id}, '${entry.lineId}')">
                  Edit Add-ons
                </button>
              </div>
              <button type="button" class="cart-remove-text-btn" onclick="removeFromCart('${entry.lineId}')">
                Remove Item
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Sync packaging & coupon UI controls with saved options
  const takeawayBtn = document.getElementById("pack-takeaway-btn");
  const dineinBtn = document.getElementById("pack-dinein-btn");
  const packConfigRow = document.getElementById("packaging-config-row");
  const packInput = document.getElementById("packaging-charge-input");
  const packLabel = document.getElementById("pack-takeaway-amount-label");
  const couponInput = document.getElementById("coupon-input");

  if (takeawayBtn) takeawayBtn.classList.toggle("active", options.packagingMode === "takeaway");
  if (dineinBtn) dineinBtn.classList.toggle("active", options.packagingMode === "dinein");
  if (packConfigRow) packConfigRow.classList.toggle("hidden", options.packagingMode === "dinein");
  if (packInput) packInput.value = String(options.packagingFee);
  if (packLabel) packLabel.textContent = String(options.packagingFee);
  if (couponInput && options.couponCode) couponInput.value = options.couponCode;

  const bill = calculateBillLocal(cart, options);
  applyBillValuesToDOM(bill);
  syncBillWithFlask(cart, options);
}

function loadExampleBillDemo() {
  const demoCart = [
    {
      lineId: "demo-cheese-burger",
      signature: "12__[1]__[]__[]",
      id: 12,
      name: "Cheese Burger",
      category: "Fast Food",
      image: "../static/images/cheese-burger.svg",
      basePrice: 140,
      quantity: 2,
      addons: [{ id: 1, name: "Extra Cheese", price: 30 }],
      instructions: [],
      customNote: ""
    },
    {
      lineId: "demo-cold-coffee",
      signature: "4__[7]__[]__[]",
      id: 4,
      name: "Cold Coffee",
      category: "Coffee",
      image: "../static/images/cold-coffee.svg",
      basePrice: 140,
      quantity: 1,
      addons: [{ id: 7, name: "Chocolate Syrup", price: 20 }],
      instructions: [],
      customNote: ""
    },
    {
      lineId: "demo-french-fries",
      signature: "15__[]__[]__[]",
      id: 15,
      name: "French Fries",
      category: "Fast Food",
      image: "../static/images/french-fries.svg",
      basePrice: 80,
      quantity: 1,
      addons: [],
      instructions: [],
      customNote: ""
    }
  ];

  saveBillOptions({ packagingMode: "takeaway", packagingFee: 10, couponCode: "" });
  const couponInput = document.getElementById("coupon-input");
  if (couponInput) couponInput.value = "";
  saveCart(demoCart);
  showToast("Loaded Example Bill: Subtotal \u20B9580, GST \u20B929, Packaging \u20B910 = \u20B9619.");
}

function initCartPage() {
  const listEl = document.getElementById("cart-page-items");
  if (!listEl) return;

  const clearBtn = document.getElementById("cart-clear-all-btn");
  const loadDemoEmptyBtn = document.getElementById("load-example-bill-btn");
  const loadDemoInlineBtn = document.getElementById("load-demo-inline-btn");
  const takeawayBtn = document.getElementById("pack-takeaway-btn");
  const dineinBtn = document.getElementById("pack-dinein-btn");
  const packInput = document.getElementById("packaging-charge-input");
  const couponInput = document.getElementById("coupon-input");
  const applyCouponBtn = document.getElementById("apply-coupon-btn");
  const removeCouponBtn = document.getElementById("remove-coupon-btn");
  const proceedBtn = document.getElementById("proceed-checkout-btn");

  if (clearBtn) clearBtn.addEventListener("click", clearCart);
  if (loadDemoEmptyBtn) loadDemoEmptyBtn.addEventListener("click", loadExampleBillDemo);
  if (loadDemoInlineBtn) loadDemoInlineBtn.addEventListener("click", loadExampleBillDemo);

  if (takeawayBtn) {
    takeawayBtn.addEventListener("click", () => {
      const opts = getBillOptions();
      opts.packagingMode = "takeaway";
      saveBillOptions(opts);
      renderCartPage();
    });
  }

  if (dineinBtn) {
    dineinBtn.addEventListener("click", () => {
      const opts = getBillOptions();
      opts.packagingMode = "dinein";
      saveBillOptions(opts);
      renderCartPage();
    });
  }

  if (packInput) {
    packInput.addEventListener("input", () => {
      const opts = getBillOptions();
      const val = Math.max(0, Math.min(100, Number(packInput.value || 0)));
      opts.packagingFee = val;
      saveBillOptions(opts);
      renderCartPage();
    });
  }

  function applyCouponCode(codeText) {
    const opts = getBillOptions();
    opts.couponCode = (codeText || "").trim().toUpperCase();
    saveBillOptions(opts);
    renderCartPage();
  }

  if (applyCouponBtn && couponInput) {
    applyCouponBtn.addEventListener("click", () => applyCouponCode(couponInput.value));
    couponInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        applyCouponCode(couponInput.value);
      }
    });
  }

  if (removeCouponBtn) {
    removeCouponBtn.addEventListener("click", () => {
      if (couponInput) couponInput.value = "";
      applyCouponCode("");
      showToast("Coupon removed.");
    });
  }

  document.querySelectorAll(".coupon-chip[data-code]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const code = chip.getAttribute("data-code");
      if (couponInput) couponInput.value = code;
      applyCouponCode(code);
    });
  });

  if (proceedBtn) {
    proceedBtn.addEventListener("click", () => {
      window.location.href = "checkout.html";
    });
  }

  renderCartPage();
}

// 11. PHASE 4: CUSTOMER AUTH, DINE-IN TABLE SELECTION & ORDER MANAGEMENT
const AUTH_USER_KEY = "ashirwad_cafe_user";
const LOCAL_USERS_KEY = "ashirwad_cafe_local_users";
const LOCAL_ORDERS_KEY = "ashirwad_cafe_local_orders";

const DEFAULT_TABLES = [
  { id: 1, table_number: "Table 1", capacity: 2, status: "Available" },
  { id: 2, table_number: "Table 2", capacity: 2, status: "Available" },
  { id: 3, table_number: "Table 3", capacity: 4, status: "Available" },
  { id: 4, table_number: "Table 4", capacity: 4, status: "Available" },
  { id: 5, table_number: "Table 5", capacity: 4, status: "Available" },
  { id: 6, table_number: "Table 6", capacity: 6, status: "Available" },
  { id: 7, table_number: "Table 7", capacity: 6, status: "Available" },
  { id: 8, table_number: "Table 8", capacity: 8, status: "Available" }
];

const ORDER_STATUS_FLOW = ["Pending", "Confirmed", "Preparing", "Ready", "Completed"];

function getCurrentUser() {
  try {
    const raw = localStorage.getItem(AUTH_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

function setCurrentUser(user) {
  if (user) {
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(AUTH_USER_KEY);
  }
  renderNavbarAuth();
}

async function hashPasswordLocal(password) {
  if (window.crypto && window.crypto.subtle) {
    const encoded = new TextEncoder().encode("ashirwad-salt:" + password);
    const digest = await window.crypto.subtle.digest("SHA-256", encoded);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  return "sha256-fallback:" + btoa(password);
}

function getLocalUsers() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || "[]");
  } catch (err) {
    return [];
  }
}

function saveLocalUsers(users) {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

function getLocalOrders() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || "[]");
  } catch (err) {
    return [];
  }
}

function saveLocalOrders(orders) {
  localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders));
}

async function logoutUser() {
  if (window.location.protocol.startsWith("http")) {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (err) {
      // Static fallback ignores server call
    }
  }
  setCurrentUser(null);
  showToast("Logged out successfully.");
  if (document.getElementById("checkout-workspace")) {
    initCheckoutPage();
  }
}

function renderNavbarAuth() {
  const container = document.getElementById("nav-auth-area");
  if (!container) return;

  const user = getCurrentUser();
  if (user) {
    const firstName = (user.name || "Customer").split(" ")[0];
    container.innerHTML = `
      <span class="nav-user-pill" title="${user.email}">Hi, ${firstName}</span>
      <button type="button" class="nav-logout-btn" id="nav-logout-btn">Logout</button>
    `;
    const btn = document.getElementById("nav-logout-btn");
    if (btn) btn.addEventListener("click", logoutUser);
  } else {
    container.innerHTML = `
      <a href="login.html" class="nav-auth-link">Login</a>
      <a href="register.html" class="nav-auth-link">Register</a>
    `;
  }
}

function showFormFeedback(el, message, isError) {
  if (!el) return;
  el.textContent = message;
  el.className = "form-feedback " + (isError ? "error" : "success");
  el.classList.remove("hidden");
}

function initRegisterPage() {
  const form = document.getElementById("register-form");
  if (!form) return;

  const nextParam = new URLSearchParams(window.location.search).get("next") || "checkout.html";
  const toLogin = document.getElementById("to-login-link");
  if (toLogin) toLogin.href = `login.html?next=${encodeURIComponent(nextParam)}`;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const feedback = document.getElementById("register-feedback");
    const name = document.getElementById("reg-name").value.trim();
    const mobile = document.getElementById("reg-mobile").value.trim();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const password = document.getElementById("reg-password").value;
    const confirm = document.getElementById("reg-confirm-password").value;

    if (name.length < 2) {
      showFormFeedback(feedback, "Please enter your full name.", true);
      return;
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      showFormFeedback(feedback, "Please enter a valid 10-digit Indian mobile number.", true);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormFeedback(feedback, "Please enter a valid email address.", true);
      return;
    }
    if (password.length < 6) {
      showFormFeedback(feedback, "Password must be at least 6 characters long.", true);
      return;
    }
    if (password !== confirm) {
      showFormFeedback(feedback, "Passwords do not match.", true);
      return;
    }

    // Try Flask backend first when running on HTTP
    if (window.location.protocol.startsWith("http")) {
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, mobile, email, password })
        });
        if (res.status !== 404 && res.status !== 405 && res.status !== 501) {
          const data = await res.json();
          if (!res.ok || !data.success) {
            showFormFeedback(feedback, data.error || "Registration failed.", true);
            return;
          }
          setCurrentUser(data.user);
          showFormFeedback(feedback, "Registration successful! Redirecting...", false);
          setTimeout(() => { window.location.href = nextParam; }, 700);
          return;
        }
      } catch (err) {
        // Fallback to local static storage if Flask is not running
      }
    }

    // Local static fallback with SHA-256 hashed password
    const users = getLocalUsers();
    if (users.some((u) => u.email === email || u.mobile === mobile)) {
      showFormFeedback(feedback, "An account with this email or mobile already exists.", true);
      return;
    }

    const passwordHash = await hashPasswordLocal(password);
    const newUser = {
      id: Date.now(),
      name,
      mobile,
      email,
      passwordHash,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    saveLocalUsers(users);
    setCurrentUser({ id: newUser.id, name, mobile, email });

    showFormFeedback(feedback, "Account created! Redirecting...", false);
    setTimeout(() => { window.location.href = nextParam; }, 700);
  });
}

function initLoginPage() {
  const form = document.getElementById("login-form");
  if (!form) return;

  const nextParam = new URLSearchParams(window.location.search).get("next") || "checkout.html";
  const toReg = document.getElementById("to-register-link");
  if (toReg) toReg.href = `register.html?next=${encodeURIComponent(nextParam)}`;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const feedback = document.getElementById("login-feedback");
    const identifier = document.getElementById("login-identifier").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    if (!identifier || !password) {
      showFormFeedback(feedback, "Please enter your email/mobile and password.", true);
      return;
    }

    if (window.location.protocol.startsWith("http")) {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ identifier, password })
        });
        if (res.status !== 404 && res.status !== 405 && res.status !== 501) {
          const data = await res.json();
          if (!res.ok || !data.success) {
            showFormFeedback(feedback, data.error || "Invalid login credentials.", true);
            return;
          }
          setCurrentUser(data.user);
          showFormFeedback(feedback, "Login successful! Redirecting...", false);
          setTimeout(() => { window.location.href = nextParam; }, 600);
          return;
        }
      } catch (err) {
        // Fallback to local static storage
      }
    }

    const users = getLocalUsers();
    const passwordHash = await hashPasswordLocal(password);
    const match = users.find(
      (u) => (u.email === identifier || u.mobile === identifier) && u.passwordHash === passwordHash
    );
    if (!match) {
      showFormFeedback(feedback, "Invalid email/mobile or password.", true);
      return;
    }

    setCurrentUser({ id: match.id, name: match.name, mobile: match.mobile, email: match.email });
    showFormFeedback(feedback, "Login successful! Redirecting...", false);
    setTimeout(() => { window.location.href = nextParam; }, 600);
  });
}

// Checkout, Payment & Order Management State
const checkoutState = {
  orderType: "dinein",
  selectedTableId: null,
  paymentMethod: "Cash",
  tables: [...DEFAULT_TABLES],
  activeGatewaySession: null,
  lastConfirmedOrderId: null
};

function getInvoiceUrl(orderId) {
  const isTemplateFolderNeeded = window.location.pathname.includes("/frontend/");
  const base = isTemplateFolderNeeded ? "../templates/invoice.html" : "invoice.html";
  return `${base}?order_id=${encodeURIComponent(orderId)}`;
}

function generateUniqueInvoiceNumber() {
  const now = new Date();
  const datePart =
    String(now.getFullYear()) +
    String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0");
  const randPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `INV-${datePart}-${randPart}`;
}

async function computeLocalHmacToken(orderId, gwOrderId, gwPayId) {
  return hashPasswordLocal(`${orderId}|${gwOrderId}|${gwPayId}|test-secret`);
}

function openGatewayModal(sessionData) {
  checkoutState.activeGatewaySession = sessionData;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText("gw-order-id", sessionData.order_id);
  setText("gw-invoice-no", sessionData.invoice_number);
  setText("gw-method", sessionData.payment_method);
  setText("gw-token", sessionData.gateway_order_id);
  setText("gw-amount", formatINR(sessionData.amount));

  const upiBox = document.getElementById("gw-upi-box");
  if (upiBox) upiBox.classList.toggle("hidden", sessionData.payment_method !== "UPI");

  const modal = document.getElementById("gateway-modal");
  const overlay = document.getElementById("gateway-overlay");
  if (modal && overlay) {
    modal.classList.add("open");
    overlay.classList.add("open");
  }
}

function closeGatewayModal() {
  const modal = document.getElementById("gateway-modal");
  const overlay = document.getElementById("gateway-overlay");
  if (modal && overlay) {
    modal.classList.remove("open");
    overlay.classList.remove("open");
  }
}

function showOrderConfirmationBanner(order) {
  checkoutState.lastConfirmedOrderId = order.order_id;
  const confirmCard = document.getElementById("order-confirmation-card");
  const confirmId = document.getElementById("confirm-order-id");
  const confirmSummary = document.getElementById("confirm-order-summary");
  const invBtn = document.getElementById("confirm-view-invoice-btn");

  if (confirmCard && confirmId && confirmSummary) {
    confirmId.textContent = order.order_id;
    const typeInfo =
      order.order_type === "dinein"
        ? `Dine-In (${order.table_number || "Table"})`
        : "Takeaway";
    const invText = order.invoice_number ? `Invoice: ${order.invoice_number} • ` : "";
    const payText = order.payment_method
      ? `Payment: ${order.payment_method} (${order.payment_status || "Pending"})`
      : `Order Status: ${order.status}`;
    confirmSummary.textContent = `${invText}${typeInfo} • Total: ${formatINR(order.grand_total)} • ${payText}`;
    confirmCard.classList.remove("hidden");
  }

  if (invBtn) {
    invBtn.classList.remove("hidden");
    invBtn.onclick = () => {
      window.location.href = getInvoiceUrl(order.order_id);
    };
  }
}

async function verifyGatewayTestPayment(shouldSucceed) {
  const sess = checkoutState.activeGatewaySession;
  if (!sess) return;

  const upiInput = document.getElementById("gw-upi-id");
  const upiRef = sess.payment_method === "UPI" && upiInput ? upiInput.value.trim() : "";

  if (shouldSucceed && sess.payment_method === "UPI" && !upiRef.includes("@")) {
    showToast("Please enter a valid UPI ID (e.g., name@upi).");
    return;
  }

  const gwPayId = shouldSucceed ? `pay_test_${Date.now().toString(36).toUpperCase()}` : "";

  if (window.location.protocol.startsWith("http") && !sess.isLocalOnly) {
    try {
      const res = await fetch("/api/payments/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          order_id: sess.order_id,
          gateway_order_id: sess.gateway_order_id,
          gateway_payment_id: gwPayId,
          gateway_signature: shouldSucceed ? sess.gateway_signature : "INVALID_FAILED_TXN",
          transaction_ref: upiRef,
          simulate_success: shouldSucceed
        })
      });
      const data = await res.json();
      closeGatewayModal();

      if (data.success && data.payment) {
        showToast("Gateway verified! Payment marked Paid.");
        showOrderConfirmationBanner({
          ...sess.orderSnapshot,
          invoice_number: data.payment.invoice_number,
          payment_method: data.payment.payment_method,
          payment_status: data.payment.payment_status,
          status: data.order_status || "Confirmed"
        });
      } else {
        showToast(data.error || "Payment failed. You can retry from Order History.");
      }
      await renderOrderHistory();
      return;
    } catch (err) {
      // Static fallback below
    }
  }

  // Local static mode verification using Web Crypto digest check
  const orders = getLocalOrders();
  const target = orders.find((o) => o.order_id === sess.order_id);
  if (target) {
    if (shouldSucceed) {
      const expected = await computeLocalHmacToken(sess.order_id, sess.gateway_order_id, gwPayId);
      if (expected) {
        target.payment_status = "Paid";
        target.status = "Confirmed";
        target.gateway_payment_id = gwPayId;
        target.transaction_ref = upiRef;
        target.paid_at = new Date().toLocaleString("en-IN");
        showToast("Test Gateway verified! Payment Paid.");
      }
    } else {
      target.payment_status = "Failed";
      showToast("Payment marked Failed. You can retry anytime.");
    }
    saveLocalOrders(orders);
    showOrderConfirmationBanner(target);
  }
  closeGatewayModal();
  await renderOrderHistory();
}

async function retryOrderPayment(orderId, method) {
  const user = getCurrentUser();
  if (!user) return;

  if (window.location.protocol.startsWith("http")) {
    try {
      const res = await fetch("/api/payments/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order_id: orderId, payment_method: method, email: user.email })
      });
      if (res.status !== 404 && res.status !== 405 && res.status !== 501) {
        const data = await res.json();
        if (res.ok && data.success) {
          openGatewayModal({
            ...data.gateway,
            orderSnapshot: data.order,
            isLocalOnly: false
          });
          return;
        }
      }
    } catch (err) {
      // Static fallback below
    }
  }

  const target = getLocalOrders().find((o) => o.order_id === orderId);
  if (!target) return;
  const gwOrderId = `gw_ord_${Date.now().toString(36).toUpperCase()}`;
  openGatewayModal({
    order_id: target.order_id,
    invoice_number: target.invoice_number,
    payment_method: method,
    gateway_order_id: gwOrderId,
    gateway_signature: await computeLocalHmacToken(target.order_id, gwOrderId, "pending"),
    amount: target.grand_total,
    orderSnapshot: target,
    isLocalOnly: true
  });
}

async function loadTablesForCheckout() {
  if (window.location.protocol.startsWith("http")) {
    try {
      const res = await fetch("/api/tables");
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.tables)) {
          checkoutState.tables = data.tables;
        }
      }
    } catch (err) {
      checkoutState.tables = [...DEFAULT_TABLES];
    }
  }
  renderTablesGrid();
}

function renderTablesGrid() {
  const grid = document.getElementById("tables-grid");
  const label = document.getElementById("selected-table-label");
  if (!grid) return;

  grid.innerHTML = checkoutState.tables
    .map((tbl) => {
      const isAvailable = tbl.status === "Available";
      const isSelected = checkoutState.selectedTableId === tbl.id;
      return `
        <button
          type="button"
          class="table-tile ${isSelected ? "selected" : ""}"
          ${isAvailable ? "" : "disabled"}
          onclick="selectCafeTable(${tbl.id})"
        >
          <strong>${tbl.table_number}</strong>
          <span>${tbl.capacity} Seats &bull; ${tbl.status}</span>
        </button>
      `;
    })
    .join("");

  if (label) {
    const selected = checkoutState.tables.find((t) => t.id === checkoutState.selectedTableId);
    label.textContent = selected ? `Selected: ${selected.table_number} (${selected.capacity} Seats)` : "No table selected";
  }
}

function selectCafeTable(tableId) {
  checkoutState.selectedTableId = tableId;
  renderTablesGrid();
}

function renderCheckoutSummary() {
  const cart = getCart();
  const options = getBillOptions();
  options.packagingMode = checkoutState.orderType;

  const packLabel = document.getElementById("checkout-pack-fee-label");
  if (packLabel) packLabel.textContent = String(options.packagingFee);

  const formWrap = document.getElementById("checkout-order-form-wrap");
  const emptyBox = document.getElementById("checkout-empty-cart-box");
  if (!formWrap || !emptyBox) return;

  if (cart.length === 0) {
    formWrap.classList.add("hidden");
    emptyBox.classList.remove("hidden");
    return;
  }

  formWrap.classList.remove("hidden");
  emptyBox.classList.add("hidden");

  const miniList = document.getElementById("checkout-items-mini");
  if (miniList) {
    miniList.innerHTML = cart
      .map((entry) => {
        const unitAddon = getAddonUnitTotal(entry.addons);
        const lineTotal = (entry.basePrice + unitAddon) * entry.quantity;
        const addonsText = entry.addons.map((a) => a.name).join(", ");
        return `
          <div class="checkout-mini-row">
            <div>
              <strong>${entry.name} &times; ${entry.quantity}</strong>
              ${addonsText ? `<small>+ ${addonsText}</small>` : ""}
            </div>
            <strong>${formatINR(lineTotal)}</strong>
          </div>
        `;
      })
      .join("");
  }

  const bill = calculateBillLocal(cart, options);
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText("co-base-total", formatINR(bill.baseTotal));
  setText("co-addons-total", `+${formatINR(bill.addonsTotal)}`);
  setText("co-subtotal", formatINR(bill.subtotal));
  setText("co-gst", formatINR(bill.gstAmount));
  setText("co-packaging", formatINR(bill.packagingCharges));
  setText("co-grand-total", formatINR(bill.grandTotal));

  const discRow = document.getElementById("co-discount-row");
  if (discRow) discRow.classList.toggle("hidden", bill.discount <= 0);
  setText("co-coupon-code", bill.couponCode);
  setText("co-discount", `-${formatINR(bill.discount)}`);
}

function generateUniqueOrderId() {
  const now = new Date();
  const datePart =
    String(now.getFullYear()) +
    String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0");
  const randPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ORD-${datePart}-${randPart}`;
}

async function placeCustomerOrder() {
  const user = getCurrentUser();
  const errEl = document.getElementById("checkout-error-msg");
  const cart = getCart();

  if (!user) {
    showFormFeedback(errEl, "Please login before placing an order.", true);
    return;
  }
  if (cart.length === 0) {
    showFormFeedback(errEl, "Your cart is empty.", true);
    return;
  }
  if (checkoutState.orderType === "dinein" && !checkoutState.selectedTableId) {
    showFormFeedback(errEl, "Please select a table for your Dine-In order.", true);
    return;
  }
  if (errEl) errEl.classList.add("hidden");

  const options = getBillOptions();
  options.packagingMode = checkoutState.orderType;
  const noteInput = document.getElementById("checkout-order-note");
  const orderNote = noteInput ? noteInput.value.trim() : "";

  let createdOrder = null;

  if (window.location.protocol.startsWith("http")) {
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user,
          order_type: checkoutState.orderType,
          table_id: checkoutState.selectedTableId,
          order_note: orderNote,
          coupon_code: options.couponCode,
          packaging_fee: options.packagingFee,
          items: cart.map((entry) => ({
            id: entry.id,
            quantity: entry.quantity,
            addons: entry.addons.map((a) => ({ id: a.id })),
            instructions: entry.instructions,
            custom_note: entry.customNote
          }))
        })
      });
      if (res.status !== 404 && res.status !== 405 && res.status !== 501) {
        const data = await res.json();
        if (!res.ok || !data.success) {
          showFormFeedback(errEl, data.error || "Could not place order.", true);
          return;
        }
        createdOrder = data.order;
      }
    } catch (err) {
      // Fallback to local static storage if Flask is not running
    }
  }

  if (!createdOrder) {
    const bill = calculateBillLocal(cart, options);
    const selectedTable = checkoutState.tables.find((t) => t.id === checkoutState.selectedTableId);
    createdOrder = {
      order_id: generateUniqueOrderId(),
      user_email: user.email,
      customer_name: user.name,
      customer_mobile: user.mobile,
      order_type: checkoutState.orderType,
      table_number: checkoutState.orderType === "dinein" && selectedTable ? selectedTable.table_number : null,
      order_note: orderNote,
      status: "Pending",
      subtotal: bill.subtotal,
      discount: bill.discount,
      gst_amount: bill.gstAmount,
      packaging_charges: bill.packagingCharges,
      grand_total: bill.grandTotal,
      created_at: new Date().toLocaleString("en-IN"),
      items: cart.map((entry) => ({
        name: entry.name,
        quantity: entry.quantity,
        base_price: entry.basePrice,
        addons: entry.addons,
        instructions: entry.instructions,
        custom_note: entry.customNote
      }))
    };

    const existingOrders = getLocalOrders();
    existingOrders.unshift(createdOrder);
    saveLocalOrders(existingOrders);
  }

  // Clear cart after order creation
  saveCart([]);
  saveBillOptions({ packagingMode: checkoutState.orderType, packagingFee: options.packagingFee, couponCode: "" });
  renderCheckoutSummary();

  // Phase 5: Initiate Payment & Invoice Generation
  const payMethod = checkoutState.paymentMethod || "Cash";
  let initiatedOnServer = false;

  if (window.location.protocol.startsWith("http")) {
    try {
      const payRes = await fetch("/api/payments/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          order_id: createdOrder.order_id,
          payment_method: payMethod,
          email: user.email
        })
      });
      if (payRes.status !== 404 && payRes.status !== 405 && payRes.status !== 501) {
        const payData = await payRes.json();
        if (payRes.ok && payData.success) {
          initiatedOnServer = true;
          createdOrder.invoice_number = payData.payment.invoice_number;
          createdOrder.payment_method = payData.payment.payment_method;
          createdOrder.payment_status = payData.payment.payment_status;

          showOrderConfirmationBanner(createdOrder);
          await renderOrderHistory();

          if (payMethod === "Cash") {
            showToast(`Order ${createdOrder.order_id} placed! Invoice ${createdOrder.invoice_number} ready.`);
          } else {
            openGatewayModal({
              ...payData.gateway,
              orderSnapshot: createdOrder,
              isLocalOnly: false
            });
          }
          return;
        }
      }
    } catch (err) {
      initiatedOnServer = false;
    }
  }

  if (!initiatedOnServer) {
    const orders = getLocalOrders();
    const localTarget = orders.find((o) => o.order_id === createdOrder.order_id);
    const invNo = generateUniqueInvoiceNumber();
    if (localTarget) {
      localTarget.invoice_number = invNo;
      localTarget.payment_method = payMethod;
      localTarget.payment_status = "Pending";
      saveLocalOrders(orders);
    }
    createdOrder.invoice_number = invNo;
    createdOrder.payment_method = payMethod;
    createdOrder.payment_status = "Pending";

    showOrderConfirmationBanner(createdOrder);
    await renderOrderHistory();

    if (payMethod === "Cash") {
      showToast(`Order ${createdOrder.order_id} placed! Invoice ${invNo} ready.`);
    } else {
      const gwOrderId = `gw_ord_${Date.now().toString(36).toUpperCase()}`;
      openGatewayModal({
        order_id: createdOrder.order_id,
        invoice_number: invNo,
        payment_method: payMethod,
        gateway_order_id: gwOrderId,
        gateway_signature: await computeLocalHmacToken(createdOrder.order_id, gwOrderId, "pending"),
        amount: createdOrder.grand_total,
        orderSnapshot: createdOrder,
        isLocalOnly: true
      });
    }
  }
}

async function cancelCustomerOrder(orderId) {
  const user = getCurrentUser();
  if (!user) return;

  if (window.location.protocol.startsWith("http")) {
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}/cancel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email })
      });
      if (res.status !== 404 && res.status !== 405 && res.status !== 501) {
        const data = await res.json();
        if (!res.ok || !data.success) {
          showToast(data.error || "Unable to cancel order.");
          return;
        }
        showToast(`Order ${orderId} cancelled.`);
        await renderOrderHistory();
        return;
      }
    } catch (err) {
      // Static fallback below
    }
  }

  const orders = getLocalOrders();
  const target = orders.find((o) => o.order_id === orderId && o.user_email === user.email);
  if (target && target.status === "Pending") {
    target.status = "Cancelled";
    saveLocalOrders(orders);
    showToast(`Order ${orderId} cancelled.`);
    await renderOrderHistory();
  }
}

async function renderOrderHistory() {
  const listEl = document.getElementById("order-history-list");
  const user = getCurrentUser();
  if (!listEl || !user) return;

  let orders = [];
  let loadedFromServer = false;

  if (window.location.protocol.startsWith("http")) {
    try {
      const res = await fetch(`/api/orders?email=${encodeURIComponent(user.email)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.orders)) {
          orders = data.orders;
          loadedFromServer = true;
        }
      }
    } catch (err) {
      loadedFromServer = false;
    }
  }

  if (!loadedFromServer) {
    orders = getLocalOrders().filter((o) => o.user_email === user.email);
  }

  if (orders.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <p>You haven't placed any orders yet. Place your first order above to track its status here!</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = orders
    .map((order) => {
      const statusSlug = (order.status || "Pending").toLowerCase();
      const currentStepIdx = ORDER_STATUS_FLOW.indexOf(order.status);

      const stepperHTML =
        order.status === "Cancelled"
          ? `<div class="form-feedback error">This order was cancelled.</div>`
          : `
            <div class="order-stepper">
              ${ORDER_STATUS_FLOW.map((step, idx) => {
                const cls =
                  idx < currentStepIdx ? "done" : idx === currentStepIdx ? "current" : "";
                return `<div class="step-pill ${cls}">${step}</div>`;
              }).join("")}
            </div>
          `;

      const itemsSummary = (order.items || [])
        .map((it) => {
          const addons = (it.addons || []).map((a) => a.name).join(", ");
          return `${it.name} &times; ${it.quantity}${addons ? ` (+${addons})` : ""}`;
        })
        .join(" &bull; ");

      const serviceLabel =
        order.order_type === "dinein"
          ? `Dine-In (${order.table_number || "Table"})`
          : "Takeaway";

      const payStatus = order.payment_status || "Pending";
      const payMethod = order.payment_method || "Cash";
      const paySlug = payStatus.toLowerCase();
      const canRetryPay =
        order.status !== "Cancelled" &&
        payStatus !== "Paid" &&
        (payMethod === "UPI" || payMethod === "Online Payment Gateway");

      return `
        <article class="order-history-card">
          <div class="order-card-head">
            <div>
              <h3>Order #${order.order_id}</h3>
              <p class="order-card-meta">
                ${order.created_at} &bull; ${serviceLabel}
                ${order.invoice_number ? ` &bull; Invoice: <strong>${order.invoice_number}</strong>` : ""}
              </p>
            </div>
            <div>
              <span class="status-badge pay-status-${paySlug}">${payMethod}: ${payStatus}</span>
              <span class="status-badge status-${statusSlug}">${order.status}</span>
            </div>
          </div>
          ${stepperHTML}
          <div class="order-items-summary">${itemsSummary}</div>
          <div class="order-card-foot">
            <strong>Grand Total: ${formatINR(order.grand_total)}</strong>
            <div class="order-foot-actions">
              ${canRetryPay ? `<button type="button" class="btn btn-primary btn-sm" onclick="retryOrderPayment('${order.order_id}', '${payMethod}')">Complete ${payMethod} Payment</button>` : ""}
              <a href="${getInvoiceUrl(order.order_id)}" class="btn btn-outline btn-sm">View / Print Invoice</a>
              ${order.status === "Pending" ? `<button type="button" class="btn btn-danger-outline btn-sm" onclick="cancelCustomerOrder('${order.order_id}')">Cancel Order</button>` : ""}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function initCheckoutPage() {
  const authGate = document.getElementById("checkout-auth-gate");
  const workspace = document.getElementById("checkout-workspace");
  const userPill = document.getElementById("checkout-user-pill");
  if (!authGate || !workspace) return;

  const user = getCurrentUser();
  if (!user) {
    authGate.classList.remove("hidden");
    workspace.classList.add("hidden");
    if (userPill) userPill.textContent = "Login Required";
    return;
  }

  authGate.classList.add("hidden");
  workspace.classList.remove("hidden");
  if (userPill) userPill.textContent = `Logged in: ${user.name}`;

  const nameEl = document.getElementById("profile-customer-name");
  const mobileEl = document.getElementById("profile-customer-mobile");
  const emailEl = document.getElementById("profile-customer-email");
  if (nameEl) nameEl.textContent = user.name;
  if (mobileEl) mobileEl.textContent = user.mobile;
  if (emailEl) emailEl.textContent = user.email;

  const logoutBtn = document.getElementById("checkout-logout-btn");
  if (logoutBtn) logoutBtn.onclick = logoutUser;

  const dineinBtn = document.getElementById("order-type-dinein");
  const takeawayBtn = document.getElementById("order-type-takeaway");
  const tableBox = document.getElementById("table-selection-box");

  const savedOpts = getBillOptions();
  checkoutState.orderType = savedOpts.packagingMode || "dinein";

  function syncOrderTypeUI() {
    if (dineinBtn) dineinBtn.classList.toggle("active", checkoutState.orderType === "dinein");
    if (takeawayBtn) takeawayBtn.classList.toggle("active", checkoutState.orderType === "takeaway");
    if (tableBox) tableBox.classList.toggle("hidden", checkoutState.orderType !== "dinein");
    renderCheckoutSummary();
  }

  if (dineinBtn) {
    dineinBtn.onclick = () => {
      checkoutState.orderType = "dinein";
      syncOrderTypeUI();
    };
  }

  if (takeawayBtn) {
    takeawayBtn.onclick = () => {
      checkoutState.orderType = "takeaway";
      syncOrderTypeUI();
    };
  }

  const placeBtn = document.getElementById("place-order-btn");
  if (placeBtn) placeBtn.onclick = placeCustomerOrder;

  const refreshBtn = document.getElementById("refresh-orders-btn");
  if (refreshBtn) refreshBtn.onclick = renderOrderHistory;

  // Phase 5: Payment method cards & Gateway modal bindings
  const payCards = document.querySelectorAll(".payment-method-card[data-payment-method]");
  const payNote = document.getElementById("checkout-pay-note");
  payCards.forEach((card) => {
    card.onclick = () => {
      checkoutState.paymentMethod = card.getAttribute("data-payment-method") || "Cash";
      payCards.forEach((c) => c.classList.toggle("active", c === card));
      if (payNote) {
        payNote.textContent =
          checkoutState.paymentMethod === "Cash"
            ? "Cash orders generate a counter invoice with Pending payment status."
            : `${checkoutState.paymentMethod} opens Safe Test Mode gateway verification before marking Paid.`;
      }
    };
  });

  const gwClose = document.getElementById("close-gateway-btn");
  const gwOverlay = document.getElementById("gateway-overlay");
  const gwSuccess = document.getElementById("gw-success-btn");
  const gwFail = document.getElementById("gw-fail-btn");
  if (gwClose) gwClose.onclick = closeGatewayModal;
  if (gwOverlay) gwOverlay.onclick = closeGatewayModal;
  if (gwSuccess) gwSuccess.onclick = () => verifyGatewayTestPayment(true);
  if (gwFail) gwFail.onclick = () => verifyGatewayTestPayment(false);

  syncOrderTypeUI();
  loadTablesForCheckout();
  renderOrderHistory();
}

// 12. PHASE 6: ADMIN DASHBOARD & CAFE MANAGEMENT
const ADMIN_SESSION_KEY = "ashirwad_cafe_admin_session";
const LOCAL_INVENTORY_KEY = "ashirwad_cafe_local_inventory";

const adminState = {
  authenticated: false,
  admin: null,
  dashboard: null,
  reportPeriod: "daily",
  orders: [],
  foods: [],
  categories: [],
  addons: [],
  tables: [],
  inventory: [],
  customers: []
};

async function loadLiveCatalogFromBackend() {
  if (!window.location.protocol.startsWith("http")) return;
  try {
    const [menuRes, addonRes] = await Promise.all([fetch("/api/menu"), fetch("/api/addons")]);
    if (menuRes.ok) {
      const mData = await menuRes.json();
      if (mData.success && Array.isArray(mData.items)) {
        MENU_ITEMS.splice(0, MENU_ITEMS.length, ...mData.items);
      }
      const filterBar = document.getElementById("category-filters");
      if (filterBar && mData.categories) {
        const existingBtns = new Set(
          Array.from(filterBar.querySelectorAll(".filter-btn")).map((b) => b.getAttribute("data-category"))
        );
        mData.categories.forEach((cat) => {
          if (!existingBtns.has(cat.name)) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "filter-btn";
            btn.setAttribute("data-category", cat.name);
            btn.textContent = cat.name;
            filterBar.appendChild(btn);
          }
        });
      }
    }
    if (addonRes.ok) {
      const aData = await addonRes.json();
      if (aData.success && Array.isArray(aData.addons)) {
        ADDONS.splice(0, ADDONS.length, ...aData.addons);
      }
    }
  } catch (err) {
    // Keep built-in defaults when running statically
  }
}

function drawSalesChart(series) {
  const canvas = document.getElementById("sales-chart-canvas");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const items = series && series.length ? series : [{ label: "Today", revenue: 0 }];
  const maxVal = Math.max(100, ...items.map((d) => Number(d.revenue || 0)));
  const padLeft = 48;
  const padBottom = 30;
  const padTop = 20;
  const chartW = w - padLeft - 20;
  const chartH = h - padTop - padBottom;
  const barW = Math.min(44, Math.floor(chartW / items.length) - 14);

  // Baseline axis
  ctx.strokeStyle = "#d9c8b8";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padLeft, padTop + chartH);
  ctx.lineTo(w - 12, padTop + chartH);
  ctx.stroke();

  items.forEach((d, idx) => {
    const val = Number(d.revenue || 0);
    const barH = Math.round((val / maxVal) * chartH);
    const step = chartW / items.length;
    const x = padLeft + idx * step + (step - barW) / 2;
    const y = padTop + chartH - barH;

    ctx.fillStyle = "#c87d32";
    ctx.fillRect(x, y, barW, barH);

    ctx.fillStyle = "#2c1a12";
    ctx.font = "11px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(d.label, x + barW / 2, padTop + chartH + 16);
    if (val > 0) {
      ctx.fillText(`\u20B9${Math.round(val)}`, x + barW / 2, Math.max(12, y - 5));
    }
  });
}

function renderAdminReportSummary() {
  const strip = document.getElementById("report-summary-strip");
  if (!strip || !adminState.dashboard) return;
  const r = adminState.dashboard.reports[adminState.reportPeriod] || { count: 0, revenue: 0 };
  const labelMap = { daily: "Today", weekly: "Last 7 Days", monthly: "This Month" };
  strip.innerHTML = `
    <span><strong>Period:</strong> ${labelMap[adminState.reportPeriod]}</span>
    <span><strong>Orders:</strong> ${r.count}</span>
    <span><strong>Revenue:</strong> ${formatINR(r.revenue)}</span>
  `;
}

function renderAdminDashboardSection() {
  if (!adminState.dashboard) return;
  const s = adminState.dashboard.stats;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText("kpi-total-orders", String(s.total_orders));
  setText("kpi-today-sales", formatINR(s.today_sales));
  setText("kpi-monthly-revenue", formatINR(s.monthly_revenue));
  setText("kpi-total-customers", String(s.total_customers));
  setText("kpi-pending-orders", String(s.pending_orders));
  setText("kpi-completed-orders", String(s.completed_orders));

  renderAdminReportSummary();
  drawSalesChart(adminState.dashboard.chart_series);

  const bestEl = document.getElementById("best-selling-list");
  if (bestEl) {
    const list = adminState.dashboard.best_selling || [];
    bestEl.innerHTML = list.length === 0
      ? `<p class="section-hint">No completed or active orders yet.</p>`
      : list
          .map(
            (b, i) => `
              <div class="best-item-row">
                <span><strong>#${i + 1} ${b.item_name}</strong> (${b.units_sold} sold)</span>
                <strong>${formatINR(b.revenue)}</strong>
              </div>
            `
          )
          .join("");
  }
}

function renderAdminOrdersSection() {
  const tbody = document.getElementById("admin-orders-tbody");
  const filterSel = document.getElementById("admin-order-filter");
  if (!tbody) return;

  const filterVal = filterSel ? filterSel.value : "All";
  const rows = adminState.orders.filter((o) => filterVal === "All" || o.status === filterVal);

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7">No orders found for this filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows
    .map((o) => {
      const service = o.order_type === "dinein" ? `Dine-In (${o.table_number || "-"})` : "Takeaway";
      const paySlug = (o.payment_status || "Pending").toLowerCase();
      const canMarkPaid = o.payment_status !== "Paid" && o.status !== "Cancelled";
      return `
        <tr>
          <td><strong>${o.order_id}</strong><br /><small>${o.created_at}</small></td>
          <td>${o.customer_name}<br /><small>${o.customer_mobile}</small></td>
          <td>${service}</td>
          <td><strong>${formatINR(o.grand_total)}</strong></td>
          <td>
            <span class="status-badge pay-status-${paySlug}">${o.payment_method}: ${o.payment_status}</span>
            ${canMarkPaid ? `<br /><button type="button" class="text-toggle-btn" onclick="adminMarkOrderPaid('${o.order_id}')">Mark Paid</button>` : ""}
          </td>
          <td>
            <select class="admin-select" onchange="adminUpdateOrderStatus('${o.order_id}', this.value)">
              ${["Pending", "Confirmed", "Preparing", "Ready", "Completed", "Cancelled"]
                .map((st) => `<option value="${st}" ${o.status === st ? "selected" : ""}>${st}</option>`)
                .join("")}
            </select>
          </td>
          <td class="admin-row-actions">
            <button type="button" class="btn btn-outline btn-sm" onclick="adminViewOrderDetails('${o.order_id}')">Details</button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function adminViewOrderDetails(orderId) {
  const order = adminState.orders.find((o) => o.order_id === orderId);
  if (!order) return;
  const title = document.getElementById("adm-ord-title");
  const body = document.getElementById("adm-ord-body");
  if (!title || !body) return;

  title.textContent = `Order #${order.order_id}`;
  body.innerHTML = `
    <p><strong>Customer:</strong> ${order.customer_name} (${order.customer_mobile})</p>
    <p><strong>Service:</strong> ${order.order_type === "dinein" ? "Dine-In " + (order.table_number || "") : "Takeaway"}</p>
    <p><strong>Invoice:</strong> ${order.invoice_number || "-"} &bull; <strong>Payment:</strong> ${order.payment_method} (${order.payment_status})</p>
    ${order.order_note ? `<p><strong>Order Note:</strong> ${order.order_note}</p>` : ""}
    <div class="customize-section">
      <h4>Ordered Items</h4>
      ${(order.items || [])
        .map((it) => {
          const addons = (it.addons || []).map((a) => `${a.name} (+${formatINR(a.price)})`).join(", ");
          return `<p>&bull; <strong>${it.name} &times; ${it.quantity}</strong>${addons ? ` — Add-ons: ${addons}` : ""}</p>`;
        })
        .join("")}
    </div>
    <p><strong>Grand Total:</strong> ${formatINR(order.grand_total)}</p>
  `;

  document.getElementById("admin-order-modal").classList.add("open");
  document.getElementById("admin-order-overlay").classList.add("open");
}

function renderAdminFoodsSection() {
  const tbody = document.getElementById("admin-foods-tbody");
  const catSel = document.getElementById("food-category");
  const catList = document.getElementById("admin-categories-list");

  if (catSel) {
    catSel.innerHTML = adminState.categories
      .map((c) => `<option value="${c.category_name}">${c.category_name}</option>`)
      .join("");
  }
  if (catList) {
    catList.innerHTML = adminState.categories
      .map((c) => `<span class="cart-addon-chip">${c.category_name}</span>`)
      .join("");
  }
  if (!tbody) return;

  tbody.innerHTML = adminState.foods
    .map(
      (f) => `
        <tr>
          <td>
            <div class="admin-food-cell">
              <img src="${f.image_url}" alt="${f.item_name}" />
              <div><strong>${f.item_name}</strong></div>
            </div>
          </td>
          <td>${f.category_name}</td>
          <td><strong>${formatINR(f.price)}</strong></td>
          <td>
            <button
              type="button"
              class="status-badge ${f.is_available ? "stock-in" : "stock-out"}"
              onclick="adminToggleFoodAvail(${f.item_id}, ${f.is_available ? "false" : "true"})"
            >
              ${f.is_available ? "Available" : "Disabled"}
            </button>
          </td>
          <td class="admin-row-actions">
            <button type="button" class="btn btn-outline btn-sm" onclick="adminEditFood(${f.item_id})">Edit</button>
            <button type="button" class="btn btn-danger-outline btn-sm" onclick="adminDeleteFood(${f.item_id})">Delete</button>
          </td>
        </tr>
      `
    )
    .join("");
}

function renderAdminAddonsSection() {
  const tbody = document.getElementById("admin-addons-tbody");
  if (!tbody) return;
  tbody.innerHTML = adminState.addons
    .map(
      (a) => `
        <tr>
          <td><strong>${a.addon_name}</strong></td>
          <td>${formatINR(a.price)}</td>
          <td>${a.applicable_categories}</td>
          <td><span class="status-badge ${a.is_available ? "stock-in" : "stock-out"}">${a.is_available ? "Active" : "Disabled"}</span></td>
          <td class="admin-row-actions">
            <button type="button" class="btn btn-outline btn-sm" onclick="adminEditAddon(${a.addon_id})">Edit</button>
            <button type="button" class="btn btn-danger-outline btn-sm" onclick="adminDeleteAddon(${a.addon_id})">Delete</button>
          </td>
        </tr>
      `
    )
    .join("");
}

function renderAdminTablesSection() {
  const grid = document.getElementById("admin-tables-grid");
  if (!grid) return;
  grid.innerHTML = adminState.tables
    .map(
      (t) => `
        <div class="admin-card">
          <strong>${t.table_number}</strong>
          <p class="section-hint">${t.capacity} Seats</p>
          <select class="admin-select" onchange="adminUpdateTableStatus(${t.id}, this.value)">
            ${["Available", "Occupied", "Reserved"]
              .map((st) => `<option value="${st}" ${t.status === st ? "selected" : ""}>${st}</option>`)
              .join("")}
          </select>
        </div>
      `
    )
    .join("");
}

function renderAdminInventorySection() {
  const tbody = document.getElementById("admin-inventory-tbody");
  if (!tbody) return;
  tbody.innerHTML = adminState.inventory
    .map((inv) => {
      const cls =
        inv.availability_status === "In Stock"
          ? "stock-in"
          : inv.availability_status === "Low Stock"
            ? "stock-low"
            : "stock-out";
      return `
        <tr>
          <td><strong>${inv.item_name}</strong></td>
          <td>${inv.stock_qty} ${inv.unit}</td>
          <td>${inv.min_threshold} ${inv.unit}</td>
          <td><span class="status-badge ${cls}">${inv.availability_status}</span></td>
          <td class="admin-row-actions">
            <button type="button" class="btn btn-outline btn-sm" onclick="adminEditInventory(${inv.inventory_id})">Edit</button>
            <button type="button" class="btn btn-danger-outline btn-sm" onclick="adminDeleteInventory(${inv.inventory_id})">Delete</button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderAdminCustomersSection() {
  const tbody = document.getElementById("admin-customers-tbody");
  if (!tbody) return;
  if (adminState.customers.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6">No registered customers yet.</td></tr>`;
    return;
  }
  tbody.innerHTML = adminState.customers
    .map(
      (c) => `
        <tr>
          <td>#${c.id}</td>
          <td><strong>${c.full_name}</strong></td>
          <td>${c.mobile_number}</td>
          <td>${c.email}</td>
          <td>${c.total_orders}</td>
          <td><strong>${formatINR(c.total_spent)}</strong></td>
        </tr>
      `
    )
    .join("");
}

async function fetchAllAdminData() {
  if (!window.location.protocol.startsWith("http")) {
    // Static demo mode summary computed from real localStorage orders & users
    const localOrders = getLocalOrders();
    const localUsers = getLocalUsers();
    const validOrders = localOrders.filter((o) => o.status !== "Cancelled");
    const revenue = validOrders.reduce((s, o) => s + Number(o.grand_total || 0), 0);
    adminState.dashboard = {
      stats: {
        total_orders: localOrders.length,
        today_sales: revenue,
        monthly_revenue: revenue,
        total_customers: localUsers.length,
        pending_orders: localOrders.filter((o) => o.status === "Pending").length,
        completed_orders: localOrders.filter((o) => o.status === "Completed").length
      },
      reports: {
        daily: { count: validOrders.length, revenue },
        weekly: { count: validOrders.length, revenue },
        monthly: { count: validOrders.length, revenue }
      },
      chart_series: [{ label: "Today", revenue }],
      best_selling: []
    };
    adminState.orders = localOrders.map((o) => ({ ...o, customer_name: o.customer_name || "Customer", customer_mobile: o.customer_mobile || "-" }));
    adminState.foods = MENU_ITEMS.map((m) => ({
      item_id: m.id, category_name: m.category, item_name: m.name,
      price: m.price, description: m.description, image_url: m.image,
      is_available: m.available ? 1 : 0, is_featured: m.featured ? 1 : 0
    }));
    adminState.categories = ["Coffee", "Tea", "Fast Food", "Main Course", "Desserts", "Beverages"].map((c, i) => ({ category_id: i + 1, category_name: c }));
    adminState.addons = ADDONS.map((a) => ({ addon_id: a.id, addon_name: a.name, price: a.price, applicable_categories: (a.categories || []).join(","), is_available: 1 }));
    adminState.tables = [...DEFAULT_TABLES];
    adminState.inventory = JSON.parse(localStorage.getItem(LOCAL_INVENTORY_KEY) || "[]");
    adminState.customers = localUsers.map((u) => ({ id: u.id, full_name: u.name, mobile_number: u.mobile, email: u.email, total_orders: localOrders.filter((o) => o.user_email === u.email).length, total_spent: localOrders.filter((o) => o.user_email === u.email && o.status !== "Cancelled").reduce((s, o) => s + Number(o.grand_total || 0), 0) }));
  } else {
    const [dRes, oRes, fRes, cRes, aRes, tRes, iRes, uRes] = await Promise.all([
      fetch("/api/admin/dashboard"),
      fetch("/api/admin/orders"),
      fetch("/api/admin/foods"),
      fetch("/api/admin/categories"),
      fetch("/api/admin/addons"),
      fetch("/api/tables"),
      fetch("/api/admin/inventory"),
      fetch("/api/admin/customers")
    ]);
    if (dRes.ok) adminState.dashboard = await dRes.json();
    if (oRes.ok) adminState.orders = (await oRes.json()).orders || [];
    if (fRes.ok) adminState.foods = (await fRes.json()).items || [];
    if (cRes.ok) adminState.categories = (await cRes.json()).categories || [];
    if (aRes.ok) adminState.addons = (await aRes.json()).addons || [];
    if (tRes.ok) adminState.tables = (await tRes.json()).tables || [];
    if (iRes.ok) adminState.inventory = (await iRes.json()).inventory || [];
    if (uRes.ok) adminState.customers = (await uRes.json()).customers || [];
  }

  renderAdminDashboardSection();
  renderAdminOrdersSection();
  renderAdminFoodsSection();
  renderAdminAddonsSection();
  renderAdminTablesSection();
  renderAdminInventorySection();
  renderAdminCustomersSection();
}

async function adminUpdateOrderStatus(orderId, status) {
  if (window.location.protocol.startsWith("http")) {
    await fetch(`/api/admin/orders/${encodeURIComponent(orderId)}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });
  } else {
    const orders = getLocalOrders();
    const o = orders.find((x) => x.order_id === orderId);
    if (o) o.status = status;
    saveLocalOrders(orders);
  }
  showToast(`Order ${orderId} updated to ${status}`);
  await fetchAllAdminData();
}

async function adminMarkOrderPaid(orderId) {
  if (window.location.protocol.startsWith("http")) {
    await fetch(`/api/admin/orders/${encodeURIComponent(orderId)}/mark-paid`, { method: "POST" });
  } else {
    const orders = getLocalOrders();
    const o = orders.find((x) => x.order_id === orderId);
    if (o) {
      o.payment_status = "Paid";
      if (o.status === "Pending") o.status = "Confirmed";
    }
    saveLocalOrders(orders);
  }
  showToast(`Payment marked Paid for ${orderId}`);
  await fetchAllAdminData();
}

async function adminToggleFoodAvail(itemId, available) {
  if (window.location.protocol.startsWith("http")) {
    await fetch(`/api/admin/foods/${itemId}/availability`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ available })
    });
    await fetchAllAdminData();
    showToast("Food availability updated.");
  }
}

function adminEditFood(itemId) {
  const f = adminState.foods.find((x) => x.item_id === itemId);
  if (!f) return;
  document.getElementById("food-edit-id").value = String(f.item_id);
  document.getElementById("food-name").value = f.item_name;
  document.getElementById("food-category").value = f.category_name;
  document.getElementById("food-price").value = String(f.price);
  document.getElementById("food-desc").value = f.description || "";
  document.getElementById("food-image-url").value = f.image_url;
  document.getElementById("food-available").checked = Boolean(f.is_available);
  document.getElementById("food-featured").checked = Boolean(f.is_featured);
  document.getElementById("food-form-title").textContent = `Edit: ${f.item_name}`;
  document.getElementById("food-cancel-edit-btn").classList.remove("hidden");
}

async function adminDeleteFood(itemId) {
  if (window.location.protocol.startsWith("http")) {
    await fetch(`/api/admin/foods/${itemId}`, { method: "DELETE" });
    await fetchAllAdminData();
    showToast("Food item deleted.");
  }
}

function adminEditAddon(addonId) {
  const a = adminState.addons.find((x) => x.addon_id === addonId);
  if (!a) return;
  document.getElementById("addon-edit-id").value = String(a.addon_id);
  document.getElementById("addon-name").value = a.addon_name;
  document.getElementById("addon-price").value = String(a.price);
  document.getElementById("addon-categories").value = a.applicable_categories;
  document.getElementById("addon-cancel-btn").classList.remove("hidden");
}

async function adminDeleteAddon(addonId) {
  if (window.location.protocol.startsWith("http")) {
    await fetch(`/api/admin/addons/${addonId}`, { method: "DELETE" });
    await fetchAllAdminData();
    showToast("Add-on deleted.");
  }
}

async function adminUpdateTableStatus(tableId, status) {
  if (window.location.protocol.startsWith("http")) {
    await fetch(`/api/admin/tables/${tableId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });
    await fetchAllAdminData();
    showToast("Table status updated.");
  }
}

function adminEditInventory(invId) {
  const inv = adminState.inventory.find((x) => x.inventory_id === invId);
  if (!inv) return;
  document.getElementById("inv-edit-id").value = String(inv.inventory_id);
  document.getElementById("inv-item-name").value = inv.item_name;
  document.getElementById("inv-stock-qty").value = String(inv.stock_qty);
  document.getElementById("inv-unit").value = inv.unit;
  document.getElementById("inv-threshold").value = String(inv.min_threshold);
  document.getElementById("inv-cancel-btn").classList.remove("hidden");
}

async function adminDeleteInventory(invId) {
  if (window.location.protocol.startsWith("http")) {
    await fetch(`/api/admin/inventory/${invId}`, { method: "DELETE" });
    await fetchAllAdminData();
    showToast("Stock item removed.");
  }
}

async function initAdminPage() {
  const loginView = document.getElementById("admin-login-view");
  const workspace = document.getElementById("admin-workspace");
  if (!loginView || !workspace) return;

  const userPill = document.getElementById("admin-user-pill");
  const logoutBtn = document.getElementById("admin-logout-btn");

  function showWorkspace(admin) {
    adminState.authenticated = true;
    adminState.admin = admin;
    loginView.classList.add("hidden");
    workspace.classList.remove("hidden");
    if (userPill) {
      userPill.textContent = admin.name || "Admin";
      userPill.classList.remove("hidden");
    }
    if (logoutBtn) logoutBtn.classList.remove("hidden");
    fetchAllAdminData();
  }

  function showLogin() {
    adminState.authenticated = false;
    loginView.classList.remove("hidden");
    workspace.classList.add("hidden");
    if (userPill) userPill.classList.add("hidden");
    if (logoutBtn) logoutBtn.classList.add("hidden");
  }

  // Check existing admin session
  if (window.location.protocol.startsWith("http")) {
    try {
      const meRes = await fetch("/api/admin/me");
      if (meRes.ok) {
        const me = await meRes.json();
        if (me.authenticated) showWorkspace(me.admin);
      }
    } catch (err) {
      // Static mode check below
    }
  } else if (sessionStorage.getItem(ADMIN_SESSION_KEY)) {
    showWorkspace(JSON.parse(sessionStorage.getItem(ADMIN_SESSION_KEY)));
  }

  // Admin Login Form
  const loginForm = document.getElementById("admin-login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("admin-email").value.trim().toLowerCase();
      const password = document.getElementById("admin-password").value;
      const fb = document.getElementById("admin-login-feedback");

      if (window.location.protocol.startsWith("http")) {
        try {
          const res = await fetch("/api/admin/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
          });
          if (res.status !== 404 && res.status !== 405 && res.status !== 501) {
            const data = await res.json();
            if (!res.ok || !data.success) {
              showFormFeedback(fb, data.error || "Invalid admin credentials.", true);
              return;
            }
            showWorkspace(data.admin);
            return;
          }
        } catch (err) {
          // Static fallback
        }
      }

      if (email === "admin@ashirwadcafe.in" && password === "Admin@123") {
        const adm = { name: "Cafe Administrator", email };
        sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(adm));
        showWorkspace(adm);
      } else {
        showFormFeedback(fb, "Invalid admin credentials.", true);
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.onclick = async () => {
      if (window.location.protocol.startsWith("http")) {
        await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
      }
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      showLogin();
      showToast("Admin signed out.");
    };
  }

  // Sidebar Tabs
  document.querySelectorAll(".admin-tab-btn[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      document.querySelectorAll(".admin-tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".admin-tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
    });
  });

  // Report Period Tabs
  document.querySelectorAll(".period-btn[data-period]").forEach((btn) => {
    btn.addEventListener("click", () => {
      adminState.reportPeriod = btn.getAttribute("data-period");
      document.querySelectorAll(".period-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderAdminReportSummary();
    });
  });

  const refreshBtn = document.getElementById("admin-refresh-btn");
  if (refreshBtn) refreshBtn.onclick = fetchAllAdminData;

  const orderFilter = document.getElementById("admin-order-filter");
  if (orderFilter) orderFilter.onchange = renderAdminOrdersSection;

  const closeOrdBtn = document.getElementById("close-admin-order-btn");
  const ordOverlay = document.getElementById("admin-order-overlay");
  const closeOrdModal = () => {
    document.getElementById("admin-order-modal").classList.remove("open");
    document.getElementById("admin-order-overlay").classList.remove("open");
  };
  if (closeOrdBtn) closeOrdBtn.onclick = closeOrdModal;
  if (ordOverlay) ordOverlay.onclick = closeOrdModal;

  // Food Image File Upload
  const fileInput = document.getElementById("food-image-file");
  if (fileInput) {
    fileInput.addEventListener("change", async () => {
      if (!fileInput.files.length || !window.location.protocol.startsWith("http")) return;
      const fd = new FormData();
      fd.append("image", fileInput.files[0]);
      const res = await fetch("/api/admin/upload-image", { method: "POST", body: fd });
      const data = await res.json();
      if (data.success && data.image_url) {
        document.getElementById("food-image-url").value = data.image_url;
        showToast("Image uploaded!");
      }
    });
  }

  // Save / Edit Food
  const foodForm = document.getElementById("admin-food-form");
  const cancelFoodEdit = document.getElementById("food-cancel-edit-btn");
  const resetFoodForm = () => {
    foodForm.reset();
    document.getElementById("food-edit-id").value = "";
    document.getElementById("food-image-url").value = "../static/images/cappuccino.svg";
    document.getElementById("food-form-title").textContent = "Add New Food Item";
    cancelFoodEdit.classList.add("hidden");
  };
  if (cancelFoodEdit) cancelFoodEdit.onclick = resetFoodForm;
  if (foodForm) {
    foodForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = document.getElementById("food-edit-id").value;
      const payload = {
        name: document.getElementById("food-name").value.trim(),
        category: document.getElementById("food-category").value,
        price: Number(document.getElementById("food-price").value),
        description: document.getElementById("food-desc").value.trim(),
        image: document.getElementById("food-image-url").value.trim(),
        available: document.getElementById("food-available").checked,
        featured: document.getElementById("food-featured").checked
      };
      if (window.location.protocol.startsWith("http")) {
        const url = editId ? `/api/admin/foods/${editId}` : "/api/admin/foods";
        const method = editId ? "PUT" : "POST";
        await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        resetFoodForm();
        await fetchAllAdminData();
        showToast("Food item saved!");
      }
    });
  }

  // Add Category
  const catForm = document.getElementById("admin-category-form");
  if (catForm) {
    catForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("new-category-name").value.trim();
      if (!name || !window.location.protocol.startsWith("http")) return;
      await fetch("/api/admin/categories", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name }) });
      catForm.reset();
      await fetchAllAdminData();
      showToast(`Category "${name}" added.`);
    });
  }

  // Save / Edit Addon
  const addonForm = document.getElementById("admin-addon-form");
  const cancelAddonBtn = document.getElementById("addon-cancel-btn");
  if (cancelAddonBtn) {
    cancelAddonBtn.onclick = () => {
      addonForm.reset();
      document.getElementById("addon-edit-id").value = "";
      cancelAddonBtn.classList.add("hidden");
    };
  }
  if (addonForm) {
    addonForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = document.getElementById("addon-edit-id").value;
      const payload = {
        name: document.getElementById("addon-name").value.trim(),
        price: Number(document.getElementById("addon-price").value),
        categories: document.getElementById("addon-categories").value.trim(),
        available: true
      };
      if (window.location.protocol.startsWith("http")) {
        await fetch(editId ? `/api/admin/addons/${editId}` : "/api/admin/addons", {
          method: editId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        addonForm.reset();
        document.getElementById("addon-edit-id").value = "";
        cancelAddonBtn.classList.add("hidden");
        await fetchAllAdminData();
        showToast("Add-on saved!");
      }
    });
  }

  // Add Table
  const tblForm = document.getElementById("admin-table-form");
  if (tblForm) {
    tblForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!window.location.protocol.startsWith("http")) return;
      await fetch("/api/admin/tables", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          table_number: document.getElementById("new-table-name").value.trim(),
          capacity: Number(document.getElementById("new-table-capacity").value)
        })
      });
      tblForm.reset();
      await fetchAllAdminData();
      showToast("Table added!");
    });
  }

  // Save / Edit Inventory
  const invForm = document.getElementById("admin-inventory-form");
  const cancelInvBtn = document.getElementById("inv-cancel-btn");
  if (cancelInvBtn) {
    cancelInvBtn.onclick = () => {
      invForm.reset();
      document.getElementById("inv-edit-id").value = "";
      cancelInvBtn.classList.add("hidden");
    };
  }
  if (invForm) {
    invForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = document.getElementById("inv-edit-id").value;
      const payload = {
        item_name: document.getElementById("inv-item-name").value.trim(),
        stock_qty: Number(document.getElementById("inv-stock-qty").value),
        unit: document.getElementById("inv-unit").value.trim(),
        min_threshold: Number(document.getElementById("inv-threshold").value)
      };
      if (window.location.protocol.startsWith("http")) {
        await fetch(editId ? `/api/admin/inventory/${editId}` : "/api/admin/inventory", {
          method: editId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        invForm.reset();
        document.getElementById("inv-edit-id").value = "";
        cancelInvBtn.classList.add("hidden");
        await fetchAllAdminData();
        showToast("Inventory saved!");
      }
    });
  }
}

// 13. MOBILE NAVBAR TOGGLE
function initMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// 14. INITIALIZE APPLICATION ON PAGE LOAD
document.addEventListener("DOMContentLoaded", async () => {
  initMobileMenu();
  renderNavbarAuth();
  await loadLiveCatalogFromBackend();
  initCartDrawer();
  initCustomizeModal();
  updateCartBadge();
  renderCartDrawer();
  renderSpecials();
  initMenuPage();
  initCartPage();
  initRegisterPage();
  initLoginPage();
  initCheckoutPage();
  initAdminPage();
});
