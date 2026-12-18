import EmblaCarousel from "embla-carousel";

export function initProductsSlider() {
  const emblaNode = document.querySelector("#products-embla");
  if (!emblaNode) return;

  const emblaApi = EmblaCarousel(emblaNode, {
    align: "center",
    loop: true,
    skipSnaps: false,
    containScroll: "trimSnaps",
    dragFree: false,
  });

  const TWEEN_FACTOR_BASE = 0.4;
  let tweenFactor = 0;
  let tweenNodes = [];

  const setTweenFactor = () => {
    tweenFactor = TWEEN_FACTOR_BASE * emblaApi.scrollSnapList().length;
  };

  const tweenScale = (api, eventName) => {
    const engine = api.internalEngine();
    const scrollProgress = api.scrollProgress();
    const slidesInView = api.slidesInView();
    const isScrollEvent = eventName === "scroll";

    api.scrollSnapList().forEach((scrollSnap, snapIndex) => {
      let diffToTarget = scrollSnap - scrollProgress;
      const slidesInSnap = engine.slideRegistry[snapIndex];

      slidesInSnap.forEach((slideIndex) => {
        if (isScrollEvent && !slidesInView.includes(slideIndex)) return;

        if (engine.options.loop) {
          engine.slideLooper.loopPoints.forEach((loopItem) => {
            const target = loopItem.target();
            if (slideIndex === loopItem.index && target !== 0) {
              const sign = Math.sign(target);
              if (sign === -1) diffToTarget = scrollSnap - (1 + scrollProgress);
              if (sign === 1) diffToTarget = scrollSnap + (1 - scrollProgress);
            }
          });
        }

        const tweenValue = 1 - Math.abs(diffToTarget * tweenFactor);
        const scale = Math.max(0, Math.min(1, tweenValue));

        const tweenNode = tweenNodes[slideIndex];
        if (tweenNode) {
          tweenNode.style.transform = `scale(${scale})`;
        }
      });
    });
  };

  const initializeTweenNodes = () => {
    tweenNodes = Array.from(emblaApi.slideNodes()).map((slide) =>
      slide.querySelector(".embla__slide__inner")
    );
    setTweenFactor();
    tweenScale(emblaApi);
  };

  emblaApi.on("init", initializeTweenNodes);
  emblaApi.on("reInit", initializeTweenNodes);
  emblaApi.on("scroll", () => tweenScale(emblaApi, "scroll"));
  emblaApi.on("select", () => tweenScale(emblaApi));

  const prevBtn = document.querySelector(".embla__prev");
  const nextBtn = document.querySelector(".embla__next");

  prevBtn?.addEventListener("click", () => emblaApi.scrollPrev());
  nextBtn?.addEventListener("click", () => emblaApi.scrollNext());
}
