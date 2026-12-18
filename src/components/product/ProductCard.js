import { heartIcon, heartFilledIcon, stormIcon } from "../shared/icons.js";

function createBadgeMarkup(badge) {
  if (!badge) return "";

  const badgeText = badge.text.toLowerCase();
  return `
    <span class="product-card__badge" style="background-color: ${badge.color}" data-badge-type="${badgeText}">
      ${badgeText === "popular" ? `${stormIcon} ` : ""}${badge.text}
    </span>
  `;
}

function createOldPriceMarkup(oldPrice) {
  if (!oldPrice) return "";
  return `<span class="product-card__old-price">$${oldPrice.toFixed(2)}</span>`;
}

function setFavoriteButtonState(button, active) {
  button.classList.toggle("product-card__favorite--active", active);
  button.setAttribute("aria-pressed", String(active));
  button.innerHTML = active ? heartFilledIcon : heartIcon;
}

export function createProductCard(product, isFeatured = false) {
  const { id, name, description, price, oldPrice, badge, image, isFavorite } =
    product;

  const cardClass = isFeatured
    ? "product-card product-card--featured card-rounded"
    : "product-card card-rounded";

  return `
    <article class="${cardClass}" data-product-id="${id}">
      ${createBadgeMarkup(badge)}

      <button
        class="product-card__favorite ${isFavorite ? "product-card__favorite--active" : ""}"
        aria-label="Add to wishlist"
        aria-pressed="${isFavorite ? "true" : "false"}"
        data-wishlist="${id}"
      >
        ${isFavorite ? heartFilledIcon : heartIcon}
      </button>

      <div class="product-card__image-wrapper">
        <img src="${image}" alt="${name}" class="product-card__image" loading="lazy">
      </div>

      <div class="product-card__info">
        <h3 class="product-card__name">${name}</h3>
        <p class="product-card__description">${description}</p>

        <div class="product-card__bottom-section">
          <div class="product-card__price">
            <span class="product-card__current-price">$${price.toFixed(2)}</span>
            ${createOldPriceMarkup(oldPrice)}
          </div>
          <button class="product-card__add-btn btn-round" data-add-to-cart="${id}">Add</button>
        </div>
      </div>
    </article>
  `;
}

let listenersBound = false;

export function initProductCardEvents({ onAddToCart } = {}) {
  if (listenersBound) return;
  listenersBound = true;

  document.addEventListener("click", (event) => {
    const addButton = event.target.closest(".product-card__add-btn");
    if (addButton) {
      const productId = Number.parseInt(addButton.dataset.addToCart, 10);
      const originalText = addButton.textContent;

      addButton.textContent = "Added!";
      addButton.style.background = "var(--color-brand)";

      setTimeout(() => {
        addButton.textContent = originalText;
        addButton.style.background = "";
      }, 1500);

      if (typeof onAddToCart === "function") {
        onAddToCart(productId);
      }
      return;
    }

    const favoriteButton = event.target.closest(".product-card__favorite");
    if (!favoriteButton) return;

    event.preventDefault();
    event.stopPropagation();

    const isActive = !favoriteButton.classList.contains(
      "product-card__favorite--active"
    );
    setFavoriteButtonState(favoriteButton, isActive);

    favoriteButton.style.transform = "scale(1.2)";
    setTimeout(() => {
      favoriteButton.style.transform = "";
    }, 150);
  });
}
