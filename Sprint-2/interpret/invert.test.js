const invert = require("./invert.js");

test("returns an empty object when given an empty object", () => {
  expect(invert({})).toEqual({});
});

test("swaps key and value for a single property", () => {
  expect(invert({ a: 1 })).toEqual({ 1: "a" });
});

test("swaps keys and values for multiple properties", () => {
  expect(invert({ a: 1, b: 2 })).toEqual({ 1: "a", 2: "b" });
  expect(invert({ x: 10, y: 20 })).toEqual({ 10: "x", 20: "y" });
});

test("swaps string keys and values without mutating the original object", () => {
  const original = { firstName: "Ada", lastName: "Lovelace" };
  const result = invert(original);

  expect(result).toEqual({ Ada: "firstName", Lovelace: "lastName" });
  expect(original).toEqual({ firstName: "Ada", lastName: "Lovelace" });
});
