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

/** Reconstruct the path from the parent map and yield it start -> end. */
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

export const bfs: PathAlgorithm = {
  id: 'bfs',
  name: 'BFS',
  nameAr: 'البحث بالعرض',
  description: 'Breadth-First Search — explores level by level and finds the shortest path.',
  descriptionAr: 'البحث بالعرض — يستكشف مستوى بعد مستوى ويجد أقصر مسار.',
  run: function* (
    walls: Set<string>,
    start: CellPos,
    end: CellPos,
    rows: number,
    cols: number,
  ): Generator<PathStep, boolean, unknown> {
    const queue: CellPos[] = [start]
    const seen = new Set<string>([cellKey(start)])
    const parent = new Map<string, string>()
    let visited = 0
    while (queue.length > 0) {
      const current = queue.shift()!
      visited++
      if (current.row === end.row && current.col === end.col) {
        yield* yieldPath(parent, start, end, visited)
        return true
      }
      yield { type: 'visit', pos: current, visited }
      for (const next of neighbours(current, rows, cols)) {
        const key = cellKey(next)
        if (seen.has(key) || walls.has(key)) continue
        seen.add(key)
        parent.set(key, cellKey(current))
        queue.push(next)
      }
    }
    return false
  },
}

export const dfs: PathAlgorithm = {
  id: 'dfs',
  name: 'DFS',
  nameAr: 'البحث بالعمق',
  description: 'Depth-First Search — goes as deep as possible first; does not guarantee the shortest path.',
  descriptionAr: 'البحث بالعمق — يتعمق قدر الإمكان أولا، ولا يضمن أقصر مسار.',
  run: function* (
    walls: Set<string>,
    start: CellPos,
    end: CellPos,
    rows: number,
    cols: number,
  ): Generator<PathStep, boolean, unknown> {
    const stack: CellPos[] = [start]
    const seen = new Set<string>([cellKey(start)])
    const parent = new Map<string, string>()
    let visited = 0
    while (stack.length > 0) {
      const current = stack.pop()!
      visited++
      if (current.row === end.row && current.col === end.col) {
        yield* yieldPath(parent, start, end, visited)
        return true
      }
      yield { type: 'visit', pos: current, visited }
      for (const next of neighbours(current, rows, cols)) {
        const key = cellKey(next)
        if (seen.has(key) || walls.has(key)) continue
        seen.add(key)
        parent.set(key, cellKey(current))
        stack.push(next)
      }
    }
    return false
  },
}
