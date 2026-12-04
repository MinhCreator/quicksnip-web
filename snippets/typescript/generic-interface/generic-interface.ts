interface Repository<T, ID = string> {
  findById(id: ID): Promise<T | null>;
  findAll(): Promise<T[]>;
  create(data: Omit<T, "id">): Promise<T>;
  update(id: ID, data: Partial<T>): Promise<T>;
  delete(id: ID): Promise<void>;
}

class UserRepo implements Repository<{ id: string; name: string }> {
  async findById(id: string) {
    return null;
  }
  async findAll() {
    return [];
  }
  async create(data) {
    return { id: "1", ...data };
  }
  async update(id, data) {
    return { id, name: "" };
  }
  async delete(id) {}
}
