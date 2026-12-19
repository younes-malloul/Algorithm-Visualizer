import type { CellPos, PathAlgorithm, PathStep } from '../types.ts'
import { cellKey, parseCellKey } from '../types.ts'

function neighbours(pos: CellPos, rows: number, cols: number): CellPos[] {
  const out: CellPos[] = []
  const deltas: Array<[number, number]> = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ]
  for (const [dr, dc] of deltas) {
    const r = pos.row + dr
    const c = pos.col + dc
    if (r >= 0 && r < rows && c >= 0 && c < cols) out.push({ row: r, col: c })
  }
  return out
}

function manhattan(a: CellPos, b: CellPos): number {
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col)
}

function* yieldPath(
  parent: Map<string, string>,
  start: CellPos,
  end: CellPos,
  visited: number,
): Generator<PathStep, boolean, unknown> {
  const path: CellPos[] = []
  let current = cellKey(end)
  while (current !== cellKey(start)) {
    path.push(parseCellKey(current))
    const prev = parent.get(current)
    if (!prev) break
    current = prev
  }
  path.push(start)
  path.reverse()
  for (const pos of path) {
    yield { type: 'path', pos, visited }
  }
  return true
}

/**
 * Shared best-first search: Dijkstra uses cost-so-far only,
 * A* adds the Manhattan distance to the goal as a heuristic.
 */
function* bestFirst(
  walls: Set<string>,
  start: CellPos,
  end: CellPos,
  rows: number,
  cols: number,
  useHeuristic: boolean,
): Generator<PathStep, boolean, unknown> {
  const dist = new Map<string, number>([[cellKey(start), 0]])
  const parent = new Map<string, string>()
  const done = new Set<string>()
  const open: CellPos[] = [start]
  let visited = 0
  while (open.length > 0) {
    let bestIndex = 0
    let bestScore = Number.POSITIVE_INFINITY
    for (let i = 0; i < open.length; i++) {
      const g = dist.get(cellKey(open[i])) ?? Number.POSITIVE_INFINITY
      const score = useHeuristic ? g + manhattan(open[i], end) : g
      if (score < bestScore) {
        bestScore = score
        bestIndex = i
      }
    }
    const current = open.splice(bestIndex, 1)[0]
    const currentKey = cellKey(current)
    if (done.has(currentKey)) continue
    done.add(currentKey)
    visited++
    if (current.row === end.row && current.col === end.col) {
      yield* yieldPath(parent, start, end, visited)
      return true
    }
    yield { type: 'visit', pos: current, visited }
    for (const next of neighbours(current, rows, cols)) {
      const key = cellKey(next)
      if (walls.has(key) || done.has(key)) continue
      const newDist = (dist.get(currentKey) ?? 0) + 1
      if (newDist < (dist.get(key) ?? Number.POSITIVE_INFINITY)) {
        dist.set(key, newDist)
        parent.set(key, currentKey)
        if (!open.some((p) => cellKey(p) === key)) open.push(next)
      }
    }
  }
  return false
}

export const dijkstra: PathAlgorithm = {
  id: 'dijkstra',
  name: 'Dijkstra',
  nameAr: 'خوارزمية ديكسترا',
  description: 'Dijkstra — always expands the cheapest node first; finds the shortest path.',
  descriptionAr: 'خوارزمية ديكسترا — توسع دائما أرخص عقدة أولا، وتجد أقصر مسار.',
  run: function* (
    walls: Set<string>,
    start: CellPos,
    end: CellPos,
    rows: number,
    cols: number,
  ): Generator<PathStep, boolean, unknown> {
    return yield* bestFirst(walls, start, end, rows, cols, false)
  },
}

export const aStar: PathAlgorithm = {
  id: 'astar',
  name: 'A*',
  nameAr: 'خوارزمية A*',
  description: 'A* — Dijkstra plus a Manhattan heuristic towards the goal; usually explores fewer cells.',
  descriptionAr: 'خوارزمية A* — ديكسترا مع تقدير المسافة إلى الهدف، فتستكشف خلايا أقل عادة.',
  run: function* (
    walls: Set<string>,
    start: CellPos,
    end: CellPos,
    rows: number,
    cols: number,
  ): Generator<PathStep, boolean, unknown> {
    return yield* bestFirst(walls, start, end, rows, cols, true)
  },
}
