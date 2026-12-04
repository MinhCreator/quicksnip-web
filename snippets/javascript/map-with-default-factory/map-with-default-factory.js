class DefaultMap extends Map {
  constructor(createDefault, entries) {
    super(entries);
    this.createDefault = createDefault;
  }

  get(key) {
    if (!this.has(key)) {
      this.set(key, this.createDefault(key));
    }
    return super.get(key);
  }
}

const counts = new DefaultMap(() => 0);
counts.get("a"); // 0
counts.set("a", 5);
counts.get("a"); // 5
