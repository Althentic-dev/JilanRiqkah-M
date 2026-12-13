import { readFile } from 'node:fs/promises'
import sharp from 'sharp'

const source = await readFile('public/icon.svg')

const sizes = [
  { file: 'public/pwa-192x192.png', size: 192 },
  { file: 'public/pwa-512x512.png', size: 512 },
  { file: 'public/apple-touch-icon-180x180.png', size: 180 },
  { file: 'public/favicon-32x32.png', size: 32 },
]

for (const { file, size } of sizes) {
  await sharp(source, { density: 384 }).resize(size, size).png().toFile(file)
}

const inner = await sharp(source, { density: 384 }).resize(410, 410).png().toBuffer()
await sharp({
  create: { width: 512, height: 512, channels: 4, background: '#0C4A6E' },
})
  .composite([{ input: inner, top: 51, left: 51 }])
  .png()
  .toFile('public/maskable-icon-512x512.png')

console.log('PWA icons generated.')
