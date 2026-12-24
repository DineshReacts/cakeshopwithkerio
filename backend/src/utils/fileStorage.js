import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../data');

/**
 * In-memory per-file write queue to serialize writes and read-modify-write
 * updates, preventing race conditions and partial/corrupted JSON writes.
 */
const writeQueues = new Map();

function enqueueFileTask(filePath, task) {
  const prev = writeQueues.get(filePath) || Promise.resolve();
  const next = prev.then(task, task);
  writeQueues.set(filePath, next);
  return next;
}

async function readOrFallback(filePath, fallback) {
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') {
      return structuredClone(fallback);
    }
    throw err;
  }
}

async function writeAtomic(filePath, data) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tempPath = `${filePath}.${crypto.randomUUID()}.tmp`;
  const json = JSON.stringify(data, null, 2);
  try {
    await fs.writeFile(tempPath, json, 'utf-8');
    await fs.rename(tempPath, filePath);
  } catch (err) {
    await fs.rm(tempPath, { force: true }).catch(() => {});
    throw err;
  }
}

/**
 * Storage interface for JSON files.
 * Note: On ephemeral filesystems (such as Render free tier), local JSON files
 * reset on redeploy or instance spin-down. This module exposes async read/write/update
 * methods so it can be swapped for a persistent database (e.g. PostgreSQL,
 * Supabase, or cloud object storage) without changing controllers or services.
 */
export async function readJsonFile(filename, fallback = []) {
  const filePath = path.join(DATA_DIR, filename);
  return enqueueFileTask(filePath, async () => {
    try {
      const raw = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(raw);
    } catch (err) {
      if (err.code === 'ENOENT') {
        await writeAtomic(filePath, fallback);
        return structuredClone(fallback);
      }
      throw err;
    }
  });
}

export async function writeJsonFile(filename, data) {
  const filePath = path.join(DATA_DIR, filename);
  return enqueueFileTask(filePath, () => writeAtomic(filePath, data));
}

export async function updateJsonFile(filename, fallback, updater) {
  const filePath = path.join(DATA_DIR, filename);
  return enqueueFileTask(filePath, async () => {
    const current = await readOrFallback(filePath, fallback);
    const updated = await updater(current);
    await writeAtomic(filePath, updated);
    return updated;
  });
}
