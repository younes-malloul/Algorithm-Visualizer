import type { PathStep } from '../algorithms/types.ts'
import { getPathfindingAlgorithm } from '../algorithms/pathfinding/index.ts'
import type { AppState } from '../state/appState.ts'
import { cellKey } from '../algorithms/types.ts'
import { speedToDelay } from './sortingRunner.ts'

/** Drives a pathfinding generator step by step over the grid in state. */
export class PathfindingRunner {
  private generator: Generator<PathStep, boolean, unknown> | null = null
  private timer: number | null = null
  private startedAt = 0

  private readonly state: AppState
  private readonly onUpdate: () => void

  constructor(state: AppState, onUpdate: () => void) {
    this.state = state
    this.onUpdate = onUpdate
  }

  get running(): boolean {
    return this.state.pathStats.running
  }

  start(): void {
    if (this.state.pathStats.running) return
    this.stopTimer()
    const algorithm = getPathfindingAlgorithm(this.state.pathAlgorithmId)
    this.generator = algorithm.run(
      this.state.walls,
      this.state.start,
      this.state.end,
      this.state.gridRows,
      this.state.gridCols,
    )
    this.state.visitedCells = new Set<string>()
    this.state.pathCells = new Set<string>()
    this.state.pathStats = { visited: 0, pathLength: 0, elapsedMs: 0, running: true, finished: false, found: null }
    this.startedAt = performance.now()
    this.onUpdate()
    this.schedule()
  }

  pause(): void {
    this.state.pathStats.running = false
    this.stopTimer()
    this.onUpdate()
  }

  resume(): void {
    if (!this.generator || this.state.pathStats.finished) return
    this.state.pathStats.running = true
    this.onUpdate()
    this.schedule()
  }

  stepOnce(): boolean {
    if (!this.generator) {
      const algorithm = getPathfindingAlgorithm(this.state.pathAlgorithmId)
      this.generator = algorithm.run(
        this.state.walls,
        this.state.start,
        this.state.end,
        this.state.gridRows,
        this.state.gridCols,
      )
      this.startedAt = performance.now()
    }
    const result = this.generator.next()
    if (result.done) {
      this.finish(result.value)
      return false
    }
    this.applyStep(result.value)
    this.onUpdate()
    return true
  }

  reset(): void {
    this.stopTimer()
    this.generator = null
    this.state.visitedCells = new Set<string>()
    this.state.pathCells = new Set<string>()
    this.state.pathStats = { visited: 0, pathLength: 0, elapsedMs: 0, running: false, finished: false, found: null }
    this.onUpdate()
  }

  private schedule(): void {
    this.timer = window.setTimeout(() => {
      if (!this.state.pathStats.running) return
      const more = this.stepOnce()
      if (more) this.schedule()
    }, speedToDelay(this.state.speed))
  }

  private stopTimer(): void {
    if (this.timer !== null) {
      window.clearTimeout(this.timer)
      this.timer = null
    }
  }

  private finish(found: boolean): void {
    this.stopTimer()
    this.state.pathStats.running = false
    this.state.pathStats.finished = true
    this.state.pathStats.found = found
    this.state.pathStats.pathLength = this.state.pathCells.size
    this.state.pathStats.elapsedMs = performance.now() - this.startedAt
    this.onUpdate()
  }

  private applyStep(step: PathStep): void {
    const key = cellKey(step.pos)
    if (step.type === 'visit') {
      if (key !== cellKey(this.state.start) && key !== cellKey(this.state.end)) {
        this.state.visitedCells.add(key)
      }
      this.state.pathStats.visited = step.visited
    } else {
      if (key !== cellKey(this.state.start) && key !== cellKey(this.state.end)) {
        this.state.pathCells.add(key)
      }
      this.state.pathStats.visited = step.visited
    }
    this.state.pathStats.elapsedMs = performance.now() - this.startedAt
  }
}
