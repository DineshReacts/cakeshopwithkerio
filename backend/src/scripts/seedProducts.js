import 'dotenv/config';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB, disconnectDB } from '../config/db.js';
import { Product } from '../models/Product.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PRODUCTS_PATH = path.resolve(__dirname, '../data/products.json');

async function seedProducts() {
  try {
    await connectDB();
    const raw = await fs.readFile(PRODUCTS_PATH, 'utf-8');
    const products = JSON.parse(raw);

    if (!Array.isArray(products) || products.length === 0) {
      throw new Error('products.json is empty or invalid.');
    }

    const operations = products.map((product) => ({
      updateOne: {
        filter: { id: product.id },
        update: { $set: product },
        upsert: true,
      },
    }));

    const result = await Product.bulkWrite(operations);
    console.log(
      `[Seed] Products synced — inserted: ${result.upsertedCount}, modified: ${result.modifiedCount}, matched: ${result.matchedCount}, total in file: ${products.length}`
    );
  } catch (err) {
    console.error('[Seed Error]', err.message);
    process.exitCode = 1;
  } finally {
    await disconnectDB();
  }
}

seedProducts();
