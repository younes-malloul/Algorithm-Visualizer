/** Shared types for every algorithm in the project. */

export interface Complexity {
  best: string
  average: string
  worst: string
  space: string
}

/** One visible step produced by a sorting generator. */
export interface SortStep {
  type: 'compare' | 'swap' | 'overwrite' | 'markSorted' | 'pivot'
  /** Indices involved in this step. */
  indices: number[]
  /** New values at `indices` after a swap / overwrite, if any. */
  values?: number[]
  comparisons: number
  swaps: number
}

export interface SortAlgorithm {
  id: string
  name: string
  nameAr: string
  complexity: Complexity
  sort: (values: number[]) => Generator<SortStep, void, unknown>
}

export interface CellPos {
  row: number
  col: number
}

/** One visible step produced by a pathfinding generator. */
export interface PathStep {
  type: 'visit' | 'path'
  pos: CellPos
  visited: number
}

export interface PathAlgorithm {
  id: string
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  run: (
    walls: Set<string>,
    start: CellPos,
    end: CellPos,
    rows: number,
    cols: number,
  ) => Generator<PathStep, boolean, unknown>
}

/** Key for a grid cell, e.g. "3,7". */
export function cellKey(pos: CellPos): string {
  return `${pos.row},${pos.col}`
}

export function parseCellKey(key: string): CellPos {
  const [row, col] = key.split(',').map(Number)
  return { row, col }
}
