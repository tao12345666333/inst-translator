import { defineConfig } from 'vite'
import webExtension from 'vite-plugin-web-extension'
import { viteStaticCopy } from 'vite-plugin-static-copy'

export default defineConfig({
  plugins: [
    webExtension({
      manifest: 'manifest.json',
      watchFilePaths: ['src', 'icons'],
      additionalInputs: [
        'src/frame-boot.ts',
        'src/popup.ts'
      ]
    }),
    viteStaticCopy({
      targets: [
        { src: 'icons/*', dest: '.' },
        { src: 'src/frame.html', dest: '.' },
        { src: 'src/popup.html', dest: '.' }
      ]
    })
  ],
  build: {
    sourcemap: false,
    outDir: 'dist',
    emptyOutDir: true
  }
})
