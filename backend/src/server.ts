import { createApp } from './app.js';
import { env } from './config/env.js';
import { dbManager } from './config/database.js';

async function bootstrap() {
  const app = createApp();

  // Attempt database connection check
  await dbManager.connect();

  const server = app.listen(env.PORT, () => {
    console.log('====================================================');
    console.log(`🚀 SiteLens AI Backend API running on port ${env.PORT}`);
    console.log(`📡 Local URL:        http://localhost:${env.PORT}`);
    console.log(`🩺 Health check:     http://localhost:${env.PORT}/api/health`);
    console.log(`🔐 Auth status:      http://localhost:${env.PORT}/api/auth/status`);
    console.log(`🌐 Allowed frontend: ${env.FRONTEND_URL}`);
    console.log(`🛠️  Environment:      ${env.NODE_ENV}`);
    console.log('====================================================');
  });

  const shutdown = (signal: string) => {
    console.log(`\nReceived ${signal}. Shutting down SiteLens server gracefully...`);
    server.close(() => {
      console.log('SiteLens HTTP server closed.');
      void dbManager.disconnect().finally(() => process.exit(0));
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

bootstrap().catch((err) => {
  console.error('Fatal error during backend bootstrap:', err);
  process.exit(1);
});
