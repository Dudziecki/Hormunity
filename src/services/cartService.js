import { cartStore } from "../store/cartStore.js";
import { renderCartItems } from "../components/cart/CartModal.js";
import { addToCartById } from "../utils/cartHelpers.js";
import {
  lockPageScroll,
  unlockPageScroll,
  bindEscapeToClose,
} from "../utils/modalUtils.js";
import { createFocusTrap } from "../utils/focusTrap.js";

export function initCart() {
  const cartModal = document.getElementById("cart-modal");
  const cartOverlay = document.querySelector(".cart-modal__overlay");
  const cartBtn = document.querySelector(".navbar__cart-btn");
  const countEl = document.querySelector(".navbar__cart-count");

  if (!cartModal || !cartOverlay || !cartBtn || !countEl) {
    return {
      addProductToCart: () => {},
    };
  }

  const focusTrap = createFocusTrap(cartModal);
  const isOpen = () => cartModal.classList.contains("cart-modal--open");

  const openCart = () => {
    cartModal.classList.add("cart-modal--open");
    cartModal.setAttribute("aria-hidden", "false");
    cartOverlay.classList.add("cart-modal__overlay--open");
    cartOverlay.setAttribute("aria-hidden", "false");
    lockPageScroll();
    focusTrap.activate();
  };

  const closeCart = () => {
    if (!isOpen()) return;

    cartModal.classList.remove("cart-modal--open");
    cartModal.setAttribute("aria-hidden", "true");
    cartOverlay.classList.remove("cart-modal__overlay--open");
    cartOverlay.setAttribute("aria-hidden", "true");
    unlockPageScroll();
    focusTrap.deactivate();
  };

  bindEscapeToClose(isOpen, closeCart);

  cartBtn.addEventListener("click", (event) => {
    event.preventDefault();
    openCart();
  });

  document.addEventListener("click", (event) => {
    const closeTrigger = event.target.closest("[data-close-cart]");
    if (!closeTrigger) return;
    closeCart();
  });

  cartModal.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;

    if (btn.dataset.remove) {
      cartStore.removeItem(Number.parseInt(btn.dataset.remove, 10));
    }

    if (btn.dataset.increase) {
      cartStore.increaseQuantity(Number.parseInt(btn.dataset.increase, 10));
    }

    if (btn.dataset.decrease) {
      cartStore.decreaseQuantity(Number.parseInt(btn.dataset.decrease, 10));
    }
  });

  const updateCartCount = () => {
    const count = cartStore.getTotalCount();
    countEl.textContent = String(count);
    countEl.style.display = count > 0 ? "flex" : "none";
  };

  cartStore.subscribe(() => {
    updateCartCount();
    renderCartItems();
  });

  updateCartCount();
  renderCartItems();

  const addProductToCart = (productId) => {
    addToCartById(productId, cartStore, () => {
      cartBtn.style.transform = "scale(1.2)";
      setTimeout(() => {
        cartBtn.style.transform = "";
      }, 200);
    });
  };

  return {
    addProductToCart,
  };
}
