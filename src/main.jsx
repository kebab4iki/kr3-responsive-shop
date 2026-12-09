import { createRoot } from 'react-dom/client';
import { App, resolveRoute } from './app';
import { categoriesById, findCategory } from './catalog-data';
import { gtaStandardId } from './new-catalog-products';
import { showPracticeExample } from './product-tools';
import { getSeo } from './seo';
import { pageUrl, productsById, standalone } from './shop';

const { pathname, search, hash } = window.location;
const query = new URLSearchParams(search);
const requestedPage = standalone ? query.get('page') : pathname.split('/').pop()?.replace(/\.html$/, '');
const route = resolveRoute(requestedPage, query);
let redirect;

if (import.meta.env.PROD && !standalone) {
  if (requestedPage === 'product' && productsById.has(query.get('id'))) {
    redirect = pageUrl('product', { id: query.get('id') });
  }
  if (requestedPage === 'category') {
    const category = findCategory(query.get('category') ?? query.get('id'));
    if (category?.id && categoriesById.has(category.id)) redirect = pageUrl('category', { id: category.id });
  }
  if (requestedPage === 'order' || requestedPage === 'application') redirect = pageUrl('cart');
}

if (redirect) {
  window.location.replace(redirect + hash);
} else {
  if (!import.meta.env.PROD || standalone) document.title = getSeo(route.entry, route.query).title;
  if (route.entry === 'index') showPracticeExample(productsById.get(gtaStandardId));
  createRoot(document.getElementById('root')).render(<App {...route} />);
}
