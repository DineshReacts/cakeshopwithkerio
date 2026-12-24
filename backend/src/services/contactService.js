import crypto from 'crypto';
import { updateJsonFile } from '../utils/fileStorage.js';

const CONTACTS_FILE = 'contacts.json';

export async function saveContactMessage({ name, email, phone, message }) {
  const entry = {
    id: `MSG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    name: name.trim(),
    email: email.trim(),
    phone: (phone || '').trim(),
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };

  await updateJsonFile(CONTACTS_FILE, [], (contacts) => {
    contacts.push(entry);
    return contacts;
  });

  return entry;
}
