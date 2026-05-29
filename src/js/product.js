import { setLocalStorage, getLocalStorage } from "./utils.mjs";
import ProductData from "./ProductData.mjs";

const dataSource = new ProductData("tents");

function addProductToCart(product) {
  // 1. Traemos lo que ya esté guardado en el carrito, o creamos una lista vacía si no hay nada
  const cartItems = getLocalStorage("so-cart") || [];
  
  // 2. Agregamos el nuevo producto a esa lista
  cartItems.push(product);
  
  // 3. Guardamos la lista completa en el Local Storage
  setLocalStorage("so-cart", cartItems);
}

// add to cart button event handler
async function addToCartHandler(e) {
  const product = await dataSource.findProductById(e.target.dataset.id);
  addProductToCart(product);
}

// add listener to Add to Cart button
document
  .getElementById("addToCart")
  .addEventListener("click", addToCartHandler);