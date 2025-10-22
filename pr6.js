class Stack {
	count;
	stack;

	constructor() {
		this.stack = [];
		this.count = 0;
	}

	peek() {
		if (this.isEmpty()) return null;

		return this.stack[this.count - 1];
	}

	push(value) {
		this.stack[this.count] = value;
		this.count++;
	}

	pop() {
		if (this.isEmpty()) return null;

		this.count--;
		const element = this.stack[this.count];

		delete this.stack[this.count];

		return element;
	}

	clear() {
		this.stack = [];
		this.count = 0;
	}

	size() {
		return this.count;
	}

	toString() {
		if (this.isEmpty()) return null;

		return this.stack.join(", ");
	}

	isEmpty() {
		return this.count === 0;
	}
}

const stack = new Stack();

stack.push(1);
stack.push(2);
stack.push(3);
stack.push(4);
stack.push(5);

console.log(stack.toString());
console.log(stack.peek());
console.log(stack.pop());
console.log(stack.size());
stack.clear();
console.log(stack.toString());
console.log(stack.isEmpty());
