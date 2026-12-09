import originalProducts from './products.json';
import { catalogProducts } from './catalog-data';

export { formatPrice } from './product-tools';

export const products = [...catalogProducts, ...originalProducts];
export const productsById = new Map(products.map((product) => [product.id, product]));

export const storeContact = {
  address: 'Пресненская наб., 2, ТРЦ Афимолл Сити, этаж 3',
  hours: '10:00–22:00',
  phone: '+7(999) 916 45 50',
  phoneHref: 'tel:+79999164550',
  email: 'corekitmarket@gmail.com',
};

export const standalone = globalThis.document?.documentElement.hasAttribute('data-corekit-standalone') ?? false;

export function assetUrl(path) {
  return globalThis.corekitAssets?.[path] ?? `${import.meta.env.BASE_URL}${path}`;
}

export function imageUrl(filename) {
  return assetUrl(`images/${filename}`);
}

export function pageUrl(page, params) {
  const query = new URLSearchParams(params);
  if (standalone) {
    query.set('page', page);
    return `?${query}`;
  }
  if (import.meta.env.PROD) {
    if (page === 'index' && !query.size) return './';
    const id = query.get('id');
    if (query.size === 1 && /^[a-z0-9-]+$/.test(id ?? '') && (page === 'product' || page === 'category')) {
      return `${page}-${id}.html`;
    }
  }
  return `${page}.html${query.size ? `?${query}` : ''}`;
}

export function productUrl(product) {
  return pageUrl('product', { id: product.id });
}

export function categoryUrl(id) {
  return pageUrl('category', { id });
}
