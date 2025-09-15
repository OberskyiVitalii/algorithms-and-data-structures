const MIN = -100;
const MAX = 100;

const generateRandomNumber = () => {
	return Math.floor(Math.random() * (MAX - MIN + 1) + MIN);
};

const generateArray = (len) => {
	return Array.from({ length: len }, generateRandomNumber);
};

const printArray = (arr) => {
	for (let i = 0; i < arr.length; i++) {
		console.log(`[Елемент_${i + 1}_значення_${arr[i]}]`);
	}
};

const calculateCountAndSumEven = (arr, min, max) => {
	let count = 0;
	let sum = 0;
	for (let i = 0; i < arr.length; i++) {
		if (arr[i] >= min && arr[i] <= max && arr[i] % 2 === 0) {
			count++;
			sum += arr[i];
		}
	}
	return { count, sum };
};

const calculateAvg = (arr) => {
	let sum = 0;

	for (let i = 0; i < arr.length; i++) sum += arr[i];

	return sum / arr.length;
};

const calculateAvgAndCount = (arr) => {
	const avg = calculateAvg(arr);
	let count = 0;

	for (let i = 0; i < arr.length; i++) if (arr[i] > avg) count++;

	return { avg, count };
};

const sumArrays = (arr1, arr2) => {
	if (arr1.length !== arr2.length) return [];

	const result = [];

	for (let i = 0; i < arr1.length; i++)
		result[result.length] = arr1[i] + arr2[i];

	return result;
};

const concatArrays = (...arrs) => {
	const result = [];
	let index = 0;

	for (let i = 0; i < arrs.length; i++) {
		for (let j = 0; j < arrs[i].length; j++) {
			result[index] = arrs[i][j];
			index++;
		}
	}

	return result;
};

const swapMaxAndMin = (arr) => {
	const max = Math.max(...arr);
	const min = Math.min(...arr);

	for (let i = 0; i < arr.length; i++) {
		if (arr[i] === max) arr[i] = min;
		else if (arr[i] === min) arr[i] = max;
	}

	return arr;
};

const splitArray = (arr) => {
	const positive = [];
	const negative = [];

	for (let i = 0; i < arr.length; i++) {
		if (arr[i] >= 0) positive[positive.length] = arr[i];
		else negative[negative.length] = arr[i];
	}

	return { positive, negative };
};

const removeDuplicatesOfMinMax = (arr) => {
	const min = Math.min(...arr);
	const max = Math.max(...arr);

	const result = [];

	let minFound = false;
	let maxFound = false;

	for (let i = 0; i < arr.length; i++) {
		if (arr[i] === min) {
			if (!minFound) {
				result[result.length] = arr[i];
				minFound = true;
			}
		} else if (arr[i] === max) {
			if (!maxFound) {
				result[result.length] = arr[i];
				maxFound = true;
			}
		} else {
			result[result.length] = arr[i];
		}
	}

	return result;
};

const arrayBetweenAverages = (arr1, arr2) => {
	const avg1 = calculateAvg(arr1);
	const avg2 = calculateAvg(arr2);

	const minAvg = Math.min(avg1, avg2);
	const maxAvg = Math.max(avg1, avg2);

	const combined = concatArrays(arr1, arr2);
	const result = [];

	for (let i = 0; i < combined.length; i++) {
		if (combined[i] >= minAvg && combined[i] <= maxAvg) {
			result[result.length] = combined[i];
		}
	}

	return result;
};

const mainArr = generateArray(10);
const arrForSum = generateArray(10);
const arrForConcat = generateArray(5);

printArray(mainArr);
console.log(calculateCountAndSumEven(mainArr, -20, 40));
console.log(calculateAvgAndCount(mainArr));
console.log(sumArrays(mainArr, arrForSum));
console.log(concatArrays(mainArr, arrForConcat));
console.log(swapMaxAndMin(mainArr));
console.log(splitArray(mainArr));
console.log(removeDuplicatesOfMinMax(mainArr));
console.log(arrayBetweenAverages(mainArr, arrForSum));
