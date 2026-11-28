import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH lets the same code run at the domain root (custom domain / local dev)
// or under a sub-path such as GitHub Pages: https://<user>.github.io/KHI--Tameerat/
// The deploy workflow sets BASE_PATH=/KHI--Tameerat/.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
});
