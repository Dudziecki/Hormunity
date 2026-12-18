const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

export function createFocusTrap(container) {
  let previouslyFocused = null;

  const getFocusable = () =>
    Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
      (element) => !element.hasAttribute("hidden")
    );

  const handleKeydown = (event) => {
    if (event.key !== "Tab") return;

    const focusableElements = getFocusable();
    if (focusableElements.length === 0) return;

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
      return;
    }

    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return {
    activate() {
      previouslyFocused = document.activeElement;
      document.addEventListener("keydown", handleKeydown);

      const focusableElements = getFocusable();
      if (focusableElements.length > 0) {
        focusableElements[0].focus();
      }
    },

    deactivate() {
      document.removeEventListener("keydown", handleKeydown);
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus();
      }
    },
  };
}
