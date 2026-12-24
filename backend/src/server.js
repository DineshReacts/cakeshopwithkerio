import 'dotenv/config';
import app from './app.js';

const PORT = process.env.PORT || 8000;

if (process.env.NODE_ENV === 'production' && !process.env.FRONTEND_URL) {
  console.warn(
    '[Config Warning] FRONTEND_URL is not set in production. CORS will default to localhost origins.'
  );
}

const server = app.listen(PORT, () => {
  console.log(`GS CAKES & SWEETS API running on http://localhost:${PORT}`);
});

function shutdown(signal) {
  console.log(`[Shutdown] Received ${signal}. Closing HTTP server...`);
  server.close(() => {
    console.log('[Shutdown] Server closed cleanly.');
    process.exit(0);
  });

  // Force exit if connections hang past 10s
  setTimeout(() => {
    console.error('[Shutdown] Forced exit after timeout.');
    process.exit(1);
  }, 10000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
