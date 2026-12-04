class Queue {
  #items = [];

  enqueue(item) {
    this.#items.push(item);
  }
  dequeue() {
    return this.#items.shift();
  }
  peek() {
    return this.#items[0];
  }
  get size() {
    return this.#items.length;
  }
  get isEmpty() {
    return this.#items.length === 0;
  }
}

const q = new Queue();
q.enqueue(1);
q.enqueue(2);
q.dequeue(); // 1
