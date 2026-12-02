import {defineConfig} from 'vitest/config';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
    plugins: [ react() ],
    test: {
        environment: 'jsdom',
    },
    server: {
        open: true,
        port: 5173,  // сменили порт
        host: true,
    }
});
