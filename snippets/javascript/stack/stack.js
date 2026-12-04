class Stack {
  #items = [];

  push(item) {
    this.#items.push(item);
  }
  pop() {
    return this.#items.pop();
  }
  peek() {
    return this.#items[this.#items.length - 1];
  }
  get size() {
    return this.#items.length;
  }
  get isEmpty() {
    return this.#items.length === 0;
  }
  clear() {
    this.#items = [];
  }
}

const stack = new Stack();
stack.push(1);
stack.push(2);
stack.pop(); // 2
