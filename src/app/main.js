import "../styles/main.css";
import { createNavbar } from "../components/layout/Navbar.js";
import { createHero } from "../components/sections/Hero.js";
import { createProductsSection } from "../components/sections/ProductsSection.js";
import { createFooter } from "../components/layout/Footer.js";
import { createCartModal } from "../components/cart/CartModal.js";
import { initProductCardEvents } from "../components/product/ProductCard.js";
import { initMobileMenu } from "../services/mobileMenuService.js";
import { initScrollEffect } from "../services/scrollService.js";
import { initProductsSlider } from "../services/sliderService.js";
import { initCart } from "../services/cartService.js";

function renderApp() {
  const app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = `
    ${createNavbar()}
    ${createHero()}
    ${createProductsSection()}
    ${createFooter()}
    ${createCartModal()}
  `;
}

function initApp() {
  renderApp();

  initMobileMenu();
  initScrollEffect();
  initProductsSlider();

  const { addProductToCart } = initCart();
  initProductCardEvents({ onAddToCart: addProductToCart });
}

document.addEventListener("DOMContentLoaded", initApp);
