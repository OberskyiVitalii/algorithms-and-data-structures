const printNumbers = (n, current = 1) => {
	if (current > n) return;
	console.log(current);
	printNumbers(n, current + 1);
};

const printRange = (min, max) => {
	console.log(min);
	if (min === max) return;
	if (min < max) {
		printRange(min + 1, max);
	} else {
		printRange(min - 1, max);
	}
};

const isPowerOfTwo = (n) => {
	if (n === 1) return true;
	if (n % 2 !== 0 || n === 0) return false;
	return isPowerOfTwo(n / 2);
};

const sumDigits = (n) => {
	if (n === 0) return 0;
	return (n % 10) + sumDigits(Math.floor(n / 10));
};

const printDigitsReverse = (n) => {
	console.log(n % 10);
	if (n < 10) return;
	printDigitsReverse(Math.floor(n / 10));
};

const printDigits = (n) => {
	if (n < 10) {
		console.log(n);
		return;
	}
	printDigits(Math.floor(n / 10));
	console.log(n % 10);
};

printNumbers(5);
console.log("======");
printRange(1, 5);
console.log("======");
console.log(isPowerOfTwo(7) ? "YES" : "NO");
console.log("======");
console.log(sumDigits(179));
console.log("======");
printDigitsReverse(179);
console.log("======");
printDigits(179);
