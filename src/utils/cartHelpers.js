import { products } from "../data/products.js";

export function findProductById(productId) {
  return products.find((product) => product.id === productId) || null;
}

export function addToCartById(productId, cartStore, onAdded) {
  const product = findProductById(productId);
  if (!product) return;

  cartStore.addItem(product);
  if (typeof onAdded === "function") {
    onAdded(product);
  }
}
