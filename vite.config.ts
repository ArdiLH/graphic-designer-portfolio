import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/graphic-designer-portfolio/',
  plugins: [react()],
});
