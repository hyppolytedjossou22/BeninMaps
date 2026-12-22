const products = [
    { id: 1, name: "Perceuse-visseuse à percussion 18V", category: "Outils", price: 42500, oldPrice: 52000, unit: "unité", badge: "PROMO", rating: "4.9", reviews: 28, image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=700&q=80" },
    { id: 2, name: "Ciment tout usage — sac de 50 kg", category: "Matériaux", price: 6200, unit: "sac", badge: "POPULAIRE", rating: "4.8", reviews: 64, image: "https://images.unsplash.com/photo-1730627283177-f43b83c3850c?auto=format&fit=crop&w=700&q=80" },
    { id: 3, name: "Casque de chantier avec jugulaire", category: "Outils", price: 8500, unit: "unité", badge: "SÉCURITÉ", rating: "4.7", reviews: 19, image: "https://images.unsplash.com/photo-1567954970774-58d6aa6c50dc?auto=format&fit=crop&w=700&q=80" },
    { id: 4, name: "Câble électrique H07V-U — rouleau 100 m", category: "Électricité", price: 18500, unit: "rouleau", badge: "", rating: "4.8", reviews: 21, image: "https://images.unsplash.com/photo-1601462904263-f2fa0c851cb9?auto=format&fit=crop&w=700&q=80" },
    { id: 5, name: "Peinture intérieure blanc mat — 15 L", category: "Peinture", price: 28750, oldPrice: 32000, unit: "pot", badge: "PROMO", rating: "4.9", reviews: 37, image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=700&q=80" },
    { id: 6, name: "Niveau à bulle professionnel — 60 cm", category: "Outils", price: 9500, unit: "unité", badge: "", rating: "4.6", reviews: 15, image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=700&q=80" },
    { id: 7, name: "Carrelage grès cérame — boîte 1,5 m²", category: "Matériaux", price: 12800, unit: "boîte", badge: "NOUVEAU", rating: "4.8", reviews: 12, image: "https://images.unsplash.com/photo-1706629503586-2731f65587ae?auto=format&fit=crop&w=700&q=80" },
    { id: 8, name: "Interrupteur double encastrable", category: "Électricité", price: 2400, unit: "unité", badge: "", rating: "4.7", reviews: 32, image: "https://images.unsplash.com/photo-1635335874521-7987db781153?auto=format&fit=crop&w=700&q=80" },
    { id: 9, name: "Fer à béton HA — barre de 12 mm, 12 m", category: "Matériaux", price: 6800, unit: "barre", badge: "CHANTIER", rating: "4.8", reviews: 42, image: "https://images.unsplash.com/photo-1623428454598-1bfe414bac03?auto=format&fit=crop&w=700&q=80" },
    { id: 10, name: "Sable de construction", category: "Matériaux", price: 22000, unit: "m³", badge: "GROS ŒUVRE", rating: "4.8", reviews: 35, image: "https://images.unsplash.com/photo-1785791516517-aae4ca2fcfcb?auto=format&fit=crop&w=700&q=80" },
    { id: 11, name: "Gravier concassé 5/15", category: "Matériaux", price: 28000, unit: "m³", badge: "", rating: "4.7", reviews: 24, image: "https://images.unsplash.com/photo-1788028647130-9ccbbbd94815?auto=format&fit=crop&w=700&q=80" },
    { id: 12, name: "Parpaing creux de 15 cm", category: "Matériaux", price: 650, unit: "unité", badge: "POPULAIRE", rating: "4.9", reviews: 58, image: "https://images.unsplash.com/photo-1650460533962-601b36580ef4?auto=format&fit=crop&w=700&q=80" },
    { id: 13, name: "Brique pleine en terre cuite", category: "Matériaux", price: 550, unit: "unité", badge: "", rating: "4.7", reviews: 18, image: "https://images.unsplash.com/photo-1562321108-882a3b887636?auto=format&fit=crop&w=700&q=80" },
    { id: 14, name: "Tôle ondulée galvanisée — 3 m", category: "Couverture", price: 10500, unit: "feuille", badge: "TOITURE", rating: "4.8", reviews: 26, image: "https://images.unsplash.com/photo-1602193230480-7840a38eb0c3?auto=format&fit=crop&w=700&q=80" },
    { id: 15, name: "Truelle de maçon en acier", category: "Outils", price: 3200, unit: "unité", badge: "", rating: "4.7", reviews: 20, image: "https://images.unsplash.com/photo-1560435650-7ec2e17ba926?auto=format&fit=crop&w=700&q=80" },
    { id: 16, name: "Pelle ronde avec manche", category: "Outils", price: 5800, unit: "unité", badge: "", rating: "4.6", reviews: 17, image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=700&q=80" },
    { id: 17, name: "Brouette de chantier — cuve 100 L", category: "Outils", price: 38500, unit: "unité", badge: "ROBUSTE", rating: "4.9", reviews: 31, image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=80" },
    { id: 18, name: "Marteau de charpentier — 500 g", category: "Outils", price: 3500, unit: "unité", badge: "", rating: "4.8", reviews: 22, image: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=700&q=80" },
    { id: 19, name: "Scie égoïne avec poignée ergonomique", category: "Outils", price: 4600, unit: "unité", badge: "", rating: "4.6", reviews: 14, image: "https://images.unsplash.com/photo-1581166397057-235af2b3c6dd?auto=format&fit=crop&w=700&q=80" },
    { id: 20, name: "Mètre ruban renforcé — 5 m", category: "Outils", price: 2500, unit: "unité", badge: "ESSENTIEL", rating: "4.9", reviews: 45, image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=700&q=80" },
    { id: 21, name: "Tuyau PVC évacuation — diamètre 100 mm", category: "Plomberie", price: 5500, unit: "longueur 4 m", badge: "", rating: "4.8", reviews: 28, image: "https://images.unsplash.com/photo-1545193329-4a052e14eb8f?auto=format&fit=crop&w=700&q=80" },
    { id: 22, name: "Robinet mélangeur pour évier", category: "Plomberie", price: 12500, unit: "unité", badge: "NOUVEAU", rating: "4.7", reviews: 16, image: "https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&w=700&q=80" },
    { id: 23, name: "Tube PPR pour alimentation d’eau — 4 m", category: "Plomberie", price: 4200, unit: "tube", badge: "", rating: "4.8", reviews: 19, image: "https://images.unsplash.com/photo-1538474705339-e87de81450e8?auto=format&fit=crop&w=700&q=80" },
    { id: 24, name: "Vanne d’arrêt laiton — 1/2 pouce", category: "Plomberie", price: 3800, unit: "unité", badge: "", rating: "4.6", reviews: 11, image: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=700&q=80" },
    { id: 25, name: "Disjoncteur monophasé 20 A", category: "Électricité", price: 4500, unit: "unité", badge: "", rating: "4.9", reviews: 27, image: "https://images.unsplash.com/photo-1553873002-785d775854c9?auto=format&fit=crop&w=700&q=80" },
    { id: 26, name: "Tableau électrique — 12 modules", category: "Électricité", price: 14500, unit: "unité", badge: "PRATIQUE", rating: "4.8", reviews: 18, image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=700&q=80" },
    { id: 27, name: "Prise avec terre encastrable", category: "Électricité", price: 2200, unit: "unité", badge: "", rating: "4.7", reviews: 34, image: "https://images.unsplash.com/photo-1473831818960-c89731aabc3e?auto=format&fit=crop&w=700&q=80" },
    { id: 28, name: "Sous-couche d’accrochage — 5 L", category: "Peinture", price: 11500, unit: "pot", badge: "", rating: "4.7", reviews: 13, image: "https://images.unsplash.com/photo-1525909002-1b05e0c869d8?auto=format&fit=crop&w=700&q=80" },
    { id: 29, name: "Enduit de lissage intérieur — sac 25 kg", category: "Peinture", price: 7800, unit: "sac", badge: "FINITION", rating: "4.8", reviews: 29, image: "https://images.unsplash.com/photo-1652829069834-2c05031199c5?auto=format&fit=crop&w=700&q=80" },
    { id: 30, name: "Carrelage sol grès cérame — 60 × 60 cm", category: "Carrelage", price: 13800, unit: "m²", badge: "BEST-SELLER", rating: "4.9", reviews: 33, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80" },
    { id: 31, name: "Colle à carrelage — sac 25 kg", category: "Carrelage", price: 6500, unit: "sac", badge: "", rating: "4.7", reviews: 25, image: "https://images.unsplash.com/photo-1599031628962-1f6755a3b1b5?auto=format&fit=crop&w=700&q=80" },
    { id: 32, name: "Gants de protection anti-abrasion", category: "Sécurité", price: 1800, unit: "paire", badge: "PROTECTION", rating: "4.8", reviews: 39, image: "https://images.unsplash.com/photo-1651499910684-b6b82c2da504?auto=format&fit=crop&w=700&q=80" },
];

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const productFilters = document.getElementById("productFilters");
const noResults = document.getElementById("noResults");
const cartDrawer = document.getElementById("cartDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartSummary = document.getElementById("cartSummary");
const toast = document.getElementById("toast");
const checkoutModal = document.getElementById("checkoutModal");
const confirmationModal = document.getElementById("confirmationModal");
let activeCategory = "Tous";
let favorites = new Set();
let toastTimeout;

function readCart() {
    try {
        const saved = JSON.parse(localStorage.getItem("batimaison-cart") || "[]");
        return Array.isArray(saved)
            ? saved.filter((item) => products.some((product) => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0)
            : [];
    } catch (error) {
        console.warn("Le panier enregistré n’a pas pu être lu.", error);
        return [];
    }
}

let cart = readCart();

function formatPrice(price) {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
}

function renderProducts() {
    const query = searchInput.value.trim().toLocaleLowerCase("fr");
    const visibleProducts = products.filter((product) => {
        const matchesCategory = activeCategory === "Tous" || product.category === activeCategory;
        const matchesQuery = `${product.name} ${product.category}`.toLocaleLowerCase("fr").includes(query);
        return matchesCategory && matchesQuery;
    });

    noResults.hidden = visibleProducts.length > 0;
    productsGrid.innerHTML = visibleProducts.map((product) => `
        <article class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy">
                ${product.badge ? `<span class="product-badge ${product.badge === "PROMO" ? "sale" : ""}">${product.badge}</span>` : ""}
                <button class="favorite-button ${favorites.has(product.id) ? "active" : ""}" data-favorite="${product.id}" aria-label="${favorites.has(product.id) ? "Retirer des" : "Ajouter aux"} favoris">
                    <svg viewBox="0 0 24 24"><path d="M20.8 8.7c0 5.2-8.8 10.1-8.8 10.1S3.2 13.9 3.2 8.7a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2Z"/></svg>
                </button>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${escapeHtml(product.name)}</h3>
                <div class="product-rating"><span>★★★★★</span><small>${product.rating} (${product.reviews} avis)</small></div>
                <div class="product-bottom">
                    <div class="product-price">${formatPrice(product.price)}${product.oldPrice ? `<small><s>${formatPrice(product.oldPrice)}</s></small>` : ""}</div>
                    <button class="add-button" data-add="${product.id}" aria-label="Ajouter ${escapeHtml(product.name)} au panier">
                        <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
                    </button>
                </div>
            </div>
        </article>
    `).join("");
}

function escapeHtml(value) {
    const element = document.createElement("span");
    element.textContent = value;
    return element.innerHTML;
}

function saveCart() {
    try {
        localStorage.setItem("batimaison-cart", JSON.stringify(cart));
    } catch (error) {
        console.warn("Le panier n’a pas pu être sauvegardé sur cet appareil.", error);
    }
}

function cartQuantity() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}

function cartTotal() {
    return cart.reduce((total, item) => {
        const product = products.find((entry) => entry.id === item.id);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);
}

function renderCart() {
    const quantity = cartQuantity();
    const total = cartTotal();
    document.getElementById("cartCount").textContent = quantity;
    document.getElementById("drawerCount").textContent = `(${quantity})`;
    document.getElementById("cartSubtotal").textContent = formatPrice(total);
    document.getElementById("cartTotal").textContent = formatPrice(total);
    document.getElementById("checkoutTotal").textContent = formatPrice(total);

    cartEmpty.hidden = quantity > 0;
    cartSummary.hidden = quantity === 0;
    cartItems.innerHTML = cart.map((item) => {
        const product = products.find((entry) => entry.id === item.id);
        if (!product) return "";
        return `
            <div class="cart-row">
                <img src="${product.image}" alt="" loading="lazy">
                <div>
                    <h3>${escapeHtml(product.name)}</h3>
                    <span class="row-price">${formatPrice(product.price)}</span>
                    <div class="quantity-control">
                        <button data-quantity="${product.id}" data-change="-1" aria-label="Retirer un ${escapeHtml(product.name)}">−</button>
                        <span>${item.quantity}</span>
                        <button data-quantity="${product.id}" data-change="1" aria-label="Ajouter un ${escapeHtml(product.name)}">+</button>
                    </div>
                </div>
                <button class="remove-item" data-remove="${product.id}" aria-label="Supprimer ${escapeHtml(product.name)}">×</button>
            </div>
        `;
    }).join("");
}

function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove("show"), 2100);
}

function setDrawer(open) {
    cartDrawer.classList.toggle("open", open);
    drawerBackdrop.classList.toggle("open", open);
    cartDrawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("locked", open || checkoutModal.classList.contains("open") || confirmationModal.classList.contains("open"));
    if (open) document.getElementById("closeCart").focus();
}

function setModal(modal, open) {
    modal.classList.toggle("open", open);
    modal.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("locked", open || cartDrawer.classList.contains("open"));
}

productsGrid.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add]");
    const favoriteButton = event.target.closest("[data-favorite]");

    if (addButton) {
        const productId = Number(addButton.dataset.add);
        const existing = cart.find((item) => item.id === productId);
        if (existing) existing.quantity += 1;
        else cart.push({ id: productId, quantity: 1 });
        saveCart();
        renderCart();
        notify("Produit ajouté à votre panier");
    }

    if (favoriteButton) {
        const productId = Number(favoriteButton.dataset.favorite);
        if (favorites.has(productId)) favorites.delete(productId);
        else favorites.add(productId);
        renderProducts();
    }
});

cartItems.addEventListener("click", (event) => {
    const quantityButton = event.target.closest("[data-quantity]");
    const removeButton = event.target.closest("[data-remove]");

    if (quantityButton) {
        const productId = Number(quantityButton.dataset.quantity);
        const item = cart.find((entry) => entry.id === productId);
        if (!item) return;
        item.quantity += Number(quantityButton.dataset.change);
        if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== productId);
        saveCart();
        renderCart();
    }

    if (removeButton) {
        cart = cart.filter((entry) => entry.id !== Number(removeButton.dataset.remove));
        saveCart();
        renderCart();
    }
});

productFilters.addEventListener("click", (event) => {
    const filter = event.target.closest("[data-category]");
    if (!filter) return;
    activeCategory = filter.dataset.category;
    productFilters.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip === filter));
    renderProducts();
});

document.querySelector(".category-grid").addEventListener("click", (event) => {
    const categoryCard = event.target.closest("[data-category]");
    if (!categoryCard) return;
    activeCategory = categoryCard.dataset.category;
    productFilters.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.category === activeCategory));
    renderProducts();
    document.getElementById("catalogue").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", renderProducts);
document.getElementById("openCart").addEventListener("click", () => setDrawer(true));
document.getElementById("closeCart").addEventListener("click", () => setDrawer(false));
document.getElementById("continueShopping").addEventListener("click", () => setDrawer(false));
drawerBackdrop.addEventListener("click", () => setDrawer(false));
document.getElementById("checkoutButton").addEventListener("click", () => {
    if (!cart.length) return;
    setDrawer(false);
    setModal(checkoutModal, true);
    document.querySelector('#checkoutForm input[name="name"]').focus();
});
document.getElementById("closeCheckout").addEventListener("click", () => setModal(checkoutModal, false));
checkoutModal.addEventListener("click", (event) => {
    if (event.target === checkoutModal) setModal(checkoutModal, false);
});
confirmationModal.addEventListener("click", (event) => {
    if (event.target === confirmationModal) setModal(confirmationModal, false);
});

document.getElementById("checkoutForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!cart.length) {
        setModal(checkoutModal, false);
        notify("Votre panier est vide");
        return;
    }

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name")).trim();
    const city = String(formData.get("city")).trim();
    const paymentMethod = String(formData.get("paymentMethod"));
    const reference = `BM-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`;
    const summary = cart.map((item) => {
        const product = products.find((entry) => entry.id === item.id);
        return product ? `${item.quantity} × ${product.name} — ${formatPrice(item.quantity * product.price)}` : "";
    }).filter(Boolean);

    document.getElementById("customerFirstName").textContent = name.split(/\s+/)[0];
    document.getElementById("orderReference").textContent = reference;
    document.getElementById("confirmationSummary").innerHTML =
        `${summary.map((line) => `<div>${escapeHtml(line)}</div>`).join("")}<strong>Total produits : ${formatPrice(cartTotal())}</strong><br>Livraison : ${escapeHtml(city)} (à confirmer)<br>Mode de paiement souhaité : ${escapeHtml(paymentMethod)}`;

    const orders = JSON.parse(localStorage.getItem("batimaison-orders") || "[]");
    orders.push({
        reference,
        customer: {
            name,
            phone: String(formData.get("phone")).trim(),
            city,
            address: String(formData.get("address")).trim(),
            paymentMethod,
            note: String(formData.get("note")).trim(),
        },
        items: cart.map((item) => ({ ...item })),
        total: cartTotal(),
        createdAt: new Date().toISOString(),
    });
    localStorage.setItem("batimaison-orders", JSON.stringify(orders));
    cart = [];
    saveCart();
    renderCart();
    event.currentTarget.reset();
    setModal(checkoutModal, false);
    setModal(confirmationModal, true);
});

document.getElementById("finishOrder").addEventListener("click", () => setModal(confirmationModal, false));
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        setDrawer(false);
        setModal(checkoutModal, false);
        setModal(confirmationModal, false);
    }
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
        event.preventDefault();
        searchInput.focus();
    }
});

renderProducts();
renderCart();
