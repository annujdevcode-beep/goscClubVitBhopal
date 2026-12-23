import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { app as expressApp } from './server/app';

function expressApiPlugin(): Plugin {
  return {
    name: 'express-api-plugin',
    configureServer(server) {
      server.middlewares.use(expressApp);
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    expressApiPlugin(),
  ],
});
