const generateMatrix = (size, min, max) => {
	const matrix = [];

	for (let i = 0; i < size; i++) {
		matrix[i] = [];
		for (let j = 0; j < size; j++) {
			const randomNumber = Math.floor(Math.random() * (max - min + 1) + min);
			matrix[i][j] = randomNumber;
		}
	}

	return matrix;
};

const cloneMatrix = (mat) => {
	const copy = [];
	for (let i = 0; i < mat.length; i++) {
		copy[i] = [];
		for (let j = 0; j < mat[i].length; j++) {
			copy[i][j] = mat[i][j];
		}
	}
	return copy;
};

const printMatrix = (mat) => {
	let header = "\t\t";
	for (let n = 1; n <= mat[0].length; n++) {
		header += `стовпець ${n}\t\t`;
	}
	console.log(header);

	for (let i = 0; i < mat.length; i++) {
		let rowStr = `рядок ${i + 1}\t`;
		for (let j = 0; j < mat[i].length; j++) {
			rowStr += `\t${mat[i][j]}\t\t`;
		}
		console.log(rowStr);
	}
};

const cyclicShiftMatrix = (mat, k) => {
	const result = cloneMatrix(mat);

	for (let i = 0; i < mat.length; i++) {
		for (let j = 0; j < mat[i].length; j++) {
			if (
				i + k < mat.length &&
				j - k < mat.length &&
				i + k >= 0 &&
				j - k >= 0
			) {
				result[i][j] = mat[i + k][j - k];
			} else {
				result[i][j] = 0;
			}
		}
	}

	return result;
};

const sumAfterThird = (mat) => {
	const result = [];

	for (let i = 0; i < mat.length; i++) {
		let sum = 0;

		for (let j = 2; j < mat[i].length; j++) sum += mat[i][j];

		result[i] = sum;
	}

	return result;
};

const deductAvg = (mat) => {
	const result = cloneMatrix(mat);

	for (let i = 0; i < mat.length; i++) {
		let avg = 0;

		for (let j = 0; j < mat[i].length; j++) avg += result[i][j];

		avg /= mat.length;
		avg = Math.floor(avg);

		for (let j = 0; j < mat[i].length; j++) result[i][j] -= avg;
	}

	return result;
};

const findMaxAndDeleteRowsAndColumnsWithMax = (mat) => {
	let max = mat[0][0];

	for (let i = 0; i < mat.length; i++) {
		for (let j = 0; j < mat[i].length; j++) {
			if (mat[i][j] > max) max = mat[i][j];
		}
	}

	const rowsToDelete = new Array(mat.length).fill(false);
	const colsToDelete = new Array(mat[0].length).fill(false);

	for (let i = 0; i < mat.length; i++) {
		for (let j = 0; j < mat[i].length; j++) {
			if (mat[i][j] === max) {
				rowsToDelete[i] = true;
				colsToDelete[j] = true;
			}
		}
	}

	const result = [];

	for (let i = 0; i < mat.length; i++) {
		if (rowsToDelete[i]) continue;

		const newRow = [];
		for (let j = 0; j < mat[i].length; j++) {
			if (colsToDelete[j]) continue;
			newRow[newRow.length] = mat[i][j];
		}

		if (newRow.length > 0) result[result.length] = newRow;
	}

	return result;
};

const swapColsByMinMax = (mat) => {
	const result = cloneMatrix(mat);

	for (let i = 0; i < mat.length; i++) {
		let min = mat[i][0];
		let max = mat[i][0];

		for (let j = 0; j < mat[i].length; j++) {
			if (mat[i][j] < min) min = mat[i][j];
			if (mat[i][j] > max) max = mat[i][j];
		}

		for (let j = 0; j < mat[i].length; j++) {
			if (mat[i][j] === min) result[i][j] = max;
			if (mat[i][j] === max) result[i][j] = min;
		}
	}

	return result;
};

const findMaxAndDeleteRowAndColumn = (mat) => {
	let max = mat[0][0];
	let maxRow = 0;
	let maxCol = 0;

	for (let i = 0; i < mat.length; i++) {
		for (let j = 0; j < mat[i].length; j++) {
			if (mat[i][j] > max) {
				max = mat[i][j];
				maxRow = i;
				maxCol = j;
			}
		}
	}

	const result = [];

	for (let i = 0; i < mat.length; i++) {
		if (i === maxRow) continue;

		const newRow = [];

		for (let j = 0; j < mat[i].length; j++) {
			if (j === maxCol) continue;
			newRow[newRow.length] = mat[i][j];
		}

		result[result.length] = newRow;
	}

	return result;
};

const matrix = generateMatrix(5, 1, 10);

printMatrix(matrix);
console.log(cyclicShiftMatrix(matrix, 1));
console.log(sumAfterThird(matrix));
console.log(deductAvg(matrix));
console.log(findMaxAndDeleteRowsAndColumnsWithMax(matrix));
console.log(swapColsByMinMax(matrix));
console.log(findMaxAndDeleteRowAndColumn(matrix));
