const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^[6-9]\d{9}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export const ALLOWED_TIME_SLOTS = [
  '10:00 AM – 12:00 PM',
  '12:00 PM – 3:00 PM',
  '3:00 PM – 6:00 PM',
  '6:00 PM – 9:00 PM',
];

function getTodayIST() {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(new Date()); // YYYY-MM-DD in IST
}

function isValidFutureOrTodayDate(dateStr) {
  if (typeof dateStr !== 'string' || !DATE_REGEX.test(dateStr)) {
    return false;
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  const parsed = new Date(Date.UTC(y, m - 1, d));
  if (
    parsed.getUTCFullYear() !== y ||
    parsed.getUTCMonth() !== m - 1 ||
    parsed.getUTCDate() !== d
  ) {
    return false;
  }
  return dateStr >= getTodayIST();
}

function extractIndianMobile(raw) {
  if (typeof raw !== 'string' && typeof raw !== 'number') return '';
  return String(raw).replace(/\D/g, '').slice(-10);
}

export function validateOrderPayload(req, res, next) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      message: 'Request body must be a JSON object.',
    });
  }

  const { items, customer } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Order must contain at least one item.',
    });
  }

  if (items.length > 20) {
    return res.status(400).json({
      success: false,
      message: 'An order cannot contain more than 20 distinct items.',
    });
  }

  for (const item of items) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      return res.status(400).json({
        success: false,
        message: 'Each item must be a valid object.',
      });
    }
    if (!item.productId || typeof item.productId !== 'string' || item.productId.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Each item must include a valid productId.',
      });
    }
    if (
      item.weight !== undefined &&
      item.weight !== null &&
      (typeof item.weight !== 'string' || !item.weight.trim() || item.weight.length > 20)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Item weight must be a valid string.',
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

  if (!customer || typeof customer !== 'object' || Array.isArray(customer)) {
    return res.status(400).json({
      success: false,
      message: 'Customer details are required.',
    });
  }

  const { name, mobile, email, address, deliveryDate, deliveryTime, instructions } = customer;

  if (!name || typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid customer name (2–100 characters).',
    });
  }

  const cleanMobile = extractIndianMobile(mobile);
  if (!MOBILE_REGEX.test(cleanMobile)) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid 10-digit Indian mobile number.',
    });
  }
  customer.mobile = cleanMobile;

  if (
    !email ||
    typeof email !== 'string' ||
    email.trim().length > 254 ||
    !EMAIL_REGEX.test(email.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid email address.',
    });
  }

  if (
    !address ||
    typeof address !== 'string' ||
    address.trim().length < 10 ||
    address.trim().length > 500
  ) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a complete delivery address (10–500 characters).',
    });
  }

  if (!isValidFutureOrTodayDate(deliveryDate)) {
    return res.status(400).json({
      success: false,
      message: 'Please select a valid delivery date (today or later in IST, YYYY-MM-DD).',
    });
  }

  if (typeof deliveryTime !== 'string' || !ALLOWED_TIME_SLOTS.includes(deliveryTime)) {
    return res.status(400).json({
      success: false,
      message: 'Please select a valid delivery time slot.',
    });
  }

  if (
    instructions !== undefined &&
    instructions !== null &&
    (typeof instructions !== 'string' || instructions.length > 500)
  ) {
    return res.status(400).json({
      success: false,
      message: 'Special instructions must be text under 500 characters.',
    });
  }

  next();
}

export function validateContactPayload(req, res, next) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      message: 'Request body must be a JSON object.',
    });
  }

  const { name, email, phone, message } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
    return res.status(400).json({
      success: false,
      message: 'Please enter your name (2–100 characters).',
    });
  }

  if (
    !email ||
    typeof email !== 'string' ||
    email.trim().length > 254 ||
    !EMAIL_REGEX.test(email.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid email address.',
    });
  }

  if (phone !== undefined && phone !== null && String(phone).trim() !== '') {
    if (typeof phone !== 'string' || phone.trim().length > 20) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid 10-digit Indian mobile number.',
      });
    }
    const cleanPhone = extractIndianMobile(phone);
    if (!MOBILE_REGEX.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid 10-digit Indian mobile number.',
      });
    }
    req.body.phone = cleanPhone;
  } else {
    req.body.phone = '';
  }

  if (
    !message ||
    typeof message !== 'string' ||
    message.trim().length < 10 ||
    message.trim().length > 2000
  ) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a message (10–2000 characters).',
    });
  }

  next();
}
