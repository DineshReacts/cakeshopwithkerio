import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../data');

/**
 * In-memory per-file write queue to serialize writes and prevent race conditions
 * or partial/corrupted JSON writes.
 */
const writeQueues = new Map();

function enqueueWrite(filePath, task) {
  const prev = writeQueues.get(filePath) || Promise.resolve();
  const next = prev.then(task, task);
  writeQueues.set(filePath, next);
  return next;
}

/**
 * Storage interface for JSON files.
 * Note: On ephemeral filesystems (such as Render free tier), local JSON files
 * reset on redeploy or instance spin-down. This module exposes async read/write
 * methods so it can be swapped for a persistent database (e.g. PostgreSQL,
 * Supabase, or cloud object storage) without changing controllers or services.
 */
export async function readJsonFile(filename, fallback = []) {
  const filePath = path.join(DATA_DIR, filename);
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') {
      await writeJsonFile(filename, fallback);
      return fallback;
    }
    throw err;
  }
}

export async function writeJsonFile(filename, data) {
  const filePath = path.join(DATA_DIR, filename);
  const tempPath = `${filePath}.${Date.now()}.tmp`;

  return enqueueWrite(filePath, async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const json = JSON.stringify(data, null, 2);
    await fs.writeFile(tempPath, json, 'utf-8');
    await fs.rename(tempPath, filePath);
  });
}
