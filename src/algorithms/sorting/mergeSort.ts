import type { SortAlgorithm, SortStep } from '../types.ts'

interface Counters {
  comparisons: number
  swaps: number
}

function* mergeRange(
  a: number[],
  lo: number,
  hi: number,
  c: Counters,
): Generator<SortStep, void, unknown> {
  if (lo >= hi) return
  const mid = Math.floor((lo + hi) / 2)
  yield* mergeRange(a, lo, mid, c)
  yield* mergeRange(a, mid + 1, hi, c)

  const left = a.slice(lo, mid + 1)
  const right = a.slice(mid + 1, hi + 1)
  let i = 0
  let j = 0
  let k = lo
  while (i < left.length && j < right.length) {
    c.comparisons++
    yield { type: 'compare', indices: [lo + i, mid + 1 + j], comparisons: c.comparisons, swaps: c.swaps }
    if (left[i] <= right[j]) {
      a[k] = left[i]
      i++
    } else {
      a[k] = right[j]
      j++
    }
    c.swaps++
    yield { type: 'overwrite', indices: [k], values: [a[k]], comparisons: c.comparisons, swaps: c.swaps }
    k++
  }
  while (i < left.length) {
    a[k] = left[i]
    i++
    c.swaps++
    yield { type: 'overwrite', indices: [k], values: [a[k]], comparisons: c.comparisons, swaps: c.swaps }
    k++
  }
  while (j < right.length) {
    a[k] = right[j]
    j++
    c.swaps++
    yield { type: 'overwrite', indices: [k], values: [a[k]], comparisons: c.comparisons, swaps: c.swaps }
    k++
  }
}

export const mergeSort: SortAlgorithm = {
  id: 'merge',
  name: 'Merge Sort',
  nameAr: 'الفرز بالدمج',
  complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
  sort: function* (values: number[]): Generator<SortStep, void, unknown> {
    const a = [...values]
    const c: Counters = { comparisons: 0, swaps: 0 }
    yield* mergeRange(a, 0, a.length - 1, c)
    for (let i = 0; i < a.length; i++) {
      yield { type: 'markSorted', indices: [i], comparisons: c.comparisons, swaps: c.swaps }
    }
  },
}
