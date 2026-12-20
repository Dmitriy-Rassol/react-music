import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, normalizePath } from 'vite'

function readPlaylist() {
  const audio = new URL('./public/audio/', import.meta.url)
  const covers = new Set(readdirSync(new URL('./public/covers/', import.meta.url)))

  return readdirSync(audio, { withFileTypes: true })
    .filter(file => file.isFile() && /\.mp3$/i.test(file.name))
    .map(file => {
      const name = file.name.slice(0, -4)
      const cover = name + '.png'
      return {
        title: name.charAt(0).toUpperCase() + name.slice(1),
        url: 'audio/' + encodeURIComponent(file.name),
        cover: covers.has(cover) ? 'covers/' + encodeURIComponent(cover) : null,
      }
    })
    .sort((a, b) => a.title.localeCompare(b.title, 'ru', { numeric: true }))
}

export default defineConfig({
  define: { __PLAYLIST__: JSON.stringify(readPlaylist()) },
  plugins: [
    react(),
    {
      name: 'refresh-playlist',
      configureServer(server) {
        const root = normalizePath(fileURLToPath(new URL('./public/', import.meta.url)))
        server.watcher.on('all', (event, path) => {
          if (event !== 'add' && event !== 'unlink') return
          if (normalizePath(path).startsWith(root) && /\.(mp3|png)$/i.test(path)) void server.restart()
        })
      },
    },
  ],
})

