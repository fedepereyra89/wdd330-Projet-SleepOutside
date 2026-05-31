import { renderListWithTemplate } from './utils.mjs';

const baseURL = import.meta.env.VITE_SERVER_URL;

function productCardTemplate(product) {
  let imgSrc = product.Images.PrimaryMedium;
  let fullImgUrl = '';

  // Si la API ya nos manda la URL completa (empieza con http), la usamos directamente
  if (imgSrc.startsWith('http')) {
    fullImgUrl = imgSrc;
  } else {
    // Si viene con puntos relativos antiguos, los limpiamos y sumamos la baseURL
    if (imgSrc.startsWith('../')) {
      imgSrc = imgSrc.replace('../', '/');
    }
    fullImgUrl = `${baseURL}${imgSrc}`;
  }

  return `<li class='product-card'>
    <a href='/product_pages/?product=${product.Id}'>
      <img src='${fullImgUrl}' alt='Image of ${product.Name}'>
      <h2 class='card__brand'>${product.Brand.Name}</h2>
      <h3 class='card__name'>${product.NameWithoutBrand}</h3>
      <p class='product-card__price'>$${product.FinalPrice}</p>
    </a>
  </li>`;
}

export default class ProductList {
  constructor(category, dataSource, listElement) {
    this.category = category;
    this.dataSource = dataSource;
    this.listElement = listElement;
  }

  async init() {
    const list = await this.dataSource.getData(this.category);
    this.renderList(list);
  }

  renderList(list) {
    renderListWithTemplate(productCardTemplate, this.listElement, list);
  }
}