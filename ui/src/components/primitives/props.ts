import type { PropType } from 'vue'
import type { TtColor } from '../../core'

export const cell = { type: Number, required: true } as const
export const color = String as PropType<TtColor>
export const requiredColor = { type: String as PropType<TtColor>, required: true } as const
