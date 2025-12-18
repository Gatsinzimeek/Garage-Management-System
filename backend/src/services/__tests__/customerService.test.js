import {
  listCustomers,
  getCustomer,
} from "../customerService.js";

// These are very simple example tests just to verify Jest is wired up.
describe("customerService basic tests", () => {
  test("listCustomers is a function", () => {
    expect(typeof listCustomers).toBe("function");
  });

  test("getCustomer is a function", () => {
    expect(typeof getCustomer).toBe("function");
  });
});


