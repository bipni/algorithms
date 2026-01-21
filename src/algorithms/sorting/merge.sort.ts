const merge = (
	left: number[],
	right: number[],
	compare: (left: number, right: number) => number
): number[] => {
	const result: number[] = [];
	let i = 0;
	let j = 0;

	while (i < left.length && j < right.length) {
		if (compare(left[i], right[j]) <= 0) {
			result.push(left[i]);
			i += 1;
		} else {
			result.push(right[j]);
			j += 1;
		}
	}

	while (i < left.length) {
		result.push(left[i]);
		i += 1;
	}

	while (j < right.length) {
		result.push(right[j]);
		j += 1;
	}

	return result;
};

export const mergeSort = (input: number[], order: 'ASC' | 'DESC' = 'ASC'): number[] => {
	if (input.length <= 1) {
		return [...input];
	}

	const compare =
		order === 'ASC'
			? (left: number, right: number) => left - right
			: (left: number, right: number) => right - left;

	const mid = Math.floor(input.length / 2);
	const left = mergeSort(input.slice(0, mid), order);
	const right = mergeSort(input.slice(mid), order);

	return merge(left, right, compare);
};
