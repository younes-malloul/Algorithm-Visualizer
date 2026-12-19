import type { SortAlgorithm } from '../types.ts'
import { bubbleSort } from './bubbleSort.ts'
import { selectionSort } from './selectionSort.ts'
import { insertionSort } from './insertionSort.ts'
import { mergeSort } from './mergeSort.ts'
import { quickSort } from './quickSort.ts'

export const sortingAlgorithms: SortAlgorithm[] = [
  bubbleSort,
  selectionSort,
  insertionSort,
  mergeSort,
  quickSort,
]

export function getSortingAlgorithm(id: string): SortAlgorithm {
  return sortingAlgorithms.find((a) => a.id === id) ?? bubbleSort
}

export { bubbleSort, selectionSort, insertionSort, mergeSort, quickSort }
