import './style.css'
import { randomBars, renderBars } from './ui/renderBars.ts'
import type { Bar } from './types.ts'

const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `
  <main class="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 p-6">
    <header>
      <h1 class="text-2xl font-bold">مُصوِّر الخوارزميات</h1>
      <p class="text-slate-500">المرحلة 2 — رسم الأعمدة الثابتة</p>
    </header>

    <section class="flex gap-3">
      <button id="new-array" type="button" class="rounded bg-sky-600 px-4 py-2 text-white">
        مصفوفة جديدة
      </button>
      <button id="test-colors" type="button" class="rounded bg-slate-200 px-4 py-2">
        تجربة الألوان
      </button>
    </section>

    <section
      id="bars"
      class="flex h-80 items-end gap-1 rounded border border-slate-200 bg-white p-4"
      aria-label="أعمدة المصفوفة"
    ></section>

    <p class="text-sm text-slate-500">
      الأزرق: عادي &nbsp;•&nbsp; الكهرماني: قيد المقارنة &nbsp;•&nbsp; الأخضر: مرتب
    </p>
  </main>
`

const barsContainer = document.querySelector<HTMLElement>('#bars')!
let bars: Bar[] = randomBars(30)
renderBars(barsContainer, bars)

document.querySelector<HTMLButtonElement>('#new-array')!.addEventListener('click', () => {
  bars = randomBars(30)
  renderBars(barsContainer, bars)
})

document.querySelector<HTMLButtonElement>('#test-colors')!.addEventListener('click', () => {
  // Test: mark two bars as comparing, and the first two as sorted.
  bars = bars.map((bar, i) => ({
    ...bar,
    state: i < 2 ? 'sorted' : i === 5 || i === 6 ? 'comparing' : 'normal',
  }))
  renderBars(barsContainer, bars)
})
