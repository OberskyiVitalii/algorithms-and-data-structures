const MIN = -1000;
const MAX = 1000;

const generateArray = (len) => {
	return Array.from({ length: len }, () =>
		Math.floor(Math.random() * (MAX - MIN + 1) + MIN)
	);
};

const swap = (arr, i, j) => {
	let temp = arr[i];
	arr[i] = arr[j];
	arr[j] = temp;
};

const partition = (arr, left, right, asc) => {
	const pivot = arr[right];

	let i = left - 1;

	for (let j = left; j < right; j++) {
		if (asc) {
			if (arr[j] < pivot) {
				i++;
				swap(arr, i, j);
			}
		} else {
			if (arr[j] > pivot) {
				i++;
				swap(arr, i, j);
			}
		}
	}

	swap(arr, i + 1, right);

	return i + 1;
};

const quickSort = (arr, left = 0, right = arr.length - 1, asc = true) => {
	if (left < right) {
		const pivot = partition(arr, left, right, asc);

		quickSort(arr, left, pivot - 1, asc);
		quickSort(arr, pivot + 1, right, asc);
	}

	return arr;
};

const arr = generateArray(60);
const arr2 = [...arr];

console.log(quickSort(arr, 0, arr.length - 1, true));
console.log(quickSort(arr2, 0, arr.length - 1, false));
