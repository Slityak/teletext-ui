import { createBox } from './createBox'

/** Children side by side. Children without `w` share the remaining width (unless `justify` / `wrap` is set). */
export const TtRow = createBox('TtRow', 'row')
