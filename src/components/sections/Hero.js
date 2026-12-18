import {
  arrowRightIcon,
  arrowTopRightIcon,
  dnaIcon,
  scienceIcon,
  tubeIcon,
} from "../shared/icons.js";

import flowersImg from "../../assets/images/flowers.png";

export function createHero() {
  return `
    <section class="hero" aria-label="Main hero">
      <div class="hero__bg">
        <img src="${flowersImg}" alt="" class="hero__bg-image" aria-hidden="true" loading="eager">
        <div class="hero__bg-overlay"></div>
      </div>

      <div class="container hero__container">
        <div class="hero__content">
          <div class="hero__badges">
            <span class="badge">${tubeIcon} 10+ functional tests</span>
            <span class="badge">${dnaIcon} Personalized care</span>
            <span class="badge">${scienceIcon} Science-led</span>
          </div>

          <h1 class="hero__title">
            A deeper look into your <em class="hero__title-highlight">health</em> 
              <span class="hero__title-sub">— testing & clinical insight</span>
          </h1>

          <p class="hero__description">
            Comprehensive diagnostics designed to reveal what standard evaluations miss — interpreted by medical experts for meaningful, actionable clarity.
          </p>

          <div class="hero__actions">
            <a href="#start" class="btn btn--primary btn-round">
              Start testing
              <span class="btn__icon">${arrowRightIcon}</span>
            </a>
            <a href="#how" class="btn btn--glass glass btn-round">
              How it works
            </a>
          </div>
        </div>

        <aside class="hero__floating-card" aria-label="Special offer">
          <div class="floating-card__header">
            <span class="floating-card__badge">New</span>
            <span class="floating-card__arrow" aria-hidden="true">${arrowTopRightIcon}</span>
          </div>
          <p class="floating-card__text">Free UPS Ground Shipping on domestic orders over $150.</p>
        </aside>
      </div>
    </section>
  `;
}
