import ProductData from "./ProductData.mjs";
import ProductList from "./ProductList.mjs";

// 1. Creamos el proveedor de datos apuntando a la categoría "tents" (carpas)
const dataSource = new ProductData("tents");

// 2. Buscamos el elemento HTML del DOM donde se va a renderizar la lista
// (Asegúrate de que en tu index.html haya una lista con la clase o elemento correspondiente,
// por ahora usamos un querySelector a la lista de productos)
const element = document.querySelector(".product-list");

// 3. Instanciamos la clase ProductList pasándole la categoría, el dataSource y el elemento destino
const listListing = new ProductList("tents", dataSource, element);

// 4. Corremos el método init para arrancar la magia
listListing.init();
