import type { Bar } from '../types.ts'
import { randomBars } from '../ui/renderBars.ts'
import type { CellPos } from '../algorithms/types.ts'

export type ViewMode = 'sorting' | 'pathfinding'
export type Language = 'ar' | 'en'
export type Theme = 'light' | 'dark'

export interface SortingStats {
  comparisons: number
  swaps: number
  elapsedMs: number
  running: boolean
  finished: boolean
}

export interface PathStats {
  visited: number
  pathLength: number
  elapsedMs: number
  running: boolean
  finished: boolean
  found: boolean | null
}

export interface AppState {
  language: Language
  theme: Theme
  mode: ViewMode
  sortAlgorithmId: string
  arraySize: number
  speed: number
  bars: Bar[]
  sortingStats: SortingStats
  pathAlgorithmId: string
  gridRows: number
  gridCols: number
  walls: Set<string>
  start: CellPos
  end: CellPos
  visitedCells: Set<string>
  pathCells: Set<string>
  pathStats: PathStats
}

export const DEFAULT_GRID_ROWS = 15
export const DEFAULT_GRID_COLS = 25

export function createInitialState(): AppState {
  return {
    language: 'ar',
    theme: 'light',
    mode: 'sorting',
    sortAlgorithmId: 'bubble',
    arraySize: 30,
    speed: 50,
    bars: randomBars(30),
    sortingStats: { comparisons: 0, swaps: 0, elapsedMs: 0, running: false, finished: false },
    pathAlgorithmId: 'bfs',
    gridRows: DEFAULT_GRID_ROWS,
    gridCols: DEFAULT_GRID_COLS,
    walls: new Set<string>(),
    start: { row: 7, col: 2 },
    end: { row: 7, col: 22 },
    visitedCells: new Set<string>(),
    pathCells: new Set<string>(),
    pathStats: { visited: 0, pathLength: 0, elapsedMs: 0, running: false, finished: false, found: null },
  }
}

export function resetSortingBars(state: AppState): void {
  state.bars = randomBars(state.arraySize)
  state.sortingStats = { comparisons: 0, swaps: 0, elapsedMs: 0, running: false, finished: false }
}

export function resetPathfinding(state: AppState): void {
  state.visitedCells = new Set<string>()
  state.pathCells = new Set<string>()
  state.pathStats = { visited: 0, pathLength: 0, elapsedMs: 0, running: false, finished: false, found: null }
}
