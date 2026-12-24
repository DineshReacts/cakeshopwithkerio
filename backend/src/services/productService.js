import { readJsonFile } from '../utils/fileStorage.js';

const PRODUCTS_FILE = 'products.json';

function toSingleString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export async function getAllProducts({ category, search, featured } = {}) {
  const products = await readJsonFile(PRODUCTS_FILE, []);
  const categoryStr = toSingleString(category).toLowerCase();
  const searchStr = toSingleString(search).toLowerCase();
  const isFeaturedOnly = toSingleString(featured) === 'true';

  return products.filter((item) => {
    if (categoryStr && item.category.toLowerCase() !== categoryStr) {
      return false;
    }
    if (isFeaturedOnly && !item.featured) {
      return false;
    }
    if (searchStr) {
      const matchName = item.name.toLowerCase().includes(searchStr);
      const matchDesc = item.description.toLowerCase().includes(searchStr);
      const matchSub = (item.subCategory || '').toLowerCase().includes(searchStr);
      if (!matchName && !matchDesc && !matchSub) return false;
    }
    return true;
  });
}

export async function getProductById(id) {
  if (typeof id !== 'string' || !id.trim()) return null;
  const products = await readJsonFile(PRODUCTS_FILE, []);
  return products.find((item) => item.id === id) || null;
}

export async function getCategories() {
  const products = await readJsonFile(PRODUCTS_FILE, []);
  const map = new Map();
  for (const product of products) {
    const key = product.category;
    if (!map.has(key)) {
      map.set(key, { name: key, count: 0 });
    }
    map.get(key).count += 1;
  }
  return Array.from(map.values());
}
