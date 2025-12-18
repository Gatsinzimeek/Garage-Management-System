import api from "./api";

describe("api service", () => {
  test("has correct baseURL", () => {
    expect(api.defaults.baseURL).toBe("http://localhost:5000/api");
  });
});


