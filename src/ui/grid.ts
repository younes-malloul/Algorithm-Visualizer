import type { AppState } from '../state/appState.ts'
import { cellKey } from '../algorithms/types.ts'

function cellClass(state: AppState, row: number, col: number): string {
  const key = `${row},${col}`
  const base = 'aspect-square w-full border border-slate-300 dark:border-slate-700'
  if (row === state.start.row && col === state.start.col) return `${base} bg-emerald-500`
  if (row === state.end.row && col === state.end.col) return `${base} bg-rose-500`
  if (state.pathCells.has(key)) return `${base} bg-amber-400`
  if (state.visitedCells.has(key)) return `${base} bg-sky-300 dark:bg-sky-700`
  if (state.walls.has(key)) return `${base} bg-slate-800 dark:bg-slate-200`
  return `${base} bg-white dark:bg-slate-800`
}

/** Render the whole pathfinding grid into `container`. */
export function renderGrid(container: HTMLElement, state: AppState): void {
  container.innerHTML = ''
  container.style.gridTemplateColumns = `repeat(${state.gridCols}, minmax(0, 1fr))`
  for (let row = 0; row < state.gridRows; row++) {
    for (let col = 0; col < state.gridCols; col++) {
      const cell = document.createElement('div')
      cell.className = cellClass(state, row, col)
      cell.dataset.row = String(row)
      cell.dataset.col = String(col)
      cell.title = cellKey({ row, col })
      container.appendChild(cell)
    }
  }
}
