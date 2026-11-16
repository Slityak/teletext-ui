/** Combining marks → 2-row accent bitmap (bit n = column n) */
export const ACCENTS: Record<string, [number, number]> = {
  '\u0301': [8, 4], '\u0300': [2, 4], '\u030c': [10, 4], '\u0302': [4, 10],
  '\u0308': [0, 10], '\u030b': [20, 10], '\u0303': [22, 13], '\u030a': [14, 10],
}
