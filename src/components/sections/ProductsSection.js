import { products } from "../../data/products.js";
import { createProductCard } from "../product/ProductCard.js";
import { arrowLeftIcon, arrowRightIcon } from "../shared/icons.js";

export function createProductsSection() {
  return `
    <section class="products-section">
      <div class="container products-section__header-container">
        <div class="products-section__titles">
          <p class="products-section__subtitle">
            <span class="products-section__dot"></span> Best seller
          </p>
          <h2 class="products-section__title">
            Highlighted <em>Products</em>
          </h2>
        </div>
        <a href="#shop" class="products-section__visit-btn">Visit shop</a>
      </div>

      <div class="embla" id="products-embla">
        <div class="embla__container">
          ${products
            .map(
              (product) => `
             <div class="embla__slide">
          <div class="embla__slide__inner">
          ${createProductCard(product)}
        </div>
      </div>
    `
            )
            .join("")}
  </div>
      <button class="embla__prev" aria-label="Previous slide">
        ${arrowLeftIcon}
      </button>
      <button class="embla__next" aria-label="Next slide">
        ${arrowRightIcon}
      </button>
  </div>      
      
    </section>
  `;
}
