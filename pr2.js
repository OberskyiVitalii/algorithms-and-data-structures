const MIN = -1000;
const MAX = 1000;

const generateArray = (len) =>
	Array.from({ length: len }, () =>
		Math.floor(Math.random() * (MAX - MIN + 1) + MIN)
	);

const printArray = (arr) => {
	for (let i = 0; i < arr.length; i++) {
		console.log(`[cell - ${i}, value - ${arr[i]}]`);
	}
};

const bubbleSort = (arr, reverse = false) => {
	const result = [...arr]

	for (let i = 0; i < result.length; i++) {
		for (let j = 0; j < result.length - 1; j++) {
			if (
				(reverse && result[j] < result[j + 1]) ||
				(!reverse && result[j] > result[j + 1])
			) {
				let temp = result[j];
				result[j] = result[j + 1];
				result[j + 1] = temp;
			}
		}
	}

	return result;
};

const insertionSort = (arr, reverse = false) => {
    const result = [...arr]
    
	for (let i = 1; i < result.length; i++) {
		let current = result[i];
		let j = i - 1;

		while (
			(reverse && j >= 0 && result[j] < current) ||
			(!reverse && j >= 0 && result[j] > current)
		) {
			result[j + 1] = result[j];
			j = j - 1;
		}
		result[j + 1] = current;
	}

	return result;
};

const selectionSort = (arr, reverse = false) => {
    const result = [...arr]

	for (let i = 0; i < result.length - 1; i++) {
		let min = i;

		for (let j = i + 1; j < result.length; j++) {
			if ((reverse && result[j] > result[min]) || (!reverse && result[j] < result[min])) {
				min = j;
			}
		}

		let temp = result[i];
		result[i] = result[min];
		result[min] = temp;
	}

	return result;
};

const arr = generateArray(100);
printArray(arr);

console.log(bubbleSort(arr, false));
console.log(bubbleSort(arr, true));
console.log(insertionSort(arr, false));
console.log(insertionSort(arr, true));
console.log(selectionSort(arr, false));
console.log(selectionSort(arr, true));
