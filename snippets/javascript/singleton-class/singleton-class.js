class Singleton {
  static #instance;

  constructor() {
    if (Singleton.#instance) return Singleton.#instance;
    Singleton.#instance = this;
  }

  static getInstance() {
    if (!Singleton.#instance) new Singleton();
    return Singleton.#instance;
  }
}

const a = new Singleton();
const b = new Singleton();
a === b; // true
