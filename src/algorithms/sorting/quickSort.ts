import type { SortAlgorithm, SortStep } from '../types.ts'

interface Counters {
  comparisons: number
  swaps: number
}

function* quickRange(
  a: number[],
  lo: number,
  hi: number,
  c: Counters,
): Generator<SortStep, void, unknown> {
  if (lo > hi) return
  if (lo === hi) {
    yield { type: 'markSorted', indices: [lo], comparisons: c.comparisons, swaps: c.swaps }
    return
  }
  const pivot = a[hi]
  yield { type: 'pivot', indices: [hi], comparisons: c.comparisons, swaps: c.swaps }
  let i = lo - 1
  for (let j = lo; j < hi; j++) {
    c.comparisons++
    yield { type: 'compare', indices: [j, hi], comparisons: c.comparisons, swaps: c.swaps }
    if (a[j] <= pivot) {
      i++
      if (i !== j) {
        const tmp = a[i]
        a[i] = a[j]
        a[j] = tmp
        c.swaps++
        yield { type: 'swap', indices: [i, j], values: [a[i], a[j]], comparisons: c.comparisons, swaps: c.swaps }
      }
    }
  }
  const pivotIndex = i + 1
  if (pivotIndex !== hi) {
    const tmp = a[pivotIndex]
    a[pivotIndex] = a[hi]
    a[hi] = tmp
    c.swaps++
    yield { type: 'swap', indices: [pivotIndex, hi], values: [a[pivotIndex], a[hi]], comparisons: c.comparisons, swaps: c.swaps }
  }
  yield { type: 'markSorted', indices: [pivotIndex], comparisons: c.comparisons, swaps: c.swaps }
  yield* quickRange(a, lo, pivotIndex - 1, c)
  yield* quickRange(a, pivotIndex + 1, hi, c)
}

export const quickSort: SortAlgorithm = {
  id: 'quick',
  name: 'Quick Sort',
  nameAr: 'الفرز السريع',
  complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)' },
  sort: function* (values: number[]): Generator<SortStep, void, unknown> {
    const a = [...values]
    const c: Counters = { comparisons: 0, swaps: 0 }
    yield* quickRange(a, 0, a.length - 1, c)
  },
}
