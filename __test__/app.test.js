const path = require("path");
const request = require("supertest");
const app = require("../app"); // adjust if your server file is named differently

describe("Express calculator routes", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("GET / serves index.html with 200", async () => {
    const res = await request(app)
      .get("/")
      .set("Accept", "text/html");

    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toMatch(/text\/html/);
  });

  test("GET /mean returns HTML form initially and JSON when requested", async () => {
    const initial = await request(app)
      .get("/mean")
      .set("Accept", "text/html");
    expect(initial.status).toBe(200);

    const calc = await request(app)
      .get("/mean")
      .query({ nums: " 2, 4, 6 " })
      .set("Accept", "application/json");
    expect(calc.status).toBe(200);
    expect(calc.body).toEqual({ operation: "mean", value: 4 });
  });

  test("GET /mean returns 400 on invalid or empty input", async () => {
    const badNum = await request(app)
      .get("/mean")
      .query({ nums: "1,abc,3" })
      .set("Accept", "text/html");
    expect(badNum.status).toBe(400);

    const empty = await request(app)
      .get("/mean")
      .query({ nums: "   " })
      .set("Accept", "text/html");
    expect(empty.status).toBe(400);
  });

  test("GET /median handles odd and even lists numerically", async () => {
    const odd = await request(app)
      .get("/median")
      .query({ nums: "10,2,1" })
      .set("Accept", "application/json");
    expect(odd.status).toBe(200);
    expect(odd.body).toEqual({ operation: "median", value: 2 });

    const even = await request(app)
      .get("/median")
      .query({ nums: "8,2,10,4" })
      .set("Accept", "application/json");
    expect(even.status).toBe(200);
    expect(even.body).toEqual({ operation: "median", value: 6 });
  });

  test("GET /mode returns tied modes and 400 on bad input", async () => {
    const tied = await request(app)
      .get("/mode")
      .query({ nums: "1,1,2,2,3" })
      .set("Accept", "application/json");
    expect(tied.status).toBe(200);
    expect(tied.body).toEqual({ operation: "mode", value: [1, 2] });

    const bad = await request(app)
      .get("/mode")
      .query({ nums: "1,,2" })
      .set("Accept", "text/html");
    expect(bad.status).toBe(400);
  });

  test("unknown route returns 404 and logs/serves fallback", async () => {
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});

    const res = await request(app)
      .get("/does-not-exist")
      .set("Accept", "text/html");

    expect(res.status).toBe(404);
    errorSpy.mockRestore();
  });
});