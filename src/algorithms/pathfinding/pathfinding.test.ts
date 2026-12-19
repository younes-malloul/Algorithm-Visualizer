import { describe, expect, it } from 'vitest'
import type { PathAlgorithm, PathStep } from '../types.ts'
import { pathfindingAlgorithms } from './index.ts'

function runPath(
  algorithm: PathAlgorithm,
  walls: Set<string>,
  rows = 5,
  cols = 5,
): { found: boolean; visited: number; pathLength: number } {
  const gen = algorithm.run(walls, { row: 0, col: 0 }, { row: 4, col: 4 }, rows, cols)
  let found = false
  let visited = 0
  let pathLength = 0
  let result: IteratorResult<PathStep, boolean> = gen.next()
  while (!result.done) {
    if (result.value.type === 'visit') visited = result.value.visited
    if (result.value.type === 'path') pathLength++
    result = gen.next()
  }
  found = result.value
  return { found, visited, pathLength }
}

describe('pathfinding algorithms', () => {
  it.each(pathfindingAlgorithms)('$name finds a path on an empty grid', (algorithm) => {
    const result = runPath(algorithm, new Set())
    expect(result.found).toBe(true)
    // DFS does not guarantee the shortest path, only that a path exists.
    expect(result.pathLength).toBeGreaterThanOrEqual(9)
    expect(result.visited).toBeGreaterThan(0)
  })

  it('BFS, Dijkstra and A* find the shortest path (9 cells)', () => {
    for (const algorithm of [pathfindingAlgorithms[0], pathfindingAlgorithms[2], pathfindingAlgorithms[3]]) {
      expect(runPath(algorithm, new Set()).pathLength).toBe(9)
    }
  })

  it.each(pathfindingAlgorithms)('$name reports no path when the end is walled off', (algorithm) => {
    const walls = new Set(['0,1', '1,0', '1,1', '0,2', '2,0', '3,4', '4,3'])
    const result = runPath(algorithm, walls)
    expect(result.found).toBe(false)
    expect(result.pathLength).toBe(0)
  })

  it('BFS and A* find the shortest path', () => {
    const walls = new Set(['2,0', '2,1', '2,2', '2,3'])
    expect(runPath(pathfindingAlgorithms[0], walls).pathLength).toBe(9)
    expect(runPath(pathfindingAlgorithms[3], walls).pathLength).toBe(9)
  })
})
