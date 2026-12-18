import product1Img from "../assets/images/product-1.png";
import product2Img from "../assets/images/product-2.png";
import product3Img from "../assets/images/product-3.png";
import product4Img from "../assets/images/product-4.png";
import product5Img from "../assets/images/product-5.png";

export const products = [
  {
    id: 1,
    name: "Saccharomyces boulardi",
    description: "Monoglyceride fish oil",
    price: 245.99,
    oldPrice: null,
    discount: null,
    badge: null,
    image: product1Img,
    isFavorite: false,
  },
  {
    id: 2,
    name: "Micellized",
    description: "Vitamin A",
    price: 24.99,
    oldPrice: null,
    discount: null,
    badge: {
      text: "Popular",
      color: "#e5a749",
    },
    image: product2Img,
    isFavorite: false,
  },
  {
    id: 3,
    name: "Saccharomyces boulardi",
    description: "Monoglyceride fish oil",
    price: 25.99,
    oldPrice: 44.99,
    discount: "50% off",
    badge: {
      text: "50% off",
      color: "#658754",
    },
    image: product3Img,
    isFavorite: false,
    isFeatured: true,
  },
  {
    id: 4,
    name: "Detox boost",
    description: "Glutathione production",
    price: 245.99,
    oldPrice: null,
    discount: null,
    badge: null,
    image: product4Img,
    isFavorite: true,
  },
  {
    id: 5,
    name: "Saccharomyces boulardi",
    description: "Monoglyceride fish oil",
    price: 245.99,
    oldPrice: 324.99,
    discount: "25% off",
    badge: {
      text: "25% off",
      color: "#658754",
    },
    image: product5Img,
    isFavorite: true,
  },
];
