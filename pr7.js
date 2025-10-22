class QueueNode {
	constructor(value, next = null) {
		this.value = value;
		this.next = next;
	}
}

class Queue {
	constructor() {
		this.head = null;
		this.tail = null;
		this.size = 0;
	}

	enqueue(element) {
		const node = new QueueNode(element);

		if (this.isEmpty()) {
			this.head = node;
			this.tail = node;
		} else {
			this.tail.next = node;
			this.tail = node;
		}

		this.size++;
	}

	dequeue() {
		if (this.isEmpty()) return null;

		const value = this.head.value;
		this.head = this.head.next;
		this.size--;

		if (this.isEmpty()) this.tail = null;

		return value;
	}

	peek() {
		if (this.isEmpty()) return null;

		return this.head.value;
	}

	clear() {
		this.head = null;
		this.tail = null;
		this.size = 0;
	}

	count() {
		return this.size;
	}

	isEmpty() {
		return this.size === 0;
	}

	toString() {
		if (this.isEmpty()) return "";

		let string = `${this.head.value}`;

		let current = this.head.next;
		while (current) {
			string += `, ${current.value}`;
			current = current.next;
		}

		return string;
	}
}

const queue = new Queue();

queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);

console.log(queue.toString());
console.log(queue.count());
console.log(queue.peek());
console.log(queue.dequeue());
console.log(queue.toString());
queue.clear();
console.log(queue.toString());
