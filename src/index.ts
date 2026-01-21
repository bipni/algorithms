import { mergeSort } from './algorithms/sorting/merge.sort';

const arr = [5, 8, 1, 3, 9];

const sortedArray = mergeSort(arr, 'DESC');
console.log(sortedArray);
