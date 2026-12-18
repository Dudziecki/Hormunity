export function lockPageScroll() {
  const html = document.documentElement;
  const body = document.body;
  const scrollbarWidth = window.innerWidth - html.clientWidth;

  html.style.overflow = "hidden";
  body.style.overflow = "hidden";
  body.style.paddingRight = scrollbarWidth > 0 ? `${scrollbarWidth}px` : "";
}

export function unlockPageScroll() {
  const html = document.documentElement;
  const body = document.body;

  html.style.overflow = "";
  body.style.overflow = "";
  body.style.paddingRight = "";
}

export function bindEscapeToClose(isOpen, close) {
  const handleKeydown = (event) => {
    if (event.key === "Escape" && isOpen()) {
      close();
    }
  };

  document.addEventListener("keydown", handleKeydown);

  return () => {
    document.removeEventListener("keydown", handleKeydown);
  };
}
