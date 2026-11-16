import type { TtColor } from './palette'

export interface Cell {
  ch: string
  /** mosaic bits (2×3 sixels, bit = row*2+col), -1 = text cell */
  g: number
  fg: string
  bg: string
  /** 0 normal, 1 top half, 2 bottom half of a double-height glyph */
  dh: 0 | 1 | 2
  flash: boolean
  link: number
}

/** x/w in cells (½ steps allowed), y/h in rows (⅓ steps allowed) */
export interface RectOp { t: 'rect'; x: number; y: number; w: number; h: number; color: TtColor }
export interface TextOp {
  t: 'text'; x: number; y: number; text: string
  fg?: TtColor; bg?: TtColor; double?: boolean; flash?: boolean; link?: number
}
/** rows: sixel art, 2 chars per cell wide, 3 lines per cell high; '.' or ' ' = off */
export interface MosaicOp { t: 'mosaic'; x: number; y: number; rows: string[]; fg: TtColor; bg?: TtColor }
export type Op = RectOp | TextOp | MosaicOp
