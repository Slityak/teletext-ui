import type { PropType } from 'vue'
import type { Align, BoxNode, Overrides, Size, TtColor } from '../../core'

const size = [Number, String] as PropType<Size>
const color = String as PropType<TtColor>
const overrides = Object as PropType<Overrides>
const breakpoints = Object as PropType<Record<number, Overrides>>

export const sizeProps = {
  w: size, h: size, minW: Number, maxW: Number, minH: Number, maxH: Number,
  grow: [Boolean, Number] as PropType<boolean | number>,
}
export const spacingProps = {
  p: Number, px: Number, py: Number, pl: Number, pr: Number, pt: Number, pb: Number,
  m: Number, mx: [Number, String] as PropType<number | 'auto'>, my: Number, ml: Number, mr: Number, mt: Number, mb: Number,
  gap: Number,
}
export const flowProps = {
  justify: String as PropType<BoxNode['justify']>,
  items: String as PropType<Align>,
  self: String as PropType<Align>,
  wrap: Boolean,
  cols: Number, span: Number,
  abs: Boolean, left: Number, right: Number, top: Number, bottom: Number, z: Number,
  hidden: Boolean,
}
export const paintProps = { bg: color, fg: color, border: color, divide: color }
export const textProps = {
  text: String,
  align: String as PropType<BoxNode['align']>,
  valign: String as PropType<BoxNode['valign']>,
  upper: Boolean, truncate: Boolean, clamp: Number, nowrap: Boolean, pre: Boolean,
  double: Boolean, flash: Boolean, link: Number,
}
export const variantProps = { at: breakpoints, cq: breakpoints, hover: overrides, focus: overrides }

export const boxProps = { ...sizeProps, ...spacingProps, ...flowProps, ...paintProps, ...textProps, ...variantProps }
