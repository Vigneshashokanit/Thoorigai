// Thoorigai Product Store (Front-end demo)
// - Product 3D hover + modal 3D tilt
// - Cart + Checkout (demo confirmation)
// - Works on GitHub Pages

const ₹ = (n) => `₹${Math.round(n)}`;

const products = [
  {
    id: "ragi-mix",
    name: "Ragi Health Mix",
    category: "mix",
    kicker: "Healthy Mixes",
    price: 179,
    unit: "250g pack",
    img: "assets/ragi-mix.svg",
    desc: "A simple, comforting drink mix for everyday routine. Smooth taste, easy preparation, and millet-first goodness.",
    benefits: ["Daily energy", "Filling breakfast", "Millet-first"],
    forWhom: ["Students", "Working professionals", "Families"],
    ingredients: ["Ragi (finger millet)", "Jaggery (optional)", "Nuts (optional)", "Cardamom (optional)"],
    how: ["Mix 2 tbsp in warm milk/water", "Stir well and simmer 2–3 mins", "Enjoy morning/evening"],
    quote: "“Tastes clean and feels light. Perfect for busy mornings!”"
  },
  {
    id: "millet-mix",
    name: "Millet Mix Classic",
    category: "mix",
    kicker: "Healthy Mixes",
    price: 199,
    unit: "250g pack",
    img: "assets/millet-mix.svg",
    desc: "A balanced millet blend designed for routine health—easy to prepare and gentle on daily lifestyle.",
    benefits: ["Routine-friendly", "Balanced taste", "Quick prep"],
    forWhom: ["Office goers", "Home makers", "Seniors"],
    ingredients: ["Millet blend (varies)", "Dry fruits (optional)", "Natural flavouring"],
    how: ["Mix 2 tbsp with warm milk/water", "Stir until smooth", "Serve hot or warm"],
    quote: "“I stopped skipping breakfast after this. Very convenient.”"
  },
  {
    id: "multigrain-health-mix",
    name: "Multi-grain Health Mix",
    category: "mix",
    kicker: "Healthy Mixes",
    price: 219,
    unit: "300g pack",
    img: "assets/multigrain-health-mix.svg",
    desc: "For those who want variety in one mix—crafted to support a steady daily routine with a premium feel.",
    benefits: ["Variety blend", "Everyday support", "Great with milk"],
    forWhom: ["Families", "Fitness lifestyle", "Students"],
    ingredients: ["Multi-grains (varies)", "Seeds (optional)", "Natural sweetener (optional)"],
    how: ["Mix 2 tbsp", "Heat 2–3 mins", "Top with nuts (optional)"],
    quote: "“Premium taste. My whole family started using it.”"
  },
  {
    id: "millet-brownie",
    name: "Millet Brownie (Classic)",
    category: "brownie",
    kicker: "Millet Brownies",
    price: 149,
    unit: "1 piece",
    img: "assets/millet-brownie.svg",
    desc: "A brownie that feels indulgent yet mindful—crafted with millet-based approach for a modern snack routine.",
    benefits: ["Snack-friendly", "Guilt-free vibe", "Great with tea"],
    forWhom: ["Chocolate lovers", "Office breaks", "Evening snackers"],
    ingredients: ["Millet flour blend", "Cocoa", "Butter/Alternative", "Sweetener (varies)"],
    how: ["Enjoy as is", "Warm 10 seconds for softness", "Pair with milk/coffee"],
    quote: "“Soft, rich, and not too heavy. Loved it!”"
  },
  {
    id: "millet-cake",
    name: "Millet Cake Slice",
    category: "brownie",
    kicker: "Millet Bakes",
    price: 169,
    unit: "1 slice",
    img: "assets/millet-cake.svg",
    desc: "Soft millet cake slice—made for those who want a premium snack with a clean, satisfying bite.",
    benefits: ["Soft texture", "Premium snack", "Anytime bite"],
    forWhom: ["Kids", "Families", "Travel snack"],
    ingredients: ["Millet flour blend", "Egg/Alternative", "Natural flavour", "Sweetener (varies)"],
    how: ["Serve as snack", "Pair with tea", "Store airtight for freshness"],
    quote: "“Perfect evening snack — especially with tea.”"
  },
  {
    id: "millet-juice",
    name: "Millet Juice (Seasonal)",
    category: "juice",
    kicker: "Millet Juices",
    price: 99,
    unit: "250ml bottle",
    img: "assets/millet-juice.svg",
    desc: "Refreshing seasonal millet drink—light, hydrating and designed for everyday refreshment.",
    benefits: ["Refreshing", "Hydrating", "Light taste"],
    forWhom: ["Summer routine", "After-work refresh", "All ages"],
    ingredients: ["Millet base (varies)", "Natural flavours", "Seasonal fruit (optional)"],
    how: ["Serve chilled", "Shake well before use", "Consume fresh"],
    quote: "“Super refreshing. Loved the light taste.”"
  }
];

const reviews = [
  { name: "Sathya", rating: 5, text: "The millet brownie tastes premium and not too heavy. The 3D preview feature is fun too!", meta: "Verified order • Chennai" },
  { name: "Praveen", rating: 5, text: "Ragi mix is easy to make and perfect for morning routine. Delivery was smooth.", meta: "Verified order • Coimbatore" },
  { name: "Meena", rating: 4, text: "Multi-grain mix feels like a complete option for family. Great taste and quality feel.", meta: "Verified order • Madurai" },
];

const state = {
  cart: {}, // { productId: qty }
  modalProductId: null,
  modalQty: 1,
  reviewIndex: 0,
};

const el = (id) => document.getElementById(id);

const productGrid = el("productGrid");
const searchInput = el("searchInput");
const categorySelect = el("categorySelect");
const cartPanel = el("cartPanel");
const cartItems = el("cartItems");

const cartCount = el("cartCount");
const cartSubtotal = el("cartSubtotal");
const cartDelivery = el("cartDelivery");
const cartTotal = el("cartTotal");
const cartMiniSummary = el("cartMiniSummary");
const mobileCartBar = el("mobileCartBar");
const mobileCartTotal = el("mobileCartTotal");

const productModal = el("productModal");
const checkoutModal = el("checkoutModal");

const tiltCard = el("tiltCard");

// Modal content refs
const modalTitle = el("modalTitle");
const modalCategory = el("modalCategory");
const modalImage = el("modalImage");
const modalDesc = el("modalDesc");
const modalBenefits = el("modalBenefits");
const modalFor = el("modalFor");
const modalIngredients = el("modalIngredients");
const modalHow = el("modalHow");
const modalPrice = el("modalPrice");
const modalUnit = el("modalUnit");
const qtyValue = el("qtyValue");
const modalQuote = el("modalQuote");

function getCategoryLabel(cat){
  if(cat === "mix") return "Healthy Mixes";
  if(cat === "brownie") return "Millet Brownies & Bakes";
  if(cat === "juice") return "Millet Juices";
  return "All";
}

function renderProducts(){
  const q = (searchInput.value || "").trim().toLowerCase();
  const cat = categorySelect.value;

  const filtered = products.filter(p => {
    const matchesQuery = !q || (p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
    const matchesCat = (cat === "all") || (p.category === cat);
    return matchesQuery && matchesCat;
  });

  productGrid.innerHTML = filtered.map(p => `
    <article class="card">
      <div class="card__media">
        <img class="product3d" src="${p.img}" alt="${p.name}" data-open="${p.id}" />
      </div>
      <div class="card__body">
        <div class="kicker">${p.kicker}</div>
        <h3 class="card__title">${p.name}</h3>
        <p class="card__desc">${p.desc}</p>

        <div class="card__row">
          <div>
            <div class="price">${₹(p.price)}</div>
            <div class="tiny">${p.unit}</div>
          </div>
          <button class="btn btn--primary" data-add="${p.id}">Add</button>
        </div>

        <div class="tagRow">
          ${p.benefits.slice(0,3).map(t => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
    </article>
  `).join("");

  // bind events
  productGrid.querySelectorAll("[data-open]").forEach(img => {
    img.addEventListener("click", () => openProductModal(img.getAttribute("data-open")));
  });

  productGrid.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", () => addToCart(btn.getAttribute("data-add"), 1));
  });
}

function addToCart(productId, qty){
  state.cart[productId] = (state.cart[productId] || 0) + qty;
  syncCartUI();
  openCart(); // nice UX
}

function removeFromCart(productId){
  delete state.cart[productId];
  syncCartUI();
}

function setCartQty(productId, qty){
  if(qty <= 0) return removeFromCart(productId);
  state.cart[productId] = qty;
  syncCartUI();
}

function cartItemsArray(){
  return Object.entries(state.cart).map(([id, qty]) => {
    const p = products.find(x => x.id === id);
    return { ...p, qty, lineTotal: p.price * qty };
  });
}

function computeDelivery(subtotal){
  // Example logic: free above 699 else 40
  if(subtotal === 0) return 0;
  return subtotal >= 699 ? 0 : 40;
}

function syncCartUI(){
  const items = cartItemsArray();
  const count = items.reduce((a, b) => a + b.qty, 0);
  const subtotal = items.reduce((a, b) => a + b.lineTotal, 0);
  const delivery = computeDelivery(subtotal);
  const total = subtotal + delivery;

  cartCount.textContent = String(count);
  cartMiniSummary.textContent = `${count} item${count === 1 ? "" : "s"}`;

  cartSubtotal.textContent = ₹(subtotal);
  cartDelivery.textContent = ₹(delivery);
  cartTotal.textContent = ₹(total);

  mobileCartTotal.textContent = ₹(total);
  mobileCartBar.style.display = (count > 0) ? "block" : "";

  cartItems.innerHTML = items.length ? items.map(i => `
    <div class="cartItem">
      <img src="${i.img}" alt="${i.name}" />
      <div>
        <div class="cartItem__title">${i.name}</div>
        <div class="cartItem__meta">${₹(i.price)} • ${i.unit}</div>

        <div class="cartItem__row">
          <div class="qtyInline">
            <button data-dec="${i.id}" aria-label="Decrease quantity">−</button>
            <b>${i.qty}</b>
            <button data-inc="${i.id}" aria-label="Increase quantity">+</button>
          </div>
          <button class="removeBtn" data-rem="${i.id}">Remove</button>
        </div>
      </div>
    </div>
  `).join("") : `<p class="muted">Your cart is empty. Add something healthy ✨</p>`;

  // bind cart events
  cartItems.querySelectorAll("[data-dec]").forEach(b => b.addEventListener("click", () => {
    const id = b.getAttribute("data-dec");
    setCartQty(id, (state.cart[id] || 0) - 1);
  }));
  cartItems.querySelectorAll("[data-inc]").forEach(b => b.addEventListener("click", () => {
    const id = b.getAttribute("data-inc");
    setCartQty(id, (state.cart[id] || 0) + 1);
  }));
  cartItems.querySelectorAll("[data-rem]").forEach(b => b.addEventListener("click", () => {
    removeFromCart(b.getAttribute("data-rem"));
  }));

  // checkout summary
  syncCheckoutSummary();
}

function openCart(){ cartPanel.classList.add("isOpen"); }
function closeCart(){ cartPanel.classList.remove("isOpen"); }

function openProductModal(productId){
  const p = products.find(x => x.id === productId);
  if(!p) return;

  state.modalProductId = productId;
  state.modalQty = 1;
  qtyValue.textContent = "1";

  modalTitle.textContent = p.name;
  modalCategory.textContent = getCategoryLabel(p.category);
  modalImage.src = p.img;
  modalImage.alt = p.name;

  modalDesc.textContent = p.desc;
  modalPrice.textContent = ₹(p.price);
  modalUnit.textContent = p.unit;
  modalQuote.textContent = p.quote;

  modalBenefits.innerHTML = p.benefits.map(x => `<span class="chip">${x}</span>`).join("");
  modalFor.innerHTML = p.forWhom.map(x => `<span class="chip">${x}</span>`).join("");
  modalIngredients.innerHTML = p.ingredients.map(x => `<li>${x}</li>`).join("");
  modalHow.innerHTML = p.how.map(x => `<li>${x}</li>`).join("");

  productModal.classList.add("isOpen");
  productModal.setAttribute("aria-hidden", "false");
  // reset 3d
  tiltCard.classList.remove("isFlipped");
  setTilt(0, 0);
}

function closeProductModal(){
  productModal.classList.remove("isOpen");
  productModal.setAttribute("aria-hidden", "true");
  state.modalProductId = null;
}

function openCheckout(){
  if(cartItemsArray().length === 0){
    alert("Your cart is empty. Please add products first.");
    return;
  }
  checkoutModal.classList.add("isOpen");
  checkoutModal.setAttribute("aria-hidden", "false");
  el("orderResult").hidden = true;
}

function closeCheckout(){
  checkoutModal.classList.remove("isOpen");
  checkoutModal.setAttribute("aria-hidden", "true");
}

function syncCheckoutSummary(){
  const items = cartItemsArray();
  const subtotal = items.reduce((a, b) => a + b.lineTotal, 0);
  const delivery = computeDelivery(subtotal);
  const total = subtotal + delivery;

  el("summaryItems").innerHTML = items.length ? items.map(i => `
    <div class="sumItem">
      <span>${i.name} × ${i.qty}</span>
      <b>${₹(i.lineTotal)}</b>
    </div>
  `).join("") : `<div class="muted">No items</div>`;

  el("sumSubtotal").textContent = ₹(subtotal);
  el("sumDelivery").textContent = ₹(delivery);
  el("sumTotal").textContent = ₹(total);
}

// Reviews carousel
function renderReview(){
  const r = reviews[state.reviewIndex];
  el("reviewCard").innerHTML = `
    <div class="reviewTop">
      <div>
        <div class="reviewName">${r.name}</div>
        <div class="reviewMeta">${"⭐".repeat(r.rating)} <span class="muted">(${r.rating}/5)</span></div>
      </div>
      <div class="reviewMeta">${r.meta}</div>
    </div>
    <p class="reviewText">“${r.text}”</p>
  `;
}

// 3D tilt in modal
function setTilt(rx, ry){
  const inner = tiltCard.querySelector(".tilt__inner");
  inner.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
}

function bindTilt(){
  let active = false;

  const onMove = (clientX, clientY) => {
    const rect = tiltCard.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width;  // 0..1
    const y = (clientY - rect.top) / rect.height;  // 0..1
    const ry = (x - 0.5) * 22; // left/right
    const rx = (0.5 - y) * 18; // up/down
    setTilt(rx, ry);
  };

  tiltCard.addEventListener("mousemove", (e) => {
    if(!active) return;
    onMove(e.clientX, e.clientY);
  });
  tiltCard.addEventListener("mouseenter", () => { active = true; });
  tiltCard.addEventListener("mouseleave", () => { active = false; setTilt(0, 0); });

  // Touch support
  tiltCard.addEventListener("touchstart", () => { active = true; }, {passive:true});
  tiltCard.addEventListener("touchmove", (e) => {
    if(!active) return;
    const t = e.touches[0];
    onMove(t.clientX, t.clientY);
  }, {passive:true});
  tiltCard.addEventListener("touchend", () => { active = false; setTilt(0, 0); });

  // Flip on click
  tiltCard.addEventListener("click", () => tiltCard.classList.toggle("isFlipped"));
  tiltCard.addEventListener("keydown", (e) => {
    if(e.key === "Enter" || e.key === " "){
      e.preventDefault();
      tiltCard.classList.toggle("isFlipped");
    }
  });
}

// Event bindings
function bindUI(){
  // Product filters
  searchInput.addEventListener("input", renderProducts);
  categorySelect.addEventListener("change", renderProducts);

  // Cart open/close
  el("openCart").addEventListener("click", openCart);
  el("closeCart").addEventListener("click", closeCart);
  el("mobileOpenCart").addEventListener("click", openCart);

  // Search icon focuses input
  el("openSearch").addEventListener("click", () => {
    document.querySelector("#shop").scrollIntoView({behavior:"smooth"});
    setTimeout(() => searchInput.focus(), 250);
  });

  // Modal close
  el("closeModal").addEventListener("click", closeProductModal);
  productModal.addEventListener("click", (e) => {
    if(e.target?.dataset?.close) closeProductModal();
  });

  // Modal qty
  el("qtyPlus").addEventListener("click", () => {
    state.modalQty = Math.min(99, state.modalQty + 1);
    qtyValue.textContent = String(state.modalQty);
  });
  el("qtyMinus").addEventListener("click", () => {
    state.modalQty = Math.max(1, state.modalQty - 1);
    qtyValue.textContent = String(state.modalQty);
  });

  el("modalAddToCart").addEventListener("click", () => {
    if(!state.modalProductId) return;
    addToCart(state.modalProductId, state.modalQty);
    closeProductModal();
  });

  // Checkout open/close
  el("goCheckout").addEventListener("click", openCheckout);
  el("closeCheckout").addEventListener("click", closeCheckout);
  checkoutModal.addEventListener("click", (e) => {
    if(e.target?.dataset?.close) closeCheckout();
  });

  // Reviews controls
  el("prevReview").addEventListener("click", () => {
    state.reviewIndex = (state.reviewIndex - 1 + reviews.length) % reviews.length;
    renderReview();
  });
  el("nextReview").addEventListener("click", () => {
    state.reviewIndex = (state.reviewIndex + 1) % reviews.length;
    renderReview();
  });

  // Checkout submission (demo)
  el("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const items = cartItemsArray();
    if(items.length === 0){
      alert("Cart is empty.");
      return;
    }

    const name = el("name").value.trim();
    const phone = el("phone").value.trim();
    const address = el("address").value.trim();
    const city = el("city").value.trim();
    const pincode = el("pincode").value.trim();
    const notes = el("notes").value.trim();
    const pay = document.querySelector("input[name='pay']:checked")?.value || "upi";

    const subtotal = items.reduce((a, b) => a + b.lineTotal, 0);
    const delivery = computeDelivery(subtotal);
    const total = subtotal + delivery;

    const orderId = "THOORIGAI-" + Math.random().toString(16).slice(2, 8).toUpperCase();

    const payLabel = pay === "upi" ? "Google Pay / UPI" : "Cash on Delivery";

    const result = el("orderResult");
    result.hidden = false;
    result.innerHTML = `
      <h3 style="margin:0 0 6px;">✅ Order Placed (Demo)</h3>
      <div class="muted">Order ID: <b>${orderId}</b></div>
      <div style="margin-top:8px;">
        <b>Delivery To:</b> ${escapeHtml(name)} (${escapeHtml(phone)})<br/>
        <span class="muted">${escapeHtml(address)}${city ? ", "+escapeHtml(city) : ""}${pincode ? " - "+escapeHtml(pincode) : ""}</span>
      </div>
      <div style="margin-top:8px;"><b>Payment:</b> ${payLabel}</div>
      ${notes ? `<div style="margin-top:8px;"><b>Notes:</b> ${escapeHtml(notes)}</div>` : ""}
      <div style="margin-top:10px;"><b>Total:</b> ${₹(total)} <span class="muted">(includes delivery)</span></div>
      <div class="muted" style="margin-top:6px;">This is a front-end demo. Connect to a backend/payment gateway to accept real orders.</div>
    `;

    // Clear cart after demo order
    state.cart = {};
    syncCartUI();
    closeCart();
  });

  // Close cart on ESC, close modals on ESC
  window.addEventListener("keydown", (e) => {
    if(e.key === "Escape"){
      closeCart();
      closeProductModal();
      closeCheckout();
    }
  });
}

function escapeHtml(str){
  return (str || "").replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

// Init
(function init(){
  el("year").textContent = new Date().getFullYear();
  renderProducts();
  renderReview();
  bindUI();
  bindTilt();
  syncCartUI();
})();