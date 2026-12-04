// tests/users.test.js
const request = require("supertest");
const app = require("../app");
const mongoose = require("mongoose");

beforeAll(async () => {
  await mongoose.connect(process.env.MONGODB_URI_TEST);
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

describe("POST /api/users", () => {
  it("should create a new user", async () => {
    const res = await request(app)
      .post("/api/users")
      .send({ email: "test@test.com", password: "password123", name: "Test" })
      .expect(201);

    expect(res.body.success).toBe(true);
    expect(res.body.data.email).toBe("test@test.com");
  });

  it("should return 400 for invalid input", async () => {
    const res = await request(app)
      .post("/api/users")
      .send({ email: "invalid" })
      .expect(400);

    expect(res.body.error).toBe("Validation failed");
  });
});

describe("GET /api/users", () => {
  it("should return paginated users", async () => {
    const res = await request(app)
      .get("/api/users?page=1&limit=10")
      .set("Authorization", `Bearer ${testToken}`)
      .expect(200);

    expect(res.body.success).toBe(true);
    expect(res.body.meta).toHaveProperty("totalPages");
  });

  it("should return 401 without auth token", async () => {
    await request(app).get("/api/users").expect(401);
  });
});
