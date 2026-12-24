import * as productService from '../services/productService.js';

export async function listProducts(req, res, next) {
  try {
    const { category, search, featured } = req.query;
    const products = await productService.getAllProducts({
      category,
      search,
      featured,
    });
    res.json({ success: true, count: products.length, data: products });
  } catch (err) {
    next(err);
  }
}

export async function getProduct(req, res, next) {
  try {
    const product = await productService.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

export async function listCategories(req, res, next) {
  try {
    const categories = await productService.getCategories();
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
}
