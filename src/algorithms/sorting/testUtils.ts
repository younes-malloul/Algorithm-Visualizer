import type { SortAlgorithm } from '../types.ts'

/** Run an algorithm's generator to completion and return the resulting array. */
export function runSort(algorithm: SortAlgorithm, input: number[]): number[] {
  const values = [...input]
  for (const step of algorithm.sort(input)) {
    if ((step.type === 'swap' || step.type === 'overwrite') && step.values) {
      step.indices.forEach((index, k) => {
        values[index] = step.values?.[k] ?? values[index]
      })
    }
  }
  return values
}

/** The three cases every sorting algorithm must pass. */
export function sortingCases(): number[][] {
  return [
    [5, 2, 9, 1, 7, 3],
    [1, 2, 3, 4, 5],
    [5, 4, 3, 2, 1],
    [3, 3, 1, 2, 2],
    [42],
    [],
  ]
}
