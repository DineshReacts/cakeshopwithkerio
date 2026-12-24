import crypto from 'crypto';
import { Contact } from '../models/Contact.js';

export async function saveContactMessage({ name, email, phone, message }) {
  const created = await Contact.create({
    id: `MSG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    name: name.trim(),
    email: email.trim(),
    phone: (phone || '').trim(),
    message: message.trim(),
  });

  const obj = created.toObject();
  delete obj._id;
  return obj;
}
