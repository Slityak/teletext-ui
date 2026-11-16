// Static export: renders demo pages on the server and writes each one as plain HTML + CSS.
// The Vue pages stay the single source; this only turns the library's cell grid into markup,
// and the library's bitmap font into a font file holding the characters the page uses.
//
//   npm run static -- --list           pages that can be exported
//   npm run static -- --all            every page
//   npm run static -- 791 100 201-217  chosen pages and ranges
//
//   npm run static -- --font <file>    the whole bitmap font, for hand-written pages
//
// Options: --out <dir>  --cols <n>  --rows <n>  --no-osd

import { mkdir, readdir, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import opentype from 'opentype.js'
import { createServer } from 'vite'
import { createSSRApp, h, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'

const DEMO = fileURLToPath(new URL('..', import.meta.url))
const SURROUND = '#14086e'
const USAGE = 'Usage: npm run static -- (--all | --list | --font <file> | <page> <from>-<to> ...) [--out <dir>] [--cols <n>] [--rows <n>] [--no-osd]'

function parseArgs(argv) {
  const o = { all: false, list: false, osd: true, out: resolve(DEMO, '../static/pages'), cols: undefined, rows: undefined, font: undefined, picks: [] }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    const value = () => {
      if (argv[i + 1] === undefined) throw new Error(`${a} needs a value`)
      return argv[++i]
    }
    if (a === '--all') o.all = true
    else if (a === '--list') o.list = true
    else if (a === '--no-osd') o.osd = false
    else if (a === '--out') o.out = resolve(value())
    else if (a === '--font') o.font = resolve(value())
    else if (a === '--cols') o.cols = Number(value())
    else if (a === '--rows') o.rows = Number(value())
    else if (/^\d+$/.test(a)) o.picks.push([Number(a), Number(a)])
    else if (/^\d+-\d+$/.test(a)) o.picks.push(a.split('-').map(Number))
    else throw new Error(`Unknown argument: ${a}`)
  }
  return o
}

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Turns one page's cell grid into HTML rows and collects the CSS that markup needs. */
function toMarkup(grid, palette, hasPage) {
  const names = new Map(Object.entries(palette).map(([name, hex]) => [hex, name]))
  const colors = new Map() // class token -> CSS colour
  const token = color => {
    const t = names.get(color) ?? `x${color.toLowerCase().replace(/[^a-z0-9]/g, '')}`
    colors.set(t, color)
    return t
  }
  const used = { fg: new Set(), bg: new Set(), mosaic: new Set(), chars: new Set(), double: false, flash: false, link: false }
  const WHITE = palette.white, BLACK = palette.black

  const fgClass = c => (c === WHITE ? [] : (used.fg.add(token(c)), [`f-${token(c)}`]))
  const bgClass = c => (c === BLACK ? [] : (used.bg.add(token(c)), [`b-${token(c)}`]))
  const open = (tag, classes, link) => {
    const cls = classes.length ? ` class="${classes.join(' ')}"` : ''
    return link ? `<a${cls} href="../${link}/index.html">` : `<${tag}${cls}>`
  }

  const rows = grid.map(row => {
    // runs of neighbouring cells that share their look; blank cells fit any text run on the same background
    const runs = []
    for (const c of row) {
      const link = c.link && hasPage(c.link) ? c.link : 0
      if (c.g >= 0) {
        runs.push({ mosaic: c.g, fg: c.fg, bg: c.bg, link })
        continue
      }
      const blank = c.ch === ' ' || c.dh === 2 // the lower half of double height is drawn by the row above
      const last = runs[runs.length - 1]
      const fits = last && last.mosaic === undefined && last.bg === c.bg && last.link === link
        && (blank || !last.inked || (last.fg === c.fg && last.flash === c.flash && last.double === (c.dh === 1)))
      const run = fits ? last : { text: '', bg: c.bg, link, inked: false }
      if (!fits) runs.push(run)
      run.text += blank ? ' ' : c.ch
      if (!blank) used.chars.add(c.ch)
      if (!blank && !run.inked) Object.assign(run, { inked: true, fg: c.fg, flash: c.flash, double: c.dh === 1 })
    }
    const tail = runs[runs.length - 1]
    if (tail && tail.mosaic === undefined && !tail.inked && tail.bg === BLACK && !tail.link) runs.pop()

    return runs.map(r => {
      if (r.link) used.link = true
      if (r.mosaic !== undefined) {
        used.mosaic.add(r.mosaic)
        const tag = open('i', ['m', `m${r.mosaic}`, ...fgClass(r.fg), ...bgClass(r.bg)], 0)
        return r.link ? `${open('a', [], r.link)}${tag}</i></a>` : `${tag}</i>`
      }
      const classes = [...(r.inked ? fgClass(r.fg) : []), ...bgClass(r.bg)]
      if (r.inked && r.flash) { used.flash = true; classes.push('fl') }
      let text = esc(r.text)
      if (r.inked && r.double) { used.double = true; text = `<b class="dh">${text}</b>` }
      if (!classes.length && !r.link) return text
      return `${open('span', classes, r.link)}${text}</${r.link ? 'a' : 'span'}>`
    }).join('')
  })
  return { rows, used, colors }
}

// Font units: a cell is 12 x 20 library units, one unit = 50, so the em is one cell high and 0.6 em wide.
const UNIT = 50, ASCENT = 800, DESCENT = -200

/**
 * The library's bitmap glyphs as an OpenType font. `glyph(ch)` gives 10 row masks of 5 pixels;
 * a pixel is 2 units square, drawn 3 wide when bold, exactly as the canvas painter does it.
 */
function toFont(chars, glyph, bold) {
  const outline = ch => {
    const path = new opentype.Path()
    // per row: pixel spans joined into intervals; equal intervals on consecutive rows become one rectangle
    const open = new Map()
    const rect = (x0, x1, r0, r1) => {
      const l = x0 * UNIT, r = x1 * UNIT, t = ASCENT - r0 * 2 * UNIT, b = ASCENT - r1 * 2 * UNIT
      path.moveTo(l, b); path.lineTo(r, b); path.lineTo(r, t); path.lineTo(l, t); path.close()
    }
    const rows = glyph(ch)
    for (let r = 0; r <= 10; r++) {
      const spans = new Set()
      let start = -1, end = -1
      for (let k = 0; k < 5 && r < 10; k++) {
        if (!((rows[r] >> k) & 1)) continue
        const x0 = k * 2, x1 = x0 + (bold ? 3 : 2)
        if (start >= 0 && x0 <= end) end = x1
        else {
          if (start >= 0) spans.add(`${start}:${end}`)
          start = x0; end = x1
        }
      }
      if (start >= 0) spans.add(`${start}:${end}`)
      for (const [key, from] of open) {
        if (spans.has(key)) continue
        const [x0, x1] = key.split(':').map(Number)
        rect(x0, x1, from, r)
        open.delete(key)
      }
      for (const key of spans) if (!open.has(key)) open.set(key, r)
    }
    return path
  }
  const glyphs = [new opentype.Glyph({ name: '.notdef', unicode: 0, advanceWidth: 12 * UNIT, path: new opentype.Path() })]
  // '0' is always there: the CSS `ch` unit is its width
  for (const ch of [...new Set([' ', '0', ...chars])].sort()) {
    const code = ch.codePointAt(0)
    glyphs.push(new opentype.Glyph({ name: `u${code.toString(16)}`, unicode: code, advanceWidth: 12 * UNIT, path: outline(ch) }))
  }
  const font = new opentype.Font({
    familyName: 'Teletext', styleName: 'Regular', unitsPerEm: 20 * UNIT, ascender: ASCENT, descender: DESCENT, glyphs,
    // same metrics everywhere, so the glyph box is exactly one line high on every platform
    tables: { os2: { sTypoAscender: ASCENT, sTypoDescender: DESCENT, sTypoLineGap: 0, usWinAscent: ASCENT, usWinDescent: -DESCENT } },
  })
  return Buffer.from(font.toArrayBuffer())
}

/** Every character the bitmap font can draw: ASCII, '…' and Latin letters whose accents it knows. */
function fullCharset(accents) {
  const chars = ['…']
  for (let code = 0x20; code < 0x7f; code++) chars.push(String.fromCharCode(code))
  for (let code = 0xa0; code < 0x180; code++) {
    const [base, ...marks] = Array.from(String.fromCharCode(code).normalize('NFD'))
    if (marks.length && /[A-Za-z]/.test(base) && marks.every(m => m in accents)) chars.push(String.fromCharCode(code))
  }
  return chars
}

// one mosaic cell is 2 x 3 blocks (30% / 40% / 30% high), drawn as background layers in the text colour
function mosaicRule(bits) {
  const size = [], pos = []
  for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) {
    if (!((bits >> (j * 2 + i)) & 1)) continue
    size.push(`50% ${j === 1 ? 40 : 30}%`)
    pos.push(`${i * 100}% ${j * 50}%`)
  }
  return `.m${bits} {\n  background-image: ${size.map(() => 'linear-gradient(currentColor, currentColor)').join(', ')};\n  background-size: ${size.join(', ')};\n  background-position: ${pos.join(', ')};\n}`
}

function toCss(cols, { used, colors }) {
  const rules = [
    `/* One character cell is 1ch wide and one line high. Generated by demo/scripts/static.mjs. */`,
    `/* 20px shows the bitmap font 1:1; use a multiple (40px) to enlarge it without blur */\n:root {\n  --line: 20px;\n}`,
    `@font-face {\n  font-family: Teletext;\n  src: url('font.otf') format('opentype');\n}`,
    `body {\n  margin: 0;\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: ${SURROUND};\n}`,
    `.screen {\n  width: ${cols}ch;\n  background: #000000;\n  color: #ffffff;\n  font: var(--line)/1 Teletext, monospace;\n}`,
    `.row {\n  height: var(--line);\n  white-space: pre;\n}`,
  ]
  if (used.link) rules.push(`a {\n  color: inherit;\n  text-decoration: none;\n}`)
  for (const t of used.fg) rules.push(`.f-${t} {\n  color: ${colors.get(t)};\n}`)
  for (const t of used.bg) rules.push(`.b-${t} {\n  background-color: ${colors.get(t)};\n}`)
  if (used.double) rules.push(`/* double height: stretched over the row below */\n.dh {\n  display: inline-block;\n  position: relative;\n  z-index: 1;\n  transform: scaleY(2);\n  transform-origin: 0 0;\n}`)
  if (used.flash) rules.push(`.fl {\n  animation: flash 1s steps(1) infinite;\n}`, `@keyframes flash {\n  50% {\n    color: transparent;\n  }\n}`)
  if (used.mosaic.size) {
    rules.push(`.m {\n  display: inline-block;\n  width: 1ch;\n  height: var(--line);\n  vertical-align: top;\n  background-repeat: no-repeat;\n}`)
    for (const bits of [...used.mosaic].sort((a, b) => a - b)) rules.push(mosaicRule(bits))
  }
  return rules.join('\n\n') + '\n'
}

const toHtml = (number, rows) => `<!doctype html>
<html lang="hu">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Teletext ${number}</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <main class="screen">
${rows.map(r => `<div class="row">${r}</div>`).join('\n')}
    </main>
  </body>
</html>
`

const toIndex = numbers => `<!doctype html>
<html lang="hu">
  <head>
    <meta charset="UTF-8" />
    <title>Teletext static pages</title>
  </head>
  <body>
    <ul>
${numbers.map(n => `      <li><a href="${n}/index.html">${n}</a></li>`).join('\n')}
    </ul>
  </body>
</html>
`

async function exportedPages(dir) {
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => [])
  return entries.filter(e => e.isDirectory() && /^\d+$/.test(e.name)).map(e => Number(e.name))
}

async function main() {
  const opts = parseArgs(process.argv.slice(2))
  const vite = await createServer({ root: DEMO, appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false, watch: null } })
  try {
    const { pages } = await vite.ssrLoadModule('/src/pages/registry.ts')
    const ui = await vite.ssrLoadModule('@teletext/ui')
    const all = Object.keys(pages).map(Number).sort((a, b) => a - b)

    if (opts.font) {
      const chars = fullCharset(ui.ACCENTS)
      await mkdir(dirname(opts.font), { recursive: true })
      await writeFile(opts.font, toFont(chars, ui.glyph, true))
      console.log(`${chars.length} characters written to ${opts.font}`)
      if (!opts.all && !opts.picks.length) return
    }
    if (opts.list || (!opts.all && !opts.picks.length)) {
      console.log(`Pages: ${all.join(' ')}`)
      if (!opts.list) console.log(USAGE)
      return
    }
    const chosen = opts.all ? all : all.filter(n => opts.picks.some(([from, to]) => n >= from && n <= to))
    const missing = opts.picks.filter(([from, to]) => !all.some(n => n >= from && n <= to)).map(p => (p[0] === p[1] ? p[0] : p.join('-')))
    if (missing.length) throw new Error(`No such page: ${missing.join(', ')}`)

    // links only point at pages that exist in the output folder after this run
    const present = new Set([...chosen, ...(await exportedPages(opts.out))])

    for (const number of chosen) {
      const app = createSSRApp({ render: () => h(pages[number]) })
      app.provide(ui.VIEWER_KEY, { label: ref(''), searching: ref(false), cols: ref(opts.cols), rows: ref(opts.rows), go() {} })
      const ctx = {}
      await renderToString(app, ctx)
      const page = ctx.teletext
      if (!page) throw new Error(`Page ${number} has no <TeletextPage>`)

      const osd = opts.osd && page.osd
      const oy = osd ? ui.OSD_ROWS : 0
      const ops = page.draw().ops
      // the overlay's clock needs a running decoder; a static page only keeps the page number
      if (osd) ops.push(...ui.osdOps(new Date(), String(number), false, page.cols).filter(op => op.text === String(number)))
      const grid = ui.compose(ops, page.rows + oy, oy, page.cols, page.theme)

      const markup = toMarkup(grid, ui.PALETTE, n => present.has(n))
      const dir = join(opts.out, String(number))
      await mkdir(dir, { recursive: true })
      await writeFile(join(dir, 'index.html'), toHtml(number, markup.rows))
      await writeFile(join(dir, 'style.css'), toCss(page.cols, markup))
      await writeFile(join(dir, 'font.otf'), toFont(markup.used.chars, ui.glyph, page.bold))
      console.log(`${number}  ${page.cols}x${page.rows}  ${join(dir, 'index.html')}`)
    }
    await writeFile(join(opts.out, 'index.html'), toIndex([...present].sort((a, b) => a - b)))
    console.log(`${chosen.length} page(s) written to ${opts.out}`)
  } finally {
    await vite.close()
  }
}

main().catch(err => {
  console.error(err.message)
  process.exit(1)
})
