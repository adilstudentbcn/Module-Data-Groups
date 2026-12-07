const tally = require("./tally.js");

// Acceptance criteria:

// Given a function called tally
// When passed an array of items
// Then it should return an object containing the count for each unique item
test("returns an object containing the count for each unique item", () => {
  expect(tally(["a"])).toEqual({ a: 1 });
  expect(tally(["a", "b", "c"])).toEqual({ a: 1, b: 1, c: 1 });
});

// Given an empty array
// When passed to tally
// Then it should return an empty object
test("tally on an empty array returns an empty object", () => {
  expect(tally([])).toEqual({});
});

// Given an array with duplicate items
// When passed to tally
// Then it should return counts for each unique item
test("returns counts for each unique item when given an array with duplicates", () => {
  expect(tally(["a", "a", "a"])).toEqual({ a: 3 });
  expect(tally(["a", "a", "b", "c"])).toEqual({ a: 2, b: 1, c: 1 });
});

// Given an invalid input like a string
// When passed to tally
// Then it should throw an error
test("throws an error when given an invalid input like a string", () => {
  expect(() => tally("abc")).toThrow();
  expect(() => tally(123)).toThrow();
  expect(() => tally(null)).toThrow();
  expect(() => tally({ a: 1 })).toThrow();
});
