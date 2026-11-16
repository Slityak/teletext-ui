/** True when a key event comes from a form control, so page shortcuts must not handle it. */
export function isTypingTarget(e: KeyboardEvent): boolean {
  const el = e.target as HTMLElement | null
  return !!el?.closest?.('input, textarea, select, [contenteditable]')
}
