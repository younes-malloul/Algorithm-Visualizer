import { describe, expect, it } from 'vitest'
import { selectionSort } from './selectionSort.ts'
import { runSort, sortingCases } from './testUtils.ts'

describe('Selection Sort', () => {
  it.each(sortingCases().map((input) => ({ input })))('sorts $input', ({ input }) => {
    expect(runSort(selectionSort, input)).toEqual([...input].sort((a, b) => a - b))
  })

  it('produces steps for an unsorted array', () => {
    const steps = [...selectionSort.sort([5, 2, 9, 1, 7, 3])]
    expect(steps.length).toBeGreaterThan(0)
    expect(steps[steps.length - 1].type).toBe('markSorted')
  })
})
