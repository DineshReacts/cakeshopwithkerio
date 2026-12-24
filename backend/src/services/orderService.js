import crypto from 'crypto';
import { Order } from '../models/Order.js';
import { getProductById } from './productService.js';

const DELIVERY_FEE = 50;
const FREE_DELIVERY_THRESHOLD = 1000;

function generateOrderId() {
  const datePart = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .format(new Date())
    .replace(/-/g, '');
  const randomPart = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `GS-${datePart}-${randomPart}`;
}

export async function createOrder(payload) {
  const { items, customer } = payload;

  const verifiedItems = [];
  let subtotal = 0;

  for (const item of items) {
    const product = await getProductById(item.productId);
    if (!product) {
      const err = new Error(`Product not found: ${item.productId}`);
      err.statusCode = 400;
      throw err;
    }

    // Resolve price strictly from server-side MongoDB product data
    let unitPrice = product.price;
    let selectedWeight = product.weight;

    if (
      typeof item.weight === 'string' &&
      item.weight.trim() &&
      Array.isArray(product.weights)
    ) {
      const weightOption = product.weights.find(
        (w) => w.label.toLowerCase() === item.weight.trim().toLowerCase()
      );
      if (!weightOption) {
        const err = new Error(
          `Invalid weight "${item.weight}" for product "${product.name}"`
        );
        err.statusCode = 400;
        throw err;
      }
      unitPrice = weightOption.price;
      selectedWeight = weightOption.label;
    }

    const lineTotal = unitPrice * item.quantity;
    subtotal += lineTotal;

    verifiedItems.push({
      productId: product.id,
      name: product.name,
      category: product.category,
      weight: selectedWeight,
      quantity: item.quantity,
      unitPrice,
      lineTotal,
      image: product.image,
    });
  }

  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryFee;

  const created = await Order.create({
    orderId: generateOrderId(),
    status: 'confirmed',
    items: verifiedItems,
    pricing: {
      subtotal,
      deliveryFee,
      total,
      currency: 'INR',
    },
    customer: {
      name: customer.name.trim(),
      mobile: customer.mobile.trim(),
      email: customer.email.trim(),
      address: customer.address.trim(),
      deliveryDate: customer.deliveryDate,
      deliveryTime: customer.deliveryTime,
      instructions: (customer.instructions || '').trim(),
    },
  });

  const obj = created.toObject();
  delete obj._id;
  return obj;
}

export async function getOrderById(orderId) {
  if (typeof orderId !== 'string' || !orderId.trim()) return null;
  return Order.findOne({ orderId: orderId.trim() }).select('-_id').lean();
}
