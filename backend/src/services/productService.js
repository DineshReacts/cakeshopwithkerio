import { readJsonFile } from '../utils/fileStorage.js';

const PRODUCTS_FILE = 'products.json';

export async function getAllProducts({ category, search, featured } = {}) {
  const products = await readJsonFile(PRODUCTS_FILE, []);
  return products.filter((item) => {
    if (category && item.category.toLowerCase() !== category.toLowerCase()) {
      return false;
    }
    if (featured === 'true' && !item.featured) {
      return false;
    }
    if (search) {
      const q = search.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchSub = (item.subCategory || '').toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchSub) return false;
    }
    return true;
  });
}

export async function getProductById(id) {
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
