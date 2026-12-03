import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import seoPlugin from './scripts/seo-plugin.js';

// Runs api/chat.js inside `npm run dev`, so the chat works locally without
// the Vercel CLI. Reads GEMINI_API_KEY from .env (server-side only).
// Restart the dev server after editing .env.
function localApi(mode) {
  return {
    name: 'local-api',
    apply: 'serve',
    configureServer(server) {
      const env = loadEnv(mode, process.cwd(), '');
      for (const [key, value] of Object.entries(env)) {
        if (!(key in process.env)) process.env[key] = value;
      }
      server.middlewares.use('/api/chat', async (req, res) => {
        try {
          const mod = await server.ssrLoadModule('/api/chat.js');
          await mod.default(req, res);
        } catch (err) {
          console.error('[local-api]', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Local API error. Check the terminal.' }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => ({ plugins: [react(), localApi(mode), seoPlugin()] }));
