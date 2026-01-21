const bubbleSort = (input: number[], order: 'ASC' | 'DESC' = 'ASC'): number[] => {
	const arr = [...input];
	const n = arr.length;

	const shouldSwap =
		order === 'ASC'
			? (left: number, right: number) => left > right
			: (left: number, right: number) => left < right;

	for (let i = 0; i < n - 1; i += 1) {
		let swapped = false;

		for (let j = 0; j < n - i - 1; j += 1) {
			if (shouldSwap(arr[j], arr[j + 1])) {
				[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
				swapped = true;
			}
		}

		if (!swapped) {
			break;
		}
	}

	return arr;
};

export default bubbleSort;
