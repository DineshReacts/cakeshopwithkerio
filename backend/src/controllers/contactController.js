import * as contactService from '../services/contactService.js';

export async function submitContact(req, res, next) {
  try {
    const saved = await contactService.saveContactMessage(req.body);
    res.status(201).json({
      success: true,
      message: 'Thank you for contacting GS CAKES & SWEETS! We will get back to you shortly.',
      data: { id: saved.id, createdAt: saved.createdAt },
    });
  } catch (err) {
    next(err);
  }
}
