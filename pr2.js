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
	for (let i = 0; i < arr.length; i++) {
		for (let j = 0; j < arr.length - 1; j++) {
			if (
				(reverse && arr[j] < arr[j + 1]) ||
				(!reverse && arr[j] > arr[j + 1])
			) {
				let temp = arr[j];
				arr[j] = arr[j + 1];
				arr[j + 1] = temp;
			}
		}
	}

	return arr;
};

const insertionSort = (arr, reverse = false) => {
	for (let i = 1; i < arr.length; i++) {
		let current = arr[i];
		let j = i - 1;

		while (
			(reverse && j >= 0 && arr[j] < current) ||
			(!reverse && j >= 0 && arr[j] > current)
		) {
			arr[j + 1] = arr[j];
			j = j - 1;
		}
		arr[j + 1] = current;
	}

	return arr;
};

const selectionSort = (arr, reverse = false) => {
	for (let i = 0; i < arr.length - 1; i++) {
		let min = i;

		for (let j = i + 1; j < arr.length; j++) {
			if ((reverse && arr[j] > arr[min]) || (!reverse && arr[j] < arr[min])) {
				min = j;
			}
		}

		let temp = arr[i];
		arr[i] = arr[min];
		arr[min] = temp;
	}

	return arr;
};

const arr = generateArray(100);
printArray(arr);

console.log(bubbleSort(arr, false));
console.log(bubbleSort(arr, true));
console.log(insertionSort(arr, false));
console.log(insertionSort(arr, true));
console.log(selectionSort(arr, false));
console.log(selectionSort(arr, true));
