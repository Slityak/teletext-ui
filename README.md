# Teletext UI

A Vue 3 component library for building teletext-style pages, plus a demo app that shows it off.

Pages are written as ordinary Vue templates using box components (`TtCol`, `TtRow`, `TtGrid`) with flexbox-like props. The library lays them out on a character grid (40 × 25 cells by default) and paints the result to a canvas with a bitmap font and the eight classic teletext colours.

## Repository layout

| Path | Package | Contents |
| --- | --- | --- |
| [`ui/`](ui/) | `@teletext/ui` | The library: components, composables, layout engine, font and renderer |
| [`demo/`](demo/) | `@teletext/demo` | Vite app with example pages (home page, news, layout and text demos) |

This is an npm workspace. The demo consumes the library straight from source through a Vite alias, so there is no separate library build step.

## Running it

The only requirement is Docker with Compose. Dependencies and build output live inside the containers; nothing is installed on the host.

```bash
docker compose up -d --build
```

Open <http://localhost:5173>. `ui/src` and `demo/src` are bind-mounted, so edits hot-reload.

| Task | Command |
| --- | --- |
| Follow the dev server log | `docker compose logs -f demo` |
| Typecheck both packages | `docker compose exec demo npm run typecheck` |
| Build and serve the production bundle on <http://localhost:8080> | `docker compose --profile prod up -d --build preview` |
| Stop everything | `docker compose --profile prod down` |

Rebuild with `docker compose up -d --build` after changing any `package.json`, `tsconfig` file or `vite.config.ts`. These are baked into the image rather than mounted.

### Static export

The demo pages can be written out as plain HTML and CSS, with no JavaScript. The Vue pages stay the single source: the export renders them on the server and turns the library's cell grid into markup.

The export runs inside the dev container, so start it first with `docker compose up -d --build`.

```bash
docker compose exec demo npm run static -- --list            # pages that can be exported
docker compose exec demo npm run static -- --all             # every page
docker compose exec demo npm run static -- 791 100 201-217   # chosen pages and ranges
```

Each page lands in `static/pages/<number>/` as `index.html`, `style.css` and `font.otf`. The stylesheet holds only the rules that page uses, and the font file is the library's bitmap font cut down to the characters on that page. `static/pages/index.html` lists everything exported so far.

Options: `--out <dir>`, `--cols <n>`, `--rows <n>`, `--no-osd`. `--font <file>` writes the complete bitmap font, for hand-written pages such as `static/anon-chat/`.

A static page is a snapshot of the 40 × 25 layout. It keeps links between exported pages, flashing and double-height text, but not the clock, keyboard navigation, hover and focus states, or responsive behaviour.

### Editor support

Because `node_modules` exists only in the container, an editor running on the host cannot resolve types for `vue` and the other dependencies. Either run the editor inside the container (for example with VS Code Dev Containers) or run `npm install` on the host as well (Node 22).

## Using the demo

- Type a three-digit page number to jump to a page, as on a TV remote. `Esc` clears a half-typed number.
- `↑` / `PageUp` and `↓` / `PageDown` step to the next and previous page.
- Links on a page can be clicked.
- The grid controls change the number of columns and rows, to show how pages respond.

Page 100 is the home page and page 200 is the index of component demos.

## Writing a page

A page is a Vue component with `TeletextPage` at its root:

```vue
<script setup lang="ts">
import { TeletextPage, TtCol, TtRow } from '@teletext/ui'
</script>

<template>
  <TeletextPage :number="300">
    <TtCol bg="blue" fg="yellow" :px="1" double>HEADLINE</TtCol>
    <TtRow :gap="1" :pt="1">
      <TtCol bg="red" grow align="center">LEFT</TtCol>
      <TtCol bg="green" fg="black" grow align="center">RIGHT</TtCol>
    </TtRow>
    <TtCol grow />
    <TtCol fg="cyan" :link="100">100 Home</TtCol>
  </TeletextPage>
</template>
```

Sizes and spacing are measured in character cells. Colours are one of `black`, `red`, `green`, `yellow`, `blue`, `magenta`, `cyan`, `white`, a theme name, or any CSS colour.

In the demo, any file named `Page<number>.vue` under [`demo/src/pages/`](demo/src/pages/) is registered automatically under that number, whichever subfolder it is in.

To show pages, hand a number-to-component map to `TeletextViewer`:

```vue
<TeletextViewer v-model:page="page" :pages="pages" :cols="40" :rows="25" />
```

## Library overview

| Area | Exports |
| --- | --- |
| Page and viewer | `TeletextPage`, `TeletextViewer` |
| Layout | `TtCol`, `TtRow`, `TtGrid`, `createBox` |
| Primitives | `TtText`, `TtRect`, `TtMosaic` |
| Composables | `useTicker`, `usePageRoll`, `useLinkFocus` |
| Core | Layout engine, font data, canvas renderer, palette and constants |

The demo pages numbered 201 to 217 each demonstrate one group of props: spacing, sizing, alignment, text handling, responsive overrides, hover and focus states, and decoration.

## Tech stack

Vue 3, TypeScript, Vite, Sass. Node 22 and nginx in the Docker images.
