import { Fragment, Text, type VNode } from 'vue'

function collect(nodes: VNode[]): string {
  return nodes
    .map(n => (n.type === Text ? String(n.children) : n.type === Fragment && Array.isArray(n.children) ? collect(n.children as VNode[]) : ''))
    .join(' ')
}

/** Plain text of a slot (also through <slot /> forwarding), whitespace collapsed. */
export function slotText(nodes: VNode[] = []): string {
  return collect(nodes).replace(/\s+/g, ' ').trim()
}
