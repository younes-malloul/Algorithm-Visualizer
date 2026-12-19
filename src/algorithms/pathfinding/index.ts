import type { PathAlgorithm } from '../types.ts'
import { bfs, dfs } from './bfsDfs.ts'
import { dijkstra, aStar } from './dijkstraAStar.ts'

export const pathfindingAlgorithms: PathAlgorithm[] = [bfs, dfs, dijkstra, aStar]

export function getPathfindingAlgorithm(id: string): PathAlgorithm {
  return pathfindingAlgorithms.find((a) => a.id === id) ?? bfs
}

export { bfs, dfs, dijkstra, aStar }
