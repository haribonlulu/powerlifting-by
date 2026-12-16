import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const rawBase = process.env.VITE_BASE_PATH?.trim() || '/';
const withLeadingSlash = rawBase.startsWith('/') ? rawBase : `/${rawBase}`;
const base = withLeadingSlash.endsWith('/')
  ? withLeadingSlash
  : `${withLeadingSlash}/`;

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
});
