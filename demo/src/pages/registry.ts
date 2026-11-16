import type { Component } from 'vue'

// every Page<number>.vue under pages/ becomes a page, whatever folder it lives in
const modules = import.meta.glob<{ default: Component }>('./**/Page*.vue', { eager: true })

export const pages: Record<number, Component> = {}
for (const [path, mod] of Object.entries(modules)) {
  const match = /\/Page(\d+)\.vue$/.exec(path)
  if (match) pages[Number(match[1])] = mod.default
}
