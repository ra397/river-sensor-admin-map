import { defineConfig } from 'vite';

export default defineConfig({
    base: '/map/',
    build: {
        assetsInlineLimit: (filePath) => filePath.endsWith('.svg') ? false : undefined,
    },
    server: {
        proxy: {
            '/api2': {
                target: 'https://localhost:443',
                changeOrigin: true,
                secure: false,
            },
        },
    },
});