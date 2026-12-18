import { cartStore } from "../../store/cartStore.js";

export function createCartModal() {
  return `
    <div class="cart-modal__overlay" data-close-cart aria-hidden="true"></div>

    <div
      class="cart-modal"
      id="cart-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-modal-title"
      aria-hidden="true"
    >
      <div class="cart-modal__content">
        <header class="cart-modal__header">
          <h2 class="cart-modal__title" id="cart-modal-title">
            Cart
            <span class="cart-modal__count" id="cart-modal-count">0</span>
          </h2>
          <button class="cart-modal__close" data-close-cart aria-label="Close cart">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </header>

        <div class="cart-modal__items" id="cart-items"></div>

        <div class="cart-modal__empty" id="cart-empty">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
            <path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M6 6L5 3H2"/>
          </svg>
          <p class="cart-modal__empty-text">Your cart is empty</p>
          <button class="cart-modal__continue-btn btn-round" data-close-cart>Continue Shopping</button>
        </div>

        <div class="cart-modal__footer" id="cart-footer">
          <div class="cart-modal__total">
            <span>Total:</span>
            <span class="cart-modal__total-price" id="cart-total-price">$0.00</span>
          </div>
          <button class="cart-modal__checkout-btn btn-round">Checkout</button>
        </div>
      </div>
    </div>
  `;
}

export function renderCartItems() {
  const itemsContainer = document.getElementById("cart-items");
  const emptyContainer = document.getElementById("cart-empty");
  const footerContainer = document.getElementById("cart-footer");
  const modalCount = document.getElementById("cart-modal-count");
  const totalPriceEl = document.getElementById("cart-total-price");

  if (!itemsContainer || !emptyContainer || !footerContainer) return;

  const items = cartStore.items;
  const totalCount = cartStore.getTotalCount();

  if (modalCount) {
    modalCount.textContent = String(totalCount);
  }

  if (items.length === 0) {
    itemsContainer.innerHTML = "";
    itemsContainer.style.display = "none";
    emptyContainer.style.display = "flex";
    footerContainer.style.display = "none";
    return;
  }

  itemsContainer.style.display = "block";
  emptyContainer.style.display = "none";
  footerContainer.style.display = "flex";

  itemsContainer.innerHTML = items
    .map(
      (item) => `
      <div class="cart-item" data-product-id="${item.id}">
        <div class="cart-item__image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item__info">
          <h3 class="cart-item__name">${item.name}</h3>
          <p class="cart-item__description">${item.description}</p>
          <div class="cart-item__price">$${item.price.toFixed(2)}</div>
        </div>
        <div class="cart-item__quantity">
          <button class="cart-item__btn cart-item__btn--decrease" data-decrease="${item.id}" aria-label="Decrease quantity">−</button>
          <span class="cart-item__count">${item.quantity}</span>
          <button class="cart-item__btn cart-item__btn--increase" data-increase="${item.id}" aria-label="Increase quantity">+</button>
        </div>
        <button class="cart-item__remove" data-remove="${item.id}" aria-label="Remove item">×</button>
      </div>
    `
    )
    .join("");

  if (totalPriceEl) {
    totalPriceEl.textContent = `$${cartStore.getTotalPrice().toFixed(2)}`;
  }
}
