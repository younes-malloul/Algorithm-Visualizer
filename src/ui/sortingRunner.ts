import type { SortStep } from '../algorithms/types.ts'
import { getSortingAlgorithm } from '../algorithms/sorting/index.ts'
import type { AppState } from '../state/appState.ts'

/** Delay in ms for a speed value of 1..100 (fast = short delay). */
export function speedToDelay(speed: number): number {
  return Math.max(5, 210 - speed * 2)
}

/**
 * Drives a sorting generator step by step and applies each step to the
 * bars in state. The UI calls onUpdate after every step.
 */
export class SortingRunner {
  private generator: Generator<SortStep, void, unknown> | null = null
  private timer: number | null = null
  private startedAt = 0

  private readonly state: AppState
  private readonly onUpdate: () => void

  constructor(state: AppState, onUpdate: () => void) {
    this.state = state
    this.onUpdate = onUpdate
  }

  get running(): boolean {
    return this.state.sortingStats.running
  }

  start(): void {
    if (this.state.sortingStats.running) return
    this.stopTimer()
    const algorithm = getSortingAlgorithm(this.state.sortAlgorithmId)
    this.generator = algorithm.sort(this.state.bars.map((b) => b.value))
    this.state.sortingStats = { comparisons: 0, swaps: 0, elapsedMs: 0, running: true, finished: false }
    for (const bar of this.state.bars) bar.state = 'normal'
    this.startedAt = performance.now()
    this.onUpdate()
    this.schedule()
  }

  pause(): void {
    this.state.sortingStats.running = false
    this.stopTimer()
    this.onUpdate()
  }

  resume(): void {
    if (!this.generator || this.state.sortingStats.finished) return
    this.state.sortingStats.running = true
    this.onUpdate()
    this.schedule()
  }

  /** Execute exactly one step (used by the Step button). */
  stepOnce(): boolean {
    if (!this.generator) {
      const algorithm = getSortingAlgorithm(this.state.sortAlgorithmId)
      this.generator = algorithm.sort(this.state.bars.map((b) => b.value))
      this.startedAt = performance.now()
      for (const bar of this.state.bars) bar.state = 'normal'
    }
    const result = this.generator.next()
    if (result.done) {
      this.finish()
      return false
    }
    this.applyStep(result.value)
    this.onUpdate()
    return true
  }

  reset(): void {
    this.stopTimer()
    this.generator = null
    for (const bar of this.state.bars) bar.state = 'normal'
    this.state.sortingStats = { comparisons: 0, swaps: 0, elapsedMs: 0, running: false, finished: false }
    this.onUpdate()
  }

  private schedule(): void {
    this.timer = window.setTimeout(() => {
      if (!this.state.sortingStats.running) return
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

  private finish(): void {
    this.stopTimer()
    for (const bar of this.state.bars) bar.state = 'sorted'
    this.state.sortingStats.running = false
    this.state.sortingStats.finished = true
    this.state.sortingStats.elapsedMs = performance.now() - this.startedAt
    this.onUpdate()
  }

  private applyStep(step: SortStep): void {
    const bars = this.state.bars
    for (const bar of bars) {
      if (bar.state !== 'sorted') bar.state = 'normal'
    }
    if (step.type === 'swap' || step.type === 'overwrite') {
      step.indices.forEach((index, k) => {
        if (step.values) bars[index].value = step.values[k]
        bars[index].state = 'comparing'
      })
    } else if (step.type === 'compare') {
      for (const index of step.indices) {
        if (bars[index].state !== 'sorted') bars[index].state = 'comparing'
      }
    } else if (step.type === 'pivot') {
      for (const index of step.indices) {
        if (bars[index].state !== 'sorted') bars[index].state = 'pivot'
      }
    } else if (step.type === 'markSorted') {
      for (const index of step.indices) bars[index].state = 'sorted'
    }
    this.state.sortingStats.comparisons = step.comparisons
    this.state.sortingStats.swaps = step.swaps
    this.state.sortingStats.elapsedMs = performance.now() - this.startedAt
  }
}
