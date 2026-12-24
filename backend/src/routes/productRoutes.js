import { Router } from 'express';
import {
  listProducts,
  getProduct,
  listCategories,
} from '../controllers/productController.js';

const router = Router();

router.get('/products', listProducts);
router.get('/products/:id', getProduct);
router.get('/categories', listCategories);

export default router;
