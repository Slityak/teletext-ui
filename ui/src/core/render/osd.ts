import { COLS } from '../constants'
import type { Op } from '../types'

/** Decoder overlay above the page: clock + page number (rows -3…-1). */
export function osdOps(now: Date, label: string, searching = false, cols = COLS): Op[] {
  return [
    { t: 'text', x: 1, y: -2, text: now.toTimeString().slice(0, 8), fg: '#c8c8c8' },
    { t: 'text', x: cols - 7, y: -3, text: label, fg: searching ? 'green' : 'red', double: true },
  ]
}
