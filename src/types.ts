export type BarState = 'normal' | 'comparing' | 'sorted' | 'pivot' | 'visited'

export interface Bar {
  value: number
  state: BarState
}
