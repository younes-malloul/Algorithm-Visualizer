import type { SortAlgorithm, SortStep } from '../types.ts'

export const bubbleSort: SortAlgorithm = {
  id: 'bubble',
  name: 'Bubble Sort',
  nameAr: 'الفرز الفقاعي',
  complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  sort: function* (values: number[]): Generator<SortStep, void, unknown> {
    const a = [...values]
    let comparisons = 0
    let swaps = 0
    for (let end = a.length - 1; end > 0; end--) {
      for (let i = 0; i < end; i++) {
        comparisons++
        yield { type: 'compare', indices: [i, i + 1], comparisons, swaps }
        if (a[i] > a[i + 1]) {
          const tmp = a[i]
          a[i] = a[i + 1]
          a[i + 1] = tmp
          swaps++
          yield { type: 'swap', indices: [i, i + 1], values: [a[i], a[i + 1]], comparisons, swaps }
        }
      }
      yield { type: 'markSorted', indices: [end], comparisons, swaps }
    }
    if (a.length > 0) {
      yield { type: 'markSorted', indices: [0], comparisons, swaps }
    }
  },
}
