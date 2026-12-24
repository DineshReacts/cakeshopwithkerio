import 'dotenv/config';
import app from './app.js';
import { connectDB, disconnectDB } from './config/db.js';

const PORT = Number(process.env.PORT) || 10000;
const HOST = '0.0.0.0';
const DB_RETRY_INTERVAL_MS = 15000;

if (process.env.NODE_ENV === 'production' && !process.env.FRONTEND_URL) {
  console.warn(
    '[Config Warning] FRONTEND_URL is not set in production. CORS will default to localhost origins.'
  );
}

let retryTimer = null;
let isShuttingDown = false;

async function connectWithRetry() {
  if (isShuttingDown) return;
  try {
    await connectDB();
  } catch (err) {
    console.error(`[MongoDB Error] ${err.message}`);
    if (!isShuttingDown) {
      console.log(`[MongoDB] Retrying connection in ${DB_RETRY_INTERVAL_MS / 1000}s...`);
      retryTimer = setTimeout(connectWithRetry, DB_RETRY_INTERVAL_MS);
      retryTimer.unref();
    }
  }
}

// Bind HTTP port immediately so Render port scan detects 0.0.0.0:PORT without timeout
const server = app.listen(PORT, HOST, () => {
  console.log(`GS CAKES & SWEETS API listening on http://${HOST}:${PORT}`);
  connectWithRetry();
});

async function shutdown(signal) {
  isShuttingDown = true;
  clearTimeout(retryTimer);
  console.log(`[Shutdown] Received ${signal}. Closing server and database...`);

  const forceTimer = setTimeout(() => {
    console.error('[Shutdown] Forced exit after timeout.');
    process.exit(1);
  }, 10000);
  forceTimer.unref();

  await new Promise((resolve) => server.close(resolve));
  await disconnectDB();
  console.log('[Shutdown] Closed cleanly.');
  process.exit(0);
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
