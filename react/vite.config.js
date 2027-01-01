import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Hash routing is used in App.jsx, so no server rewrites are required.
// If switching to history routing later, add a Vercel rewrite: /(.*) -> /index.html
export default defineConfig({ plugins: [react()] });
