import type { Bar, BarState } from '../types.ts'

const STATE_CLASSES: Record<BarState, string> = {
  normal: 'bg-sky-500',
  comparing: 'bg-amber-400',
  sorted: 'bg-emerald-500',
  pivot: 'bg-violet-500',
  visited: 'bg-indigo-400',
}

/**
 * Draw the bars for an array inside `container`.
 * Each number becomes one column; its height is its value (1-100).
 */
export function renderBars(container: HTMLElement, bars: Bar[]): void {
  container.innerHTML = ''

  for (const bar of bars) {
    const el = document.createElement('div')
    el.className = `flex-1 rounded-t ${STATE_CLASSES[bar.state]}`
    el.style.height = `${bar.value}%`
    el.title = String(bar.value)
    container.appendChild(el)
  }
}

/** Create a random array of `size` numbers between 5 and 100. */
export function randomBars(size: number): Bar[] {
  return Array.from({ length: size }, () => ({
    value: Math.floor(Math.random() * 96) + 5,
    state: 'normal' as BarState,
  }))
}
