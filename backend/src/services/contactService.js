import crypto from 'crypto';
import { readJsonFile, writeJsonFile } from '../utils/fileStorage.js';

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

  const contacts = await readJsonFile(CONTACTS_FILE, []);
  contacts.push(entry);
  await writeJsonFile(CONTACTS_FILE, contacts);

  return entry;
}
