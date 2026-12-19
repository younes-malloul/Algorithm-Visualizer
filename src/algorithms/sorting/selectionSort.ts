import type { SortAlgorithm, SortStep } from '../types.ts'

export const selectionSort: SortAlgorithm = {
  id: 'selection',
  name: 'Selection Sort',
  nameAr: 'الفرز بالاختيار',
  complexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  sort: function* (values: number[]): Generator<SortStep, void, unknown> {
    const a = [...values]
    let comparisons = 0
    let swaps = 0
    for (let i = 0; i < a.length - 1; i++) {
      let min = i
      for (let j = i + 1; j < a.length; j++) {
        comparisons++
        yield { type: 'compare', indices: [min, j], comparisons, swaps }
        if (a[j] < a[min]) min = j
      }
      if (min !== i) {
        const tmp = a[i]
        a[i] = a[min]
        a[min] = tmp
        swaps++
        yield { type: 'swap', indices: [i, min], values: [a[i], a[min]], comparisons, swaps }
      }
      yield { type: 'markSorted', indices: [i], comparisons, swaps }
    }
    if (a.length > 0) {
      yield { type: 'markSorted', indices: [a.length - 1], comparisons, swaps }
    }
  },
}
