import {
  searchIcon,
  cartIcon,
  personIcon,
  logoIcon,
  menuIcon,
  closeIcon,
  chevronDownIcon,
} from "../shared/icons.js";

export function createNavbar() {
  return `
    <header class="navbar" role="banner">
      <div class="navbar__container container">
        <a href="/" class="navbar__logo" aria-label="Hormunity home">
          ${logoIcon}
        </a>

        <nav id="mobile-navigation" class="navbar__nav" role="navigation" aria-label="Main navigation">
          <ul class="navbar__list">
            <li><a href="#shop" class="navbar__link">Shop</a></li>
            <li><a href="#blood-tests" class="navbar__link">Blood tests</a></li>
            <li><a href="#labworks" class="navbar__link">Labworks</a></li>
            <li><a href="#articles" class="navbar__link">Articles</a></li>
            <li>
              <a href="#about" class="navbar__link">
                About
                <span class="navbar__chevron">${chevronDownIcon}</span>
              </a>
            </li>
          </ul>
        </nav>

        <div class="navbar__actions">
          <button class="navbar__btn navbar__btn--icon glass btn-round" aria-label="Search">${searchIcon}</button>
          <button class="navbar__btn navbar__btn--icon glass btn-round" aria-label="Profile">${personIcon}</button>
          <button class="navbar__btn navbar__btn--icon navbar__cart-btn glass btn-round" aria-label="Cart">
            ${cartIcon}
            <span class="navbar__cart-count" aria-live="polite">0</span>
          </button>
          <button class="navbar__btn navbar__btn--primary btn-round">Start testing</button>

          <button
            class="navbar__btn navbar__btn--mobile glass btn-round"
            aria-label="Open menu"
            aria-expanded="false"
            aria-controls="mobile-navigation"
          >
            <span class="navbar__icon--menu">${menuIcon}</span>
            <span class="navbar__icon--close" aria-hidden="true">${closeIcon}</span>
          </button>
        </div>
      </div>
    </header>

    <div class="navbar__overlay" aria-hidden="true"></div>
  `;
}
