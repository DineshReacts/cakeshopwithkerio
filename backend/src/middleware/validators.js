const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^[6-9]\d{9}$/;

export function validateOrderPayload(req, res, next) {
  const { items, customer } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Order must contain at least one item.',
    });
  }

  for (const item of items) {
    if (!item.productId || typeof item.productId !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Each item must include a valid productId.',
      });
    }
    if (
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 50
    ) {
      return res.status(400).json({
        success: false,
        message: 'Item quantity must be an integer between 1 and 50.',
      });
    }
  }

  if (!customer || typeof customer !== 'object') {
    return res.status(400).json({
      success: false,
      message: 'Customer details are required.',
    });
  }

  const { name, mobile, email, address, deliveryDate, deliveryTime } = customer;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid customer name.',
    });
  }

  const cleanMobile = String(mobile || '').replace(/\D/g, '').slice(-10);
  if (!MOBILE_REGEX.test(cleanMobile)) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid 10-digit Indian mobile number.',
    });
  }
  customer.mobile = cleanMobile;

  if (!email || !EMAIL_REGEX.test(String(email).trim())) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid email address.',
    });
  }

  if (!address || typeof address !== 'string' || address.trim().length < 10) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a complete delivery address (at least 10 characters).',
    });
  }

  if (!deliveryDate || typeof deliveryDate !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Please select a delivery date.',
    });
  }

  if (!deliveryTime || typeof deliveryTime !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Please select a delivery time slot.',
    });
  }

  next();
}

export function validateContactPayload(req, res, next) {
  const { name, email, message } = req.body || {};

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: 'Please enter your name (at least 2 characters).',
    });
  }

  if (!email || !EMAIL_REGEX.test(String(email).trim())) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid email address.',
    });
  }

  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a message (at least 10 characters).',
    });
  }

  next();
}
