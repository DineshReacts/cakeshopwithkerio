import { Product } from '../models/Product.js';

function toSingleString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function getAllProducts({ category, search, featured } = {}) {
  const filter = {};
  const categoryStr = toSingleString(category);
  const searchStr = toSingleString(search);
  const isFeaturedOnly = toSingleString(featured) === 'true';

  if (categoryStr) {
    filter.category = new RegExp(`^${escapeRegex(categoryStr)}$`, 'i');
  }

  if (isFeaturedOnly) {
    filter.featured = true;
  }

  if (searchStr) {
    const safeRegex = new RegExp(escapeRegex(searchStr), 'i');
    filter.$or = [
      { name: safeRegex },
      { description: safeRegex },
      { subCategory: safeRegex },
    ];
  }

  return Product.find(filter).select('-_id').sort({ category: 1, name: 1 }).lean();
}

export async function getProductById(id) {
  if (typeof id !== 'string' || !id.trim()) return null;
  return Product.findOne({ id: id.trim() }).select('-_id').lean();
}

export async function getCategories() {
  const categories = await Product.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $project: { _id: 0, name: '$_id', count: 1 } },
    { $sort: { name: 1 } },
  ]);
  return categories;
}
