import './style.css'
import { randomBars, renderBars } from './ui/renderBars.ts'
import { renderGrid } from './ui/grid.ts'
import { SortingRunner } from './ui/sortingRunner.ts'
import { PathfindingRunner } from './ui/pathfindingRunner.ts'
import { t } from './ui/i18n.ts'
import { sortingAlgorithms, getSortingAlgorithm } from './algorithms/sorting/index.ts'
import { pathfindingAlgorithms, getPathfindingAlgorithm } from './algorithms/pathfinding/index.ts'
import { cellKey } from './algorithms/types.ts'
import {
  createInitialState,
  resetSortingBars,
  resetPathfinding,
} from './state/appState.ts'
import type { AppState } from './state/appState.ts'
import type { Bar } from './types.ts'

const state: AppState = createInitialState()

const app = document.querySelector<HTMLDivElement>('#app')!

function el<T extends HTMLElement>(id: string): T {
  return document.querySelector<T>(`#${id}`)!
}

function formatMs(ms: number): string {
  if (ms < 1000) return `${Math.round(ms)} ms`
  return `${(ms / 1000).toFixed(2)} s`
}

function buildApp(): void {
  const lang = state.language
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  document.documentElement.classList.toggle('dark', state.theme === 'dark')

  const sortOptions = sortingAlgorithms
    .map((a) => `<option value="${a.id}" ${a.id === state.sortAlgorithmId ? 'selected' : ''}>${lang === 'ar' ? a.nameAr : a.name}</option>`)
    .join('')
  const pathOptions = pathfindingAlgorithms
    .map((a) => `<option value="${a.id}" ${a.id === state.pathAlgorithmId ? 'selected' : ''}>${lang === 'ar' ? a.nameAr : a.name}</option>`)
    .join('')

  app.innerHTML = `
  <main class="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-5 p-4 sm:p-6">
    <header class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 class="text-2xl font-bold sm:text-3xl">${t(lang, 'title')}</h1>
        <p class="text-slate-500 dark:text-slate-400">${t(lang, 'subtitle')}</p>
      </div>
      <div class="flex gap-2">
        <button id="theme-btn" type="button" class="rounded border border-slate-300 px-3 py-2 dark:border-slate-600">${state.theme === 'dark' ? t(lang, 'lightMode') : t(lang, 'darkMode')}</button>
        <button id="lang-btn" type="button" class="rounded border border-slate-300 px-3 py-2 dark:border-slate-600">${t(lang, 'language')}</button>
      </div>
    </header>

    <nav class="flex gap-2" role="tablist">
      <button id="tab-sorting" type="button" class="rounded px-4 py-2 font-semibold">${t(lang, 'sortingTab')}</button>
      <button id="tab-pathfinding" type="button" class="rounded px-4 py-2 font-semibold">${t(lang, 'pathfindingTab')}</button>
    </nav>

    <section class="flex flex-wrap items-center gap-4 rounded border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
      <label class="flex items-center gap-2">
        <span>${t(lang, 'speed')}</span>
        <input id="speed" type="range" min="1" max="100" value="${state.speed}" class="w-40" />
        <span id="speed-value">${state.speed}</span>
      </label>
      <span class="text-sm text-slate-500 dark:text-slate-400"><span id="stat-status">${t(lang, 'idle')}</span></span>
    </section>

    <section id="sorting-section" class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center gap-3">
        <label class="flex items-center gap-2">
          <span>${t(lang, 'algorithm')}</span>
          <select id="sort-algo" class="rounded border border-slate-300 bg-white px-2 py-2 dark:border-slate-600 dark:bg-slate-800">${sortOptions}</select>
        </label>
        <button id="play-sort" type="button" class="rounded bg-sky-600 px-4 py-2 text-white">${t(lang, 'play')}</button>
        <button id="step-sort" type="button" class="rounded bg-slate-200 px-4 py-2 dark:bg-slate-700">${t(lang, 'step')}</button>
        <button id="reset-sort" type="button" class="rounded bg-slate-200 px-4 py-2 dark:bg-slate-700">${t(lang, 'reset')}</button>
        <button id="new-array" type="button" class="rounded bg-sky-600 px-4 py-2 text-white">${t(lang, 'newArray')}</button>
        <button id="test-colors" type="button" class="rounded bg-slate-200 px-4 py-2 dark:bg-slate-700">${t(lang, 'testColors')}</button>
        <label class="flex items-center gap-2">
          <span>${t(lang, 'arraySize')}</span>
          <input id="size" type="range" min="10" max="100" value="${state.arraySize}" class="w-32" />
          <span id="size-value">${state.arraySize}</span>
        </label>
      </div>

      <section id="bars" class="flex h-80 items-end gap-1 rounded border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800" aria-label="bars"></section>

      <div class="grid grid-cols-3 gap-3 text-center">
        <div class="rounded border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
          <div class="text-sm text-slate-500 dark:text-slate-400">${t(lang, 'comparisons')}</div>
          <div id="stat-comparisons" class="text-xl font-bold">0</div>
        </div>
        <div class="rounded border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
          <div class="text-sm text-slate-500 dark:text-slate-400">${t(lang, 'swaps')}</div>
          <div id="stat-swaps" class="text-xl font-bold">0</div>
        </div>
        <div class="rounded border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
          <div class="text-sm text-slate-500 dark:text-slate-400">${t(lang, 'time')}</div>
          <div id="stat-time" class="text-xl font-bold">0 ms</div>
        </div>
      </div>

      <p id="complexity" class="rounded border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-800"></p>

      <p class="text-sm text-slate-500 dark:text-slate-400">
        <span class="inline-block h-3 w-3 rounded-sm bg-sky-500"></span> ${t(lang, 'legendNormal')} &nbsp;
        <span class="inline-block h-3 w-3 rounded-sm bg-amber-400"></span> ${t(lang, 'legendComparing')} &nbsp;
        <span class="inline-block h-3 w-3 rounded-sm bg-violet-500"></span> ${t(lang, 'legendPivot')} &nbsp;
        <span class="inline-block h-3 w-3 rounded-sm bg-emerald-500"></span> ${t(lang, 'legendSorted')}
      </p>
    </section>

    <section id="pathfinding-section" class="hidden flex-col gap-4">
      <div class="flex flex-wrap items-center gap-3">
        <label class="flex items-center gap-2">
          <span>${t(lang, 'algorithm')}</span>
          <select id="path-algo" class="rounded border border-slate-300 bg-white px-2 py-2 dark:border-slate-600 dark:bg-slate-800">${pathOptions}</select>
        </label>
        <button id="play-path" type="button" class="rounded bg-sky-600 px-4 py-2 text-white">${t(lang, 'play')}</button>
        <button id="step-path" type="button" class="rounded bg-slate-200 px-4 py-2 dark:bg-slate-700">${t(lang, 'step')}</button>
        <button id="reset-path" type="button" class="rounded bg-slate-200 px-4 py-2 dark:bg-slate-700">${t(lang, 'reset')}</button>
        <button id="clear-walls" type="button" class="rounded bg-slate-200 px-4 py-2 dark:bg-slate-700">${t(lang, 'clearWalls')}</button>
        <button id="clear-result" type="button" class="rounded bg-slate-200 px-4 py-2 dark:bg-slate-700">${t(lang, 'clearVisited')}</button>
        <label class="flex items-center gap-2">
          <span>${t(lang, 'gridSize')}</span>
          <select id="grid-size" class="rounded border border-slate-300 bg-white px-2 py-2 dark:border-slate-600 dark:bg-slate-800">
            <option value="10x15" ${state.gridRows === 10 ? 'selected' : ''}>10 × 15</option>
            <option value="15x25" ${state.gridRows === 15 ? 'selected' : ''}>15 × 25</option>
            <option value="20x30" ${state.gridRows === 20 ? 'selected' : ''}>20 × 30</option>
          </select>
        </label>
      </div>

      <p class="text-sm text-slate-500 dark:text-slate-400">${t(lang, 'gridHint')}</p>
      <p id="path-desc" class="rounded border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-800"></p>

      <div id="grid" class="grid w-full gap-px rounded border border-slate-200 bg-slate-200 p-1 dark:border-slate-700 dark:bg-slate-700"></div>

      <div class="grid grid-cols-3 gap-3 text-center">
        <div class="rounded border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
          <div class="text-sm text-slate-500 dark:text-slate-400">${t(lang, 'visited')}</div>
          <div id="path-visited" class="text-xl font-bold">0</div>
        </div>
        <div class="rounded border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
          <div class="text-sm text-slate-500 dark:text-slate-400">${t(lang, 'pathLength')}</div>
          <div id="path-length" class="text-xl font-bold">0</div>
        </div>
        <div class="rounded border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
          <div class="text-sm text-slate-500 dark:text-slate-400">${t(lang, 'time')}</div>
          <div id="path-time" class="text-xl font-bold">0 ms</div>
        </div>
      </div>

      <p class="text-sm text-slate-500 dark:text-slate-400">
        <span class="inline-block h-3 w-3 rounded-sm bg-emerald-500"></span> ${t(lang, 'legendStart')} &nbsp;
        <span class="inline-block h-3 w-3 rounded-sm bg-rose-500"></span> ${t(lang, 'legendEnd')} &nbsp;
        <span class="inline-block h-3 w-3 rounded-sm bg-slate-800"></span> ${t(lang, 'legendWall')} &nbsp;
        <span class="inline-block h-3 w-3 rounded-sm bg-sky-300"></span> ${t(lang, 'legendVisited')} &nbsp;
        <span class="inline-block h-3 w-3 rounded-sm bg-amber-400"></span> ${t(lang, 'legendPath')}
      </p>
    </section>
  </main>
  `

  wireEvents()
  renderAll()
}

function renderAll(): void {
  const lang = state.language
  renderBars(el<HTMLElement>('bars'), state.bars)
  renderGrid(el<HTMLElement>('grid'), state)

  const sortingSection = el<HTMLElement>('sorting-section')
  const pathSection = el<HTMLElement>('pathfinding-section')
  sortingSection.classList.toggle('hidden', state.mode !== 'sorting')
  sortingSection.classList.toggle('flex', state.mode === 'sorting')
  pathSection.classList.toggle('hidden', state.mode !== 'pathfinding')
  pathSection.classList.toggle('flex', state.mode === 'pathfinding')

  const tabSorting = el<HTMLButtonElement>('tab-sorting')
  const tabPath = el<HTMLButtonElement>('tab-pathfinding')
  const activeTab = 'bg-sky-600 text-white'
  const idleTab = 'bg-slate-200 dark:bg-slate-700'
  tabSorting.className = `rounded px-4 py-2 font-semibold ${state.mode === 'sorting' ? activeTab : idleTab}`
  tabPath.className = `rounded px-4 py-2 font-semibold ${state.mode === 'pathfinding' ? activeTab : idleTab}`

  el<HTMLButtonElement>('play-sort').textContent = state.sortingStats.running ? t(lang, 'pause') : t(lang, 'play')
  el<HTMLButtonElement>('play-path').textContent = state.pathStats.running ? t(lang, 'pause') : t(lang, 'play')

  el<HTMLElement>('stat-comparisons').textContent = String(state.sortingStats.comparisons)
  el<HTMLElement>('stat-swaps').textContent = String(state.sortingStats.swaps)
  el<HTMLElement>('stat-time').textContent = formatMs(state.sortingStats.elapsedMs)
  el<HTMLElement>('path-visited').textContent = String(state.pathStats.visited)
  el<HTMLElement>('path-length').textContent = String(state.pathStats.pathLength)
  el<HTMLElement>('path-time').textContent = formatMs(state.pathStats.elapsedMs)

  const sortStatus = state.sortingStats.running
    ? t(lang, 'running')
    : state.sortingStats.finished
      ? t(lang, 'finished')
      : t(lang, 'idle')
  const pathStatus = state.pathStats.running
    ? t(lang, 'running')
    : state.pathStats.finished
      ? state.pathStats.found
        ? t(lang, 'found')
        : t(lang, 'notFound')
      : t(lang, 'idle')
  el<HTMLElement>('stat-status').textContent =
    state.mode === 'sorting'
      ? `${t(lang, 'status')}: ${sortStatus}`
      : `${t(lang, 'status')}: ${pathStatus}`

  const algo = getSortingAlgorithm(state.sortAlgorithmId)
  el<HTMLElement>('complexity').textContent =
    `${t(lang, 'complexity')} — ${lang === 'ar' ? algo.nameAr : algo.name}: ` +
    `${t(lang, 'best')} ${algo.complexity.best} • ${t(lang, 'average')} ${algo.complexity.average} • ` +
    `${t(lang, 'worst')} ${algo.complexity.worst} • ${t(lang, 'space')} ${algo.complexity.space}`

  const pathAlgo = getPathfindingAlgorithm(state.pathAlgorithmId)
  el<HTMLElement>('path-desc').textContent = lang === 'ar' ? pathAlgo.descriptionAr : pathAlgo.description
}

const sortingRunner = new SortingRunner(state, renderAll)
const pathfindingRunner = new PathfindingRunner(state, renderAll)

function wireEvents(): void {
  el<HTMLButtonElement>('theme-btn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark'
    buildApp()
  })

  el<HTMLButtonElement>('lang-btn').addEventListener('click', () => {
    sortingRunner.pause()
    pathfindingRunner.pause()
    state.language = state.language === 'ar' ? 'en' : 'ar'
    buildApp()
  })

  el<HTMLButtonElement>('tab-sorting').addEventListener('click', () => {
    pathfindingRunner.pause()
    state.mode = 'sorting'
    renderAll()
  })
  el<HTMLButtonElement>('tab-pathfinding').addEventListener('click', () => {
    sortingRunner.pause()
    state.mode = 'pathfinding'
    renderAll()
  })

  el<HTMLInputElement>('speed').addEventListener('input', (e) => {
    state.speed = Number((e.target as HTMLInputElement).value)
    el<HTMLElement>('speed-value').textContent = String(state.speed)
  })

  el<HTMLSelectElement>('sort-algo').addEventListener('change', (e) => {
    sortingRunner.reset()
    state.sortAlgorithmId = (e.target as HTMLSelectElement).value
    renderAll()
  })
  el<HTMLSelectElement>('path-algo').addEventListener('change', (e) => {
    pathfindingRunner.reset()
    state.pathAlgorithmId = (e.target as HTMLSelectElement).value
    renderAll()
  })

  el<HTMLButtonElement>('play-sort').addEventListener('click', () => {
    if (state.sortingStats.running) {
      sortingRunner.pause()
    } else if (state.sortingStats.finished) {
      sortingRunner.reset()
      sortingRunner.start()
    } else {
      sortingRunner.resume()
      if (!state.sortingStats.running && !state.sortingStats.finished) sortingRunner.start()
    }
  })
  el<HTMLButtonElement>('step-sort').addEventListener('click', () => {
    sortingRunner.pause()
    sortingRunner.stepOnce()
  })
  el<HTMLButtonElement>('reset-sort').addEventListener('click', () => sortingRunner.reset())
  el<HTMLButtonElement>('new-array').addEventListener('click', () => {
    sortingRunner.reset()
    resetSortingBars(state)
    renderAll()
  })
  el<HTMLButtonElement>('test-colors').addEventListener('click', () => {
    sortingRunner.reset()
    const bars: Bar[] = state.bars.map((bar, i) => ({
      ...bar,
      state: i < 2 ? 'sorted' : i === 5 || i === 6 ? 'comparing' : 'normal',
    }))
    state.bars = bars
    renderAll()
  })
  el<HTMLInputElement>('size').addEventListener('change', (e) => {
    sortingRunner.reset()
    state.arraySize = Number((e.target as HTMLInputElement).value)
    el<HTMLElement>('size-value').textContent = String(state.arraySize)
    state.bars = randomBars(state.arraySize)
    renderAll()
  })

  el<HTMLButtonElement>('play-path').addEventListener('click', () => {
    if (state.pathStats.running) {
      pathfindingRunner.pause()
    } else if (state.pathStats.finished) {
      pathfindingRunner.reset()
      pathfindingRunner.start()
    } else {
      pathfindingRunner.resume()
      if (!state.pathStats.running && !state.pathStats.finished) pathfindingRunner.start()
    }
  })
  el<HTMLButtonElement>('step-path').addEventListener('click', () => {
    pathfindingRunner.pause()
    pathfindingRunner.stepOnce()
  })
  el<HTMLButtonElement>('reset-path').addEventListener('click', () => pathfindingRunner.reset())
  el<HTMLButtonElement>('clear-walls').addEventListener('click', () => {
    pathfindingRunner.reset()
    state.walls.clear()
    renderAll()
  })
  el<HTMLButtonElement>('clear-result').addEventListener('click', () => {
    pathfindingRunner.reset()
    renderAll()
  })
  el<HTMLSelectElement>('grid-size').addEventListener('change', (e) => {
    pathfindingRunner.reset()
    const [rows, cols] = (e.target as HTMLSelectElement).value.split('x').map(Number)
    state.gridRows = rows
    state.gridCols = cols
    state.walls.clear()
    state.start = { row: Math.floor(rows / 2), col: 2 }
    state.end = { row: Math.floor(rows / 2), col: cols - 3 }
    resetPathfinding(state)
    renderAll()
  })

  wireGridEvents()
}

type DragMode = 'wall' | 'erase' | 'start' | 'end' | null

function wireGridEvents(): void {
  const grid = el<HTMLElement>('grid')
  let painting = false
  let dragMode: DragMode = null

  const cellFromEvent = (e: Event): { row: number; col: number } | null => {
    const target = (e.target as HTMLElement).closest('[data-row]') as HTMLElement | null
    if (!target?.dataset.row || !target.dataset.col) return null
    return { row: Number(target.dataset.row), col: Number(target.dataset.col) }
  }

  const applyToCell = (row: number, col: number): void => {
    const key = cellKey({ row, col })
    if (dragMode === 'start') {
      if (key === cellKey(state.end) || state.walls.has(key)) return
      state.start = { row, col }
    } else if (dragMode === 'end') {
      if (key === cellKey(state.start) || state.walls.has(key)) return
      state.end = { row, col }
    } else if (dragMode === 'wall') {
      if (key === cellKey(state.start) || key === cellKey(state.end)) return
      state.walls.add(key)
    } else if (dragMode === 'erase') {
      state.walls.delete(key)
    }
    resetPathfinding(state)
    renderAll()
  }

  grid.addEventListener('pointerdown', (e) => {
    const cell = cellFromEvent(e)
    if (!cell) return
    const key = cellKey(cell)
    painting = true
    if (key === cellKey(state.start)) dragMode = 'start'
    else if (key === cellKey(state.end)) dragMode = 'end'
    else if (state.walls.has(key)) dragMode = 'erase'
    else dragMode = 'wall'
    applyToCell(cell.row, cell.col)
  })

  grid.addEventListener('pointerover', (e) => {
    if (!painting || !dragMode) return
    const cell = cellFromEvent(e)
    if (cell) applyToCell(cell.row, cell.col)
  })

  window.addEventListener('pointerup', () => {
    painting = false
    dragMode = null
  })
}

buildApp()
