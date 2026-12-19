import type { SortAlgorithm, SortStep } from '../types.ts'

export const insertionSort: SortAlgorithm = {
  id: 'insertion',
  name: 'Insertion Sort',
  nameAr: 'الفرز بالإدراج',
  complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  sort: function* (values: number[]): Generator<SortStep, void, unknown> {
    const a = [...values]
    let comparisons = 0
    let swaps = 0
    for (let i = 1; i < a.length; i++) {
      const key = a[i]
      let j = i - 1
      while (j >= 0) {
        comparisons++
        yield { type: 'compare', indices: [j, j + 1], comparisons, swaps }
        if (a[j] > key) {
          a[j + 1] = a[j]
          swaps++
          yield { type: 'overwrite', indices: [j + 1], values: [a[j + 1]], comparisons, swaps }
          j--
        } else {
          break
        }
      }
      if (j + 1 !== i) {
        a[j + 1] = key
        swaps++
        yield { type: 'overwrite', indices: [j + 1], values: [key], comparisons, swaps }
      }
      yield { type: 'markSorted', indices: [i], comparisons, swaps }
    }
    if (a.length > 0) {
      yield { type: 'markSorted', indices: [0], comparisons, swaps }
    }
  },
}
