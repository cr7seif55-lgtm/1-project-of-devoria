// Techora shopping cart and product interactions
const cart = JSON.parse(localStorage.getItem("techora-cart") || "[]");

const cartBackdrop = document.getElementById("cart-backdrop");
const productBackdrop = document.getElementById("product-backdrop");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const toast = document.getElementById("toast-message");

let selectedProduct = null;
let toastTimer;

function saveCart() {
  localStorage.setItem("techora-cart", JSON.stringify(cart));
  renderCart();
}

function getProductFromCard(card) {
  const title = card.querySelector("h3")?.textContent.trim() || "Product";
  const priceText = card.querySelector(".product-meta strong")?.textContent.trim() || "$0";
  const price = Number(priceText.replace(/[^0-9.]/g, "")) || 0;
  const image = card.querySelector(".product-image img")?.getAttribute("src") || "";
  const rating = card.querySelector(".product-meta span")?.textContent.trim() || "";
  return { id: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"), title, price, priceText, image, rating, quantity: 1 };
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function openModal(element) {
  element.classList.add("active");
  element.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal(element) {
  element.classList.remove("active");
  element.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal-backdrop.active")) {
    document.body.classList.remove("modal-open");
  }
}

function addProduct(product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  showToast(`${product.title} added to cart`);
}

function renderCart() {
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCount.textContent = totalQuantity;
  cartCount.classList.toggle("has-items", totalQuantity > 0);
  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

  if (!cart.length) {
    cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <article class="cart-row">
      <img src="${item.image}" alt="${item.title}">
      <div class="cart-row-info">
        <h3>${item.title}</h3>
        <strong>$${item.price.toFixed(2)}</strong>
        <div class="quantity-controls">
          <button type="button" data-cart-action="decrease" data-id="${item.id}" aria-label="Decrease quantity">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-cart-action="increase" data-id="${item.id}" aria-label="Increase quantity">+</button>
          <button type="button" class="remove-item" data-cart-action="remove" data-id="${item.id}">Remove</button>
        </div>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    if (card) addProduct(getProductFromCard(card));
  });
});

document.querySelectorAll(".view-product").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    if (!card) return;

    selectedProduct = getProductFromCard(card);
    document.getElementById("detail-image").src = selectedProduct.image;
    document.getElementById("detail-image").alt = selectedProduct.title;
    document.getElementById("detail-title").textContent = selectedProduct.title;
    document.getElementById("detail-rating").textContent = selectedProduct.rating;
    document.getElementById("detail-price").textContent = selectedProduct.priceText;
    document.getElementById("detail-description").textContent =
      `${selectedProduct.title} is a stylish tech product designed for everyday use. Price: ${selectedProduct.priceText}.`;
    openModal(productBackdrop);
  });
});

document.getElementById("detail-add").addEventListener("click", () => {
  if (selectedProduct) {
    addProduct(selectedProduct);
    closeModal(productBackdrop);
  }
});

document.getElementById("open-cart").addEventListener("click", () => {
  renderCart();
  openModal(cartBackdrop);
});

document.querySelectorAll("[data-close='cart']").forEach(button => {
  button.addEventListener("click", () => closeModal(cartBackdrop));
});

document.querySelectorAll("[data-close='product']").forEach(button => {
  button.addEventListener("click", () => closeModal(productBackdrop));
});

[cartBackdrop, productBackdrop].forEach(backdrop => {
  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) closeModal(backdrop);
  });
});

cartItemsContainer.addEventListener("click", event => {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;

  const item = cart.find(product => product.id === button.dataset.id);
  if (!item) return;

  const action = button.dataset.cartAction;
  if (action === "increase") item.quantity += 1;
  if (action === "decrease") item.quantity -= 1;
  if (action === "remove" || item.quantity <= 0) {
    const index = cart.findIndex(product => product.id === button.dataset.id);
    cart.splice(index, 1);
  }
  saveCart();
});

document.getElementById("checkout-button").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Your cart is empty");
    return;
  }

  const orderLines = cart.map(item =>
    `${item.title} x ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}`
  );
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const message = `Hello Techora, I want to order:\n${orderLines.join("\n")}\nTotal: $${total.toFixed(2)}`;

  // Replace 201000000000 with the store's WhatsApp number, including country code.
  const whatsappNumber = "201000000000";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank");
});

renderCart();

// Newsletter: front-end validation and confirmation only.
// A real email subscription needs an email service/backend.
document.querySelector(".newsletter-form").addEventListener("submit", event => {
  event.preventDefault();
  const emailInput = event.currentTarget.querySelector('input[type="email"]');
  if (!emailInput.value.trim() || !emailInput.checkValidity()) {
    emailInput.reportValidity();
    return;
  }
  showToast("Thanks! Your email was entered successfully.");
  emailInput.value = "";
});
