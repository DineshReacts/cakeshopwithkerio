import crypto from 'crypto';

// In-memory store for the sample REST API resource
let items = [
  {
    id: '1',
    name: 'Sample Chocolate Cake Note',
    category: 'Cakes',
    price: 650,
    createdAt: new Date().toISOString(),
  },
];

// GET /api/items - Read all items (supports optional ?category= query filter)
export function getAllItems(req, res) {
  const { category } = req.query;
  const filtered = category
    ? items.filter((item) => item.category.toLowerCase() === category.toLowerCase())
    : items;

  res.status(200).json({
    success: true,
    count: filtered.length,
    data: filtered,
  });
}

// GET /api/items/:id - Read a single item by route parameter
export function getItemById(req, res) {
  const item = items.find((i) => i.id === req.params.id);
  if (!item) {
    return res.status(404).json({
      success: false,
      message: `Item with id "${req.params.id}" not found`,
    });
  }
  res.status(200).json({ success: true, data: item });
}

// POST /api/items - Create a new item from request body
export function createItem(req, res) {
  const { name, category = 'General', price = 0 } = req.body || {};

  if (!name || typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Field "name" is required',
    });
  }

  const parsedPrice = Number(price);
  if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
    return res.status(400).json({
      success: false,
      message: 'Field "price" must be a non-negative number',
    });
  }

  const newItem = {
    id: crypto.randomBytes(4).toString('hex'),
    name: name.trim(),
    category: typeof category === 'string' && category.trim() ? category.trim() : 'General',
    price: parsedPrice,
    createdAt: new Date().toISOString(),
  };

  items.push(newItem);
  res.status(201).json({
    success: true,
    message: 'Item created',
    data: newItem,
  });
}

// PUT /api/items/:id - Update an existing item
export function updateItem(req, res) {
  const idx = items.findIndex((i) => i.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({
      success: false,
      message: `Item with id "${req.params.id}" not found`,
    });
  }

  const { name, category, price } = req.body || {};
  const existing = items[idx];

  let nextName = existing.name;
  if (name !== undefined) {
    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Field "name" must be a non-empty string',
      });
    }
    nextName = name.trim();
  }

  let nextPrice = existing.price;
  if (price !== undefined) {
    const parsedPrice = Number(price);
    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      return res.status(400).json({
        success: false,
        message: 'Field "price" must be a non-negative number',
      });
    }
    nextPrice = parsedPrice;
  }

  items[idx] = {
    ...existing,
    name: nextName,
    category:
      category !== undefined && typeof category === 'string' && category.trim()
        ? category.trim()
        : existing.category,
    price: nextPrice,
    updatedAt: new Date().toISOString(),
  };

  res.status(200).json({
    success: true,
    message: 'Item updated',
    data: items[idx],
  });
}

// DELETE /api/items/:id - Delete an item
export function deleteItem(req, res) {
  const idx = items.findIndex((i) => i.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({
      success: false,
      message: `Item with id "${req.params.id}" not found`,
    });
  }

  const [removed] = items.splice(idx, 1);
  res.status(200).json({
    success: true,
    message: 'Item deleted',
    data: removed,
  });
}
