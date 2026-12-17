import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  build: {
    // 拆包：首屏只等应用逻辑，三方库并行下载并单独长缓存
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('three')) return 'vendor-three';
            if (id.includes('@mediapipe')) return 'vendor-mediapipe';
            if (id.includes('qrcode')) return 'vendor-qrcode';
            return 'vendor';
          }
          return undefined;
        },
      },
    },
    chunkSizeWarningLimit: 900,
  },
});
