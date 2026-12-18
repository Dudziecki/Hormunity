import {
  lockPageScroll,
  unlockPageScroll,
  bindEscapeToClose,
} from "../utils/modalUtils.js";

export function initMobileMenu() {
  const mobileBtn = document.querySelector(".navbar__btn--mobile");
  const nav = document.querySelector(".navbar__nav");
  const overlay = document.querySelector(".navbar__overlay");

  if (!mobileBtn || !nav || !overlay) return;

  const isOpen = () => nav.classList.contains("navbar__nav--open");

  const setMenuState = (open) => {
    nav.classList.toggle("navbar__nav--open", open);
    mobileBtn.setAttribute("aria-expanded", String(open));
    mobileBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    overlay.classList.toggle("navbar__overlay--open", open);
    overlay.setAttribute("aria-hidden", String(!open));

    if (open) {
      lockPageScroll();
      return;
    }

    unlockPageScroll();
  };

  const closeMenu = () => setMenuState(false);
  const unbindEscape = bindEscapeToClose(isOpen, closeMenu);

  mobileBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    setMenuState(!isOpen());
  });

  overlay.addEventListener("click", closeMenu);

  document.addEventListener("click", (event) => {
    if (!isOpen()) return;
    if (nav.contains(event.target) || mobileBtn.contains(event.target)) return;
    closeMenu();
  });

  nav.addEventListener("click", (event) => {
    if (!event.target.closest(".navbar__link")) return;
    if (window.innerWidth <= 1286) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1286 && isOpen()) {
      closeMenu();
    }
  });

  return () => {
    unbindEscape();
  };
}
