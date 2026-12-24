import 'dotenv/config';
import app from './app.js';
import { connectDB, disconnectDB } from './config/db.js';

const PORT = process.env.PORT || 8000;

if (process.env.NODE_ENV === 'production' && !process.env.FRONTEND_URL) {
  console.warn(
    '[Config Warning] FRONTEND_URL is not set in production. CORS will default to localhost origins.'
  );
}

let server;

async function startServer() {
  try {
    await connectDB();
    server = app.listen(PORT, () => {
      console.log(`GS CAKES & SWEETS API running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('[Startup Error]', err.message);
    process.exit(1);
  }
}

async function shutdown(signal) {
  console.log(`[Shutdown] Received ${signal}. Closing server and database...`);
  const forceTimer = setTimeout(() => {
    console.error('[Shutdown] Forced exit after timeout.');
    process.exit(1);
  }, 10000);
  forceTimer.unref();

  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await disconnectDB();
  console.log('[Shutdown] Closed cleanly.');
  process.exit(0);
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

startServer();
