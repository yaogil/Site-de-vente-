const CONFIG = {
  brandName: "BB COSMETICS",
  catalogVersion: "2026-08-21-products",
  // Remplacer par le numero WhatsApp vendeur au format international, sans + ni espaces.
  whatsappNumber: "22892680549",
  // Protection locale de la page #admin. Pour une vraie securite, utiliser un backend.
  adminPassword: "admin123",
  phones: ["+228 92 68 05 49", "+228 92 80 40 02"],
  phone: "+228 92 68 05 49 / +228 92 80 40 02",
  email: "contact@bbcosmetics.tg",
  instagram: "@bbcosmetics",
  facebook: "BB COSMETICS",
  tiktok: "@bbcosmetics",
};

const imageSet = {
  skincare: "https://cart.com/hubfs/ChatGPT%20Image%20Jul%2011%2C%202025%2C%2003_15_59%20PM.png",
  bottles: "https://dukaan.b-cdn.net/1440x1440/webp/media/140c9bd7-df11-4cc0-981d-1dcb4d58e9ad.png",
  makeup: "https://images.rawpixel.com/image_social_landscape/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI1LTA0L3NyLWltYWdlLTA3MDQyNS1rbmEwMi1zLTAxMF8xLmpwZw.jpg",
  oil: "https://images.squarespace-cdn.com/content/v1/6821a442b4d1155f0f030a7e/2fa84523-d8b0-442f-8215-b2334a38ea03/Cosmetics%2Blaboratory%2Bfor%2Bambitious%2Bindependent%2Bbrands.png",
  lipstick: "https://images.squarespace-cdn.com/content/v1/673d37d455f427241e632fac/1722376032.617776-RFEXGAZCRTSJGCNCSGBI/imgg-od3-qjckzco7.png",
  serum: "https://assets.lummi.ai/assets/QmRbKuw6FYAdZYMiF6govWikdq4HMVSRMPVpQhScKHmm6o?auto=format&w=1500",
};

const categories = [
  "Gels douche et soins",
  "Laits et lotions",
  "Savons",
  "Cremes",
  "Huiles, serums et toners",
  "Gommages et masques",
  "Tubes et traitements",
  "Divers beaute"
];

const catalogProductNames = [
  "Cream Aqua Rich",
  "Cream biesmid 12 couleur",
  "Cream Bismide couleur",
  "Cream bismide maximum",
  "Cream Bismide multi Extra",
  "Cream Cocoa Butter Vaseline",
  "Cream Conx",
  "Cream cosrx",
  "Cream Egyptian",
  "Cream Golden Face",
  "Cream Healthy Glow",
  "Cream jenny moon",
  "Cream Mega Blast",
  "Cream olay super",
  "Cream palmer's",
  "Cream snow white",
  "Cream tiam alpha-5",
  "Alada",
  "Asanté",
  "Assante",
  "Baby moon",
  "Baby moon et kojic",
  "Beauty formula wosh",
  "Belle Éclat",
  "Beuble",
  "Bismide butter glow",
  "Bismide Egyptian",
  "Blanchisseur Total",
  "Chap claire",
  "Chap et terminus",
  "Dop",
  "Douxelys",
  "Faster white",
  "Goldie",
  "Hatomogie",
  "Healthy Glow creme",
  "Jam",
  "Jam et collagène",
  "Jeune moon",
  "Jhalack",
  "Kojic cytrin et rice2ct",
  "Lys",
  "Méga bläst",
  "Nano",
  "Palmers skin therapy",
  "Parler",
  "Prolabe gel R + N",
  "Puest glow",
  "Pureste Glow vC + R",
  "Recovery oil",
  "Skin free",
  "Tones",
  "Vaseline coco",
  "Vipada carrots",
  "Vipada citron",
  "Vipada citron 1 papaya",
  "Yazz",
  "Gel",
  "Gel 2 et lait Arden",
  "Gel ardan violet",
  "Gel Arden",
  "Gel arden Rose",
  "Gel bella White",
  "Gel bio c",
  "Gel Bismide",
  "Gel Bismide Beuble",
  "Gel bismide blanc",
  "Gel Bismide exfloriant",
  "Gel bismide exfoliant",
  "Gel Bismide Exfoliating",
  "Gel bismide extra whitining",
  "Gel bismide glow recharge",
  "Gel Bismide glutathion",
  "Gel bismide kojic",
  "Gel Bismide niacinamide",
  "Gel Bismide Niacinamide + Vit-C",
  "Gel Bismide Orange (Nouveau)",
  "Gel cronovate",
  "Gel Easy Glow",
  "Gel et lait Arden I de chaq",
  "Gel et lait faiir child 1-1",
  "Gel Facial Bismide (1 de chap)",
  "Gel facial Bismide / corrector + daily glow set",
  "Gel Fair Child",
  "Gel faster white",
  "Gel FL (N)2",
  "Gel golden glow",
  "Gel Goviral",
  "Gel half cast",
  "Gel Healthy Glow",
  "Gel Healthy Glow (N/J)",
  "Gel jalak",
  "Gel jovial",
  "Gel kid and Teens",
  "Gel kids and teens",
  "Gel Kojic Bismide",
  "Gel lumière",
  "Gel Lumine",
  "Gel lys",
  "Gel nika",
  "Gel olay VC",
  "Gel pureste",
  "Gel Pureste Glow",
  "Gel Pureste Glow VC",
  "Gel Royal",
  "Gel skin doctor",
  "Gel Smooth Diamond",
  "Gel snap",
  "Gel Snapchat (N/J)",
  "Gel Snape",
  "Gel super bleaching",
  "Gel terminus jaune",
  "Gel timeless",
  "Gel Timeless Glow Noir (",
  "Gel tones bismide",
  "Gel visage bissimid",
  "Gel white lys",
  "Gel zaron",
  "Gommage alpha",
  "Gommage alpha arbutin",
  "Gommage Dr Teal's",
  "Gommage dr teals",
  "Gommage Kojic sans",
  "Gommage Kusp",
  "Gommage pretyskin",
  "Gommage sk",
  "Gommage spa",
  "Huile dhedat",
  "Huile Disaar",
  "Huile disear",
  "Huile Julie gold",
  "Huile July gold",
  "Huile Lalala",
  "Huile lumine",
  "Huile palmarès shimmer",
  "Huile piment doux",
  "Huile prolabe",
  "Huile skin auras / S René",
  "Huile skin point",
  "Huile teint jaune",
  "Huile white now",
  "Huile zaron",
  "Serum anua",
  "Serum vaseline",
  "Lait + Gel olay",
  "Lait active caviar",
  "Lait ada love",
  "Lait Advance",
  "Lait advanced",
  "Lait advanced Korean",
  "Lait âge balance",
  "Lait Alluring",
  "Lait Ardan bleu",
  "Lait Arden",
  "Lait bell white",
  "Lait bella White",
  "Lait Bismide Polishing",
  "Lait clarabel",
  "Lait Dr Teals",
  "Lait E45 junior",
  "Lait Easy glow",
  "Lait eos",
  "Lait Eurogien Gold (",
  "Lait european white",
  "Lait Fair Child",
  "Lait faster white",
  "Lait Filipino",
  "Lait FL",
  "Lait G. glow",
  "Lait glow g",
  "Lait Glycederme",
  "Lait golden glow",
  "Lait half cast",
  "Lait half cast river",
  "Lait HC collagen / Noir",
  "Lait Healthy Glow",
  "Lait Irish gold",
  "Lait jolie",
  "Lait joly",
  "Lait Léo",
  "Lait lumine",
  "Lait nivea",
  "Lait olay",
  "Lait Olay Collagen",
  "Lait Olay Niacinamide",
  "Lait olay VC",
  "Lait Prolab 2 (rayé)",
  "Lait prolabe",
  "Lait Radiance",
  "Lait skin doctor",
  "Lait skin magnet",
  "Lait snap",
  "Lait Snap Belge",
  "Lait Snapchat",
  "Lait succès",
  "Lait teen's and kiddies glow",
  "Lait white now",
  "Lait X White",
  "Lait zaron",
  "Lotion 42 Heures",
  "Lotion Bio",
  "Lotion Grâce",
  "Lotion Peau de Lune TS",
  "Lotion Sandarde :",
  "Lotion zaron",
  "Savon ada love",
  "Savon alada",
  "Savon arden",
  "Savon Assante",
  "Savon Asssante noir",
  "Savon Bismide",
  "Savon Conconbre",
  "Savon Dove",
  "Savon drip",
  "Savon drip Papaya",
  "Savon Fair Child",
  "Savon final white",
  "Savon glow c1",
  "Savon Hugo",
  "Savon jenny moon",
  "Savon kids and teens",
  "Savon Kojic Citron",
  "Savon Kojic Papaye",
  "Savon Kojic sans",
  "Savon Lala B",
  "Savon mena",
  "Savon nano",
  "Savon now White2",
  "Savon Pureste Glow",
  "Savon radiance",
  "Savon rane",
  "Savon retin a",
  "Savon snap",
  "Savon transparent Veet gold",
  "Savon tumeric",
  "Savon Veet Gold Transparent",
  "Savon vert gold transparent",
  "Savon visage Bismid1",
  "Savon visage bismide",
  "Savon visage Jam",
  "Savon visage Papaya",
  "Savon Visage Veet gold",
  "Savon visage Vipada carrot/citron",
  "SavonKojic white ,tomato",
  "Naomie",
  "Tube alpha arbutin",
  "Tube arrencia",
  "Tube civique",
  "Tube Naomi",
  "Tube Naomie",
  "Tube Naosmie (petit)",
  "Tube Philosat",
  "Tubes alpha arbutin"
];

function categoryForProduct(name) {
  const normalized = name.toLowerCase();
  if (normalized.startsWith("gel")) return "Gels douche et soins";
  if (normalized.startsWith("lait") || normalized.startsWith("lotion")) return "Laits et lotions";
  if (normalized.startsWith("savon")) return "Savons";
  if (normalized.startsWith("cream")) return "Cremes";
  if (normalized.startsWith("huile") || normalized.startsWith("serum") || normalized.startsWith("toner")) return "Huiles, serums et toners";
  if (normalized.startsWith("gommage") || normalized.startsWith("masque")) return "Gommages et masques";
  if (/fevicide|philob|funbact|skineal|skirex|fumbact|lucerin|topicream|philosat|naomie|quinto|kinto|face wash|cleanser|detox|d\u00e9tox|tube/.test(normalized)) return "Tubes et traitements";
  return "Divers beaute";
}

function imageForCategory(category) {
  return {
    "Gels douche et soins": imageSet.bottles,
    "Laits et lotions": imageSet.oil,
    Savons: imageSet.skincare,
    Cremes: imageSet.serum,
    "Huiles, serums et toners": imageSet.serum,
    "Gommages et masques": imageSet.makeup,
    "Tubes et traitements": imageSet.bottles,
    "Divers beaute": imageSet.lipstick,
  }[category] || imageSet.bottles;
}

const defaultProducts = catalogProductNames.map((name, index) => {
  const category = categoryForProduct(name);
  const image = imageForCategory(category);
  return {
    id: createSlug(name) || `produit-${index + 1}`,
    name,
    price: null,
    category,
    rating: 4.8,
    badge: index < 12 ? "Nouveau" : "",
    isNew: index < 12,
    availability: "Disponible sur commande",
    image,
    gallery: [image, imageSet.skincare, imageSet.oil],
    description: `Produit cosmetique disponible chez ${CONFIG.brandName}. Prix, disponibilite et livraison a confirmer sur WhatsApp.`,
    features: ["Produit de catalogue", "Prix a confirmer", "Commande via WhatsApp"],
  };
});

let products = loadProducts();
let cart = loadCart();
let currentFilters = { search: "", category: "Tous", sort: "new" };

const app = document.querySelector("#app");
const toast = document.querySelector("#toast");

function formatPrice(value) {
  if (!hasPrice(value)) return "Prix sur demande";
  return `${value.toLocaleString("fr-TG")} FCFA`;
}

function hasPrice(value) {
  return Number.isFinite(Number(value)) && Number(value) > 0;
}

function getLineTotal(item) {
  return hasPrice(item.price) ? Number(item.price) * item.quantity : null;
}

function formatLineTotal(item) {
  const total = getLineTotal(item);
  return total === null ? "A confirmer" : formatPrice(total);
}

function hasUnpricedItems() {
  return getCartItems().some((item) => !hasPrice(item.price));
}

function formatEstimatedTotal() {
  const total = getTotal();
  if (!total && hasUnpricedItems()) return "A confirmer";
  return hasUnpricedItems() ? `${formatPrice(total)} + prix a confirmer` : formatPrice(total);
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("mn-cart")) || [];
  } catch {
    return [];
  }
}

function loadProducts() {
  try {
    if (localStorage.getItem("mn-products-version") !== CONFIG.catalogVersion) {
      localStorage.setItem("mn-products-version", CONFIG.catalogVersion);
      localStorage.removeItem("mn-products");
      return defaultProducts;
    }
    return JSON.parse(localStorage.getItem("mn-products")) || defaultProducts;
  } catch {
    return defaultProducts;
  }
}

function saveProducts() {
  localStorage.setItem("mn-products", JSON.stringify(products));
  localStorage.setItem("mn-products-version", CONFIG.catalogVersion);
}

function loadOrders() {
  try {
    return JSON.parse(localStorage.getItem("mn-orders")) || [];
  } catch {
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem("mn-orders", JSON.stringify(orders));
}

function saveCart() {
  localStorage.setItem("mn-cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector("#cartCount").textContent = count;
  document.querySelector("#mobileCartCount").textContent = count;
}

function getCartItems() {
  return cart
    .map((item) => ({ ...products.find((product) => product.id === item.id), quantity: item.quantity }))
    .filter((item) => item.id);
}

function getTotal() {
  return getCartItems().reduce((sum, item) => sum + (getLineTotal(item) || 0), 0);
}

function addToCart(productId, quantity = 1) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) existing.quantity += quantity;
  else cart.push({ id: productId, quantity });
  saveCart();
  showAddedToast();
}

function changeQuantity(productId, delta) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== productId);
  saveCart();
  render();
}

function removeFromCart(productId) {
  cart = cart.filter((entry) => entry.id !== productId);
  saveCart();
  render();
}

function showAddedToast() {
  toast.innerHTML = `
    <strong>Produit ajoute au panier ✓</strong>
    <div class="toast-actions">
      <button type="button" data-toast-close>Continuer mes achats</button>
      <a href="#cart">Voir mon panier</a>
    </div>
  `;
  toast.classList.add("show");
  clearTimeout(showAddedToast.timer);
  showAddedToast.timer = setTimeout(() => toast.classList.remove("show"), 4200);
}

function categoryImage(category) {
  return {
    "Gels douche et soins": imageSet.bottles,
    "Laits et lotions": imageSet.oil,
    Savons: imageSet.skincare,
    Cremes: imageSet.serum,
    "Huiles, serums et toners": imageSet.serum,
    "Gommages et masques": imageSet.makeup,
    "Tubes et traitements": imageSet.bottles,
    "Divers beaute": imageSet.lipstick,
  }[category] || imageSet.bottles;
}

function productCard(product) {
  return `
    <article class="product-card">
      ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}
      <a href="#product/${product.id}" aria-label="Voir ${product.name}">
        <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy" />
      </a>
      <div class="product-info">
        <div class="product-topline">
          <span class="tag">${product.category}</span>
          <span>★ ${product.rating}</span>
        </div>
        <a href="#product/${product.id}"><h3>${product.name}</h3></a>
        <p>${product.description}</p>
        <div class="price-line">
          <span>${formatPrice(product.price)}</span>
          ${hasPrice(product.oldPrice) ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
        </div>
      </div>
      <div class="card-actions">
        <button class="button" type="button" data-add="${product.id}">Ajouter au panier</button>
        <button class="heart-button" type="button" aria-label="Ajouter aux favoris">♡</button>
      </div>
    </article>
  `;
}

function renderHome() {
  const popular = products.filter((product) => product.badge).slice(0, 8);
  app.innerHTML = `
    <section class="hero">
      <div class="hero-content">
        <p class="eyebrow">${CONFIG.brandName}</p>
        <h1>Revelez votre beaute au quotidien.</h1>
        <p>Decouvrez notre selection de produits cosmetiques soigneusement choisis pour prendre soin de vous.</p>
        <a class="button" href="#shop">Decouvrir la boutique</a>
      </div>
    </section>
    <section class="section" id="categories">
      <div class="section-header">
        <div>
          <p class="eyebrow" style="color: var(--accent)">Categories</p>
          <h2>Des routines pour chaque besoin.</h2>
        </div>
        <a class="ghost-button" href="#shop">Tout voir</a>
      </div>
      <div class="category-grid">
        ${categories
          .map(
            (category) => `
              <a class="category-card" href="#shop?category=${encodeURIComponent(category)}">
                <strong>${category}</strong>
                <span>Explorer</span>
                <img src="${categoryImage(category)}" alt="${category}" loading="lazy" />
              </a>
            `,
          )
          .join("")}
      </div>
    </section>
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow" style="color: var(--accent)">Produits populaires</p>
          <h2>Les favoris du moment.</h2>
        </div>
        <a class="ghost-button" href="#shop">Voir la boutique</a>
      </div>
      <div class="product-grid">${popular.map(productCard).join("")}</div>
    </section>
    <section class="promo">
      <div>
        <p class="eyebrow">Offres du moment</p>
        <h2>Decouvrez nos offres du moment</h2>
        <p>Une selection de soins et de coffrets pour composer une routine complete, avec un total estimatif confirme ensuite sur WhatsApp.</p>
        <a class="button" href="#shop">Voir les produits</a>
      </div>
      <img src="${imageSet.makeup}" alt="Collection de maquillage elegante" loading="lazy" />
    </section>
  `;
}

function getFilteredProducts() {
  let result = [...products];
  if (currentFilters.category !== "Tous") {
    result = result.filter((product) => product.category === currentFilters.category);
  }
  if (currentFilters.search.trim()) {
    const query = currentFilters.search.trim().toLowerCase();
    result = result.filter((product) => `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query));
  }
  if (currentFilters.sort === "price-asc") result.sort((a, b) => (hasPrice(a.price) ? a.price : Infinity) - (hasPrice(b.price) ? b.price : Infinity));
  if (currentFilters.sort === "price-desc") result.sort((a, b) => (hasPrice(b.price) ? b.price : -Infinity) - (hasPrice(a.price) ? a.price : -Infinity));
  if (currentFilters.sort === "new") result.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
  return result;
}

function renderShop() {
  const filtered = getFilteredProducts();
  app.innerHTML = `
    <section class="section shop-layout">
      <div class="section-header">
        <div>
          <p class="eyebrow" style="color: var(--accent)">Boutique</p>
          <h2>Catalogue cosmetique.</h2>
        </div>
      </div>
      <div class="filters">
        <input id="shopSearch" type="search" placeholder="Rechercher un produit" value="${currentFilters.search}" />
        <select id="categoryFilter">
          <option>Tous</option>
          ${categories.map((category) => `<option ${category === currentFilters.category ? "selected" : ""}>${category}</option>`).join("")}
        </select>
        <select id="sortFilter">
          <option value="new" ${currentFilters.sort === "new" ? "selected" : ""}>Nouveautes</option>
          <option value="price-asc" ${currentFilters.sort === "price-asc" ? "selected" : ""}>Prix croissant</option>
          <option value="price-desc" ${currentFilters.sort === "price-desc" ? "selected" : ""}>Prix decroissant</option>
        </select>
      </div>
      <div class="product-grid">${filtered.map(productCard).join("")}</div>
    </section>
  `;
}

function renderProduct(productId) {
  const product = products.find((entry) => entry.id === productId) || products[0];
  app.innerHTML = `
    <section class="section product-detail">
      <div>
        <img class="gallery-main" id="galleryMain" src="${product.image}" alt="${product.name}" />
        <div class="gallery-thumbs">
          ${product.gallery.map((image) => `<img src="${image}" alt="${product.name}" data-gallery="${image}" />`).join("")}
        </div>
      </div>
      <div class="detail-copy">
        <span class="tag">${product.category}</span>
        <h1 style="color: var(--ink)">${product.name}</h1>
        <div class="price-line">
          <span>${formatPrice(product.price)}</span>
          ${hasPrice(product.oldPrice) ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
        </div>
        <p>${product.description}</p>
        <ul class="feature-list">
          ${product.features.map((feature) => `<li>${feature}</li>`).join("")}
          <li>Disponibilite : <strong>${product.availability}</strong></li>
        </ul>
        <div class="qty-control" aria-label="Quantite">
          <button class="qty-button" type="button" id="detailMinus">-</button>
          <span id="detailQty">1</span>
          <button class="qty-button" type="button" id="detailPlus">+</button>
        </div>
        <button class="button" type="button" id="detailAdd" data-product="${product.id}">Ajouter au panier</button>
        <a class="ghost-button" href="#shop">Continuer mes achats</a>
      </div>
    </section>
  `;
}

function renderCart() {
  const items = getCartItems();
  if (!items.length) {
    app.innerHTML = `
      <section class="section">
        <div class="empty-state">
          <h2>Votre panier est vide.</h2>
          <p>Ajoutez vos produits favoris puis envoyez votre demande de commande sur WhatsApp.</p>
          <a class="button" href="#shop">Continuer mes achats</a>
        </div>
      </section>
    `;
    return;
  }

  app.innerHTML = `
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow" style="color: var(--accent)">Panier</p>
          <h2>Verifiez votre commande.</h2>
        </div>
        <a class="ghost-button" href="#shop">Continuer mes achats</a>
      </div>
      <div class="cart-page">
        <div class="cart-items">
          ${items
            .map(
              (item) => `
                <article class="cart-item">
                  <img src="${item.image}" alt="${item.name}" />
                  <div class="cart-meta">
                    <strong>${item.name}</strong>
                    <span>${formatPrice(item.price)} l'unite</span>
                    <div class="qty-control">
                      <button class="qty-button" type="button" data-qty="${item.id}" data-delta="-1">-</button>
                      <span>${item.quantity}</span>
                      <button class="qty-button" type="button" data-qty="${item.id}" data-delta="1">+</button>
                    </div>
                  </div>
                  <div class="cart-line-total">
                    <span>${formatLineTotal(item)}</span>
                    <button class="remove-button" type="button" data-remove="${item.id}">Supprimer</button>
                  </div>
                </article>
              `,
            )
            .join("")}
        </div>
        <aside>
          <div class="summary">
            <div class="summary-row">
              <span>Sous-total</span>
              <strong>${formatEstimatedTotal()}</strong>
            </div>
            <p>Montant estimatif. Le vendeur confirmera la disponibilite, la livraison et le montant final sur WhatsApp.</p>
          </div>
          <form class="checkout-form" id="checkoutForm">
            <input name="name" placeholder="Nom" autocomplete="name" />
            <input name="city" placeholder="Ville" autocomplete="address-level2" />
            <input name="phone" placeholder="Telephone" autocomplete="tel" />
            <textarea name="address" placeholder="Adresse de livraison"></textarea>
            <button class="whatsapp-button" type="submit">Commander sur WhatsApp</button>
          </form>
        </aside>
      </div>
    </section>
  `;
}

function createWhatsAppMessage(formData = {}) {
  const items = getCartItems();
  const lines = [
    "Nouvelle demande de commande",
    "",
    formData.name ? `Nom : ${formData.name}` : "",
    formData.city ? `Ville : ${formData.city}` : "",
    formData.phone ? `Telephone : ${formData.phone}` : "",
    formData.address ? `Adresse de livraison : ${formData.address}` : "",
    formData.name || formData.city || formData.phone || formData.address ? "" : "",
    "Commande :",
    ...items.map((item) => `* ${item.name} x ${item.quantity} - ${formatPrice(item.price)} unite - Sous-total : ${formatLineTotal(item)}`),
    "",
    `Total estime : ${formatEstimatedTotal()}`,
    "",
    "Bonjour, je souhaite commander ces produits. Merci de me confirmer la disponibilite, les frais de livraison et le montant final.",
  ].filter((line, index, array) => line !== "" || array[index - 1] !== "");
  return lines.join("\n");
}

function getWhatsAppUrl(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function renderAbout() {
  app.innerHTML = `
    <section class="section about-grid">
      <img src="${imageSet.serum}" alt="Serums cosmetiques premium" />
      <div class="about-card">
        <p class="eyebrow" style="color: var(--accent)">A propos</p>
        <h2>Une beaute simple, soignee et proche de vous.</h2>
        <p>${CONFIG.brandName} est nee d'une idee claire : rendre les routines beaute plus faciles a choisir, plus agreables a utiliser et plus humaines a commander. Chaque produit est selectionne pour son confort, sa qualite percue et sa place dans une routine quotidienne realiste.</p>
        <p>Notre mission est d'accompagner chaque cliente avec une selection lisible, des conseils directs et une commande finalisee avec un vendeur disponible sur WhatsApp.</p>
        <div class="values">
          <div><strong>Qualite</strong><p>Des produits choisis avec attention.</p></div>
          <div><strong>Transparence</strong><p>Prix estimatifs et confirmation avant achat.</p></div>
          <div><strong>Proximite</strong><p>Un contact humain pour chaque commande.</p></div>
        </div>
      </div>
    </section>
  `;
}

function renderContact() {
  const directMessage = encodeURIComponent("Bonjour, je souhaite avoir des informations sur vos produits.");
  app.innerHTML = `
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow" style="color: var(--accent)">Contact</p>
          <h2>Parlez avec nous.</h2>
        </div>
      </div>
      <div class="contact-grid">
        <div class="contact-card">
          <h3>WhatsApp</h3>
          ${CONFIG.phones.map((phone) => `<p>${phone}</p>`).join("")}
          <a class="whatsapp-button" href="https://wa.me/${CONFIG.whatsappNumber}?text=${directMessage}" target="_blank" rel="noreferrer">Discuter avec nous sur WhatsApp</a>
        </div>
        <div class="contact-card">
          <h3>Coordonnees</h3>
          ${CONFIG.phones.map((phone) => `<p>Telephone : ${phone}</p>`).join("")}
          <p>Email : ${CONFIG.email}</p>
          <p>Instagram : ${CONFIG.instagram}</p>
          <p>Facebook : ${CONFIG.facebook}</p>
          <p>TikTok : ${CONFIG.tiktok}</p>
        </div>
      </div>
    </section>
  `;
}

function getRouteQuery() {
  const [, query = ""] = location.hash.replace("#", "").split("?");
  return new URLSearchParams(query);
}

function createSlug(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getProductFormValues(form) {
  const data = Object.fromEntries(new FormData(form).entries());
  const id = data.id || createSlug(data.name);
  return {
    id,
    name: data.name.trim(),
    price: data.price ? Number(data.price) : null,
    oldPrice: data.oldPrice ? Number(data.oldPrice) : undefined,
    category: data.category,
    rating: Number(data.rating || 4.8),
    badge: data.badge.trim(),
    isNew: data.isNew === "on",
    availability: data.availability.trim() || "En stock",
    image: data.image.trim() || imageSet.bottles,
    gallery: [data.image.trim() || imageSet.bottles, imageSet.skincare, imageSet.oil],
    description: data.description.trim(),
    features: data.features
      .split(",")
      .map((feature) => feature.trim())
      .filter(Boolean),
  };
}

function saveOrder(formData, message) {
  const orders = loadOrders();
  const order = {
    id: `CMD-${Date.now()}`,
    createdAt: new Date().toISOString(),
    customer: formData,
    items: getCartItems().map((item) => ({
      id: item.id,
      name: item.name,
      price: hasPrice(item.price) ? Number(item.price) : null,
      quantity: item.quantity,
      subtotal: getLineTotal(item),
    })),
    total: getTotal(),
    hasUnpricedItems: hasUnpricedItems(),
    message,
  };
  orders.unshift(order);
  saveOrders(orders);
}

function isAdminAuthenticated() {
  return sessionStorage.getItem("mn-admin-auth") === "true";
}

function renderAdminLogin(error = "") {
  app.innerHTML = `
    <section class="section admin-login-page">
      <form class="admin-card admin-login" id="adminLoginForm">
        <p class="eyebrow" style="color: var(--accent)">Acces protege</p>
        <h2>Administration</h2>
        <p>Entrez le mot de passe administrateur pour gerer les produits et consulter les demandes clients.</p>
        ${error ? `<div class="form-error">${error}</div>` : ""}
        <label>Mot de passe
          <input name="password" type="password" required autocomplete="current-password" autofocus />
        </label>
        <button class="button" type="submit">Se connecter</button>
      </form>
    </section>
  `;
}

function renderAdmin() {
  if (!isAdminAuthenticated()) {
    renderAdminLogin();
    return;
  }

  const editId = getRouteQuery().get("edit");
  const editing = products.find((product) => product.id === editId);
  const orders = loadOrders();
  app.innerHTML = `
    <section class="section admin-page">
      <div class="section-header">
        <div>
          <p class="eyebrow" style="color: var(--accent)">Administration</p>
          <h2>Produits et commandes.</h2>
          <p>Version locale : les donnees sont stockees dans ce navigateur.</p>
        </div>
        <div class="admin-header-actions">
          <button class="ghost-button" type="button" data-reset-products>Restaurer le catalogue fourni</button>
          <button class="ghost-button" type="button" data-admin-logout>Deconnexion</button>
        </div>
      </div>

      <div class="admin-grid">
        <form class="admin-card admin-form" id="adminProductForm">
          <h3>${editing ? "Modifier le produit" : "Ajouter un produit"}</h3>
          <input type="hidden" name="id" value="${editing?.id || ""}" />
          <label>Nom <input name="name" required value="${editing?.name || ""}" /></label>
          <label>Prix FCFA <input name="price" type="number" min="0" placeholder="Laisser vide si le prix est a confirmer" value="${hasPrice(editing?.price) ? editing.price : ""}" /></label>
          <label>Prix promotionnel <input name="oldPrice" type="number" min="0" value="${editing?.oldPrice || ""}" /></label>
          <label>Categorie
            <select name="category">${categories.map((category) => `<option ${category === editing?.category ? "selected" : ""}>${category}</option>`).join("")}</select>
          </label>
          <label>Badge <input name="badge" placeholder="Nouveau, Best-seller..." value="${editing?.badge || ""}" /></label>
          <label>Note <input name="rating" type="number" min="0" max="5" step="0.1" value="${editing?.rating || 4.8}" /></label>
          <label>Disponibilite <input name="availability" value="${editing?.availability || "En stock"}" /></label>
          <label>Image URL <input name="image" required value="${editing?.image || imageSet.bottles}" /></label>
          <label>Description <textarea name="description" required>${editing?.description || ""}</textarea></label>
          <label>Caracteristiques <textarea name="features" placeholder="Texture legere, Peau douce, Format pratique">${editing?.features?.join(", ") || ""}</textarea></label>
          <label class="checkbox-line"><input name="isNew" type="checkbox" ${editing?.isNew ? "checked" : ""} /> Marquer comme nouveaute</label>
          <button class="button" type="submit">${editing ? "Enregistrer les modifications" : "Ajouter le produit"}</button>
          ${editing ? `<a class="ghost-button" href="#admin">Annuler</a>` : ""}
        </form>

        <div class="admin-card">
          <h3>Produits (${products.length})</h3>
          <div class="admin-list">
            ${products
              .map(
                (product) => `
                  <article class="admin-row">
                    <img src="${product.image}" alt="${product.name}" />
                    <div>
                      <strong>${product.name}</strong>
                      <span>${product.category} · ${formatPrice(product.price)}</span>
                    </div>
                    <div class="admin-actions">
                      <a class="ghost-button" href="#admin?edit=${product.id}">Modifier</a>
                      <button class="remove-button" type="button" data-delete-product="${product.id}">Supprimer</button>
                    </div>
                  </article>
                `,
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="admin-card orders-card">
        <h3>Demandes clients (${orders.length})</h3>
        ${
          orders.length
            ? orders
                .map(
                  (order) => `
                    <article class="order-row">
                      <div>
                        <strong>${order.customer.name || "Client sans nom"} · ${order.hasUnpricedItems ? `${formatPrice(order.total)} + prix a confirmer` : formatPrice(order.total)}</strong>
                        <span>${new Date(order.createdAt).toLocaleString("fr-TG")} · ${order.customer.city || "Ville non precisee"} · ${order.customer.phone || "Telephone non precise"}</span>
                        <p>${order.items.map((item) => `${item.name} x ${item.quantity}`).join(", ")}</p>
                      </div>
                      <details>
                        <summary>Message WhatsApp</summary>
                        <pre>${order.message}</pre>
                      </details>
                    </article>
                  `,
                )
                .join("")
            : `<p>Aucune commande enregistree pour le moment.</p>`
        }
      </div>
    </section>
  `;
}

function parseRoute() {
  const hash = location.hash.replace("#", "") || "home";
  const [path, query] = hash.split("?");
  if (path === "shop" && query) {
    const params = new URLSearchParams(query);
    currentFilters.category = params.get("category") || "Tous";
  }
  return path;
}

function render() {
  closeSearchPanel();
  const path = parseRoute();
  if (path === "home" || path === "") renderHome();
  else if (path === "shop") renderShop();
  else if (path.startsWith("product/")) renderProduct(path.split("/")[1]);
  else if (path === "cart") renderCart();
  else if (path === "about") renderAbout();
  else if (path === "contact") renderContact();
  else if (path === "admin") renderAdmin();
  else renderHome();
  updateCartCount();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function closeSearchPanel() {
  const panel = document.querySelector("#searchPanel");
  if (!panel) return;
  panel.hidden = true;
  document.querySelector("#globalSearch").value = "";
  document.querySelector("#searchResults").innerHTML = "";
}

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) addToCart(addButton.dataset.add);

  const qtyButton = event.target.closest("[data-qty]");
  if (qtyButton) changeQuantity(qtyButton.dataset.qty, Number(qtyButton.dataset.delta));

  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) removeFromCart(removeButton.dataset.remove);

  const deleteProductButton = event.target.closest("[data-delete-product]");
  if (deleteProductButton) {
    const productId = deleteProductButton.dataset.deleteProduct;
    products = products.filter((product) => product.id !== productId);
    cart = cart.filter((item) => item.id !== productId);
    saveProducts();
    saveCart();
    render();
  }

  if (event.target.closest("[data-reset-products]")) {
    products = [...defaultProducts];
    cart = cart.filter((item) => products.some((product) => product.id === item.id));
    localStorage.removeItem("mn-products");
    localStorage.setItem("mn-products-version", CONFIG.catalogVersion);
    saveCart();
    render();
  }

  if (event.target.closest("[data-admin-logout]")) {
    sessionStorage.removeItem("mn-admin-auth");
    location.hash = "#home";
    render();
  }

  if (event.target.matches("[data-toast-close]")) toast.classList.remove("show");

  const galleryImage = event.target.closest("[data-gallery]");
  if (galleryImage) document.querySelector("#galleryMain").src = galleryImage.dataset.gallery;
});

document.addEventListener("input", (event) => {
  if (event.target.id === "shopSearch") {
    currentFilters.search = event.target.value;
    renderShop();
    document.querySelector("#shopSearch").focus();
  }
  if (event.target.id === "globalSearch") {
    const query = event.target.value.toLowerCase();
    const matches = products.filter((product) => product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query)).slice(0, 5);
    document.querySelector("#searchResults").innerHTML = matches
      .map((product) => `
        <a class="search-result" href="#product/${product.id}">
          <img src="${product.image}" alt="${product.name}" />
          <span>${product.name}</span>
          <strong>${formatPrice(product.price)}</strong>
        </a>
      `)
      .join("");
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "categoryFilter") {
    currentFilters.category = event.target.value;
    renderShop();
  }
  if (event.target.id === "sortFilter") {
    currentFilters.sort = event.target.value;
    renderShop();
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "adminLoginForm") {
    event.preventDefault();
    const password = new FormData(event.target).get("password");
    if (password === CONFIG.adminPassword) {
      sessionStorage.setItem("mn-admin-auth", "true");
      renderAdmin();
    } else {
      renderAdminLogin("Mot de passe incorrect.");
    }
    return;
  }

  if (event.target.id === "adminProductForm") {
    event.preventDefault();
    const product = getProductFormValues(event.target);
    if (!product.name || !product.description) return;
    const existingIndex = products.findIndex((entry) => entry.id === product.id);
    if (existingIndex >= 0) products[existingIndex] = product;
    else products.unshift(product);
    saveProducts();
    location.hash = "#admin";
    render();
    return;
  }

  if (event.target.id !== "checkoutForm") return;
  event.preventDefault();
  const formData = Object.fromEntries(new FormData(event.target).entries());
  const message = createWhatsAppMessage(formData);
  saveOrder(formData, message);
  window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
});

document.addEventListener("click", (event) => {
  if (event.target.id === "detailPlus") {
    const quantity = document.querySelector("#detailQty");
    quantity.textContent = Number(quantity.textContent) + 1;
  }
  if (event.target.id === "detailMinus") {
    const quantity = document.querySelector("#detailQty");
    quantity.textContent = Math.max(1, Number(quantity.textContent) - 1);
  }
  if (event.target.id === "detailAdd") {
    addToCart(event.target.dataset.product, Number(document.querySelector("#detailQty").textContent));
  }
});

document.querySelector("#openSearch").addEventListener("click", () => {
  document.querySelector("#searchPanel").hidden = false;
  document.querySelector("#globalSearch").focus();
});

document.querySelector("#closeSearch").addEventListener("click", closeSearchPanel);
document.querySelector("#searchPanel").addEventListener("click", (event) => {
  if (event.target.id === "searchPanel" || event.target.closest(".search-result")) closeSearchPanel();
});

document.querySelector("#mobileWhatsApp").href = getWhatsAppUrl("Bonjour, je souhaite avoir des informations sur vos produits.");
window.addEventListener("hashchange", render);
render();
