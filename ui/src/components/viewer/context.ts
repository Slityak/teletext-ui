import type { InjectionKey, Ref } from 'vue'

/** What a TeletextViewer shares with the page it shows. */
export interface ViewerContext {
  /** page number overlay: typed digits or the rolling counter */
  label: Ref<string>
  searching: Ref<boolean>
  cols: Ref<number | undefined>
  rows: Ref<number | undefined>
  go(page: number): void
}
export const VIEWER_KEY: InjectionKey<ViewerContext> = Symbol('tt-viewer')
