interface UserAPI {
  list(params: {
    page: number;
    limit: number;
  }): Promise<{ users: User[]; total: number }>;
  get(id: string): Promise<User>;
  create(data: Omit<User, "id">): Promise<User>;
  update(id: string, data: Partial<User>): Promise<User>;
  delete(id: string): Promise<void>;
}

function createUserAPI(client: ApiClient): UserAPI {
  return {
    list: (params) =>
      client.get("/users", {
        page: String(params.page),
        limit: String(params.limit),
      }),
    get: (id) => client.get(`/users/${id}`),
    create: (data) => client.post("/users", data),
    update: (id, data) => client.patch(`/users/${id}`, data),
    delete: (id) => client.delete(`/users/${id}`),
  };
}

const api = createUserAPI(
  new ApiClient({ baseUrl: "https://api.example.com" }),
);
const users = await api.list({ page: 1, limit: 20 });
