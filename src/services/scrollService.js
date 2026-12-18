export function initScrollEffect() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  let ticking = false;

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;

      window.requestAnimationFrame(() => {
        navbar.classList.toggle("navbar--scrolled", window.scrollY > 50);
        ticking = false;
      });

      ticking = true;
    },
    { passive: true }
  );
}
