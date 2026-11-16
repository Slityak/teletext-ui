/** The eight teletext colours. Keep in sync with styles/_palette.scss. */
export const PALETTE = {
  black: '#000000',
  red: '#ff0000',
  green: '#00ff00',
  yellow: '#ffff00',
  blue: '#0000ff',
  magenta: '#ff00ff',
  cyan: '#00ffff',
  white: '#ffffff',
} as const

/** A palette name, a theme name or any CSS colour. */
export type TtColor = keyof typeof PALETTE | (string & {})
