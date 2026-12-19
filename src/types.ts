export type BarState = 'normal' | 'comparing' | 'sorted'

export interface Bar {
  value: number
  state: BarState
}
