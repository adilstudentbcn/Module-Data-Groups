const sum = require("./sum.js");

test("given an empty array, returns 0", () => {
  expect(sum([])).toEqual(0);
});

test("given an array with just one number, returns that number", () => {
  expect(sum([42])).toEqual(42);
});

test("given an array containing negative numbers, returns the correct total sum", () => {
  expect(sum([10, -4, -6, 5])).toEqual(5);
});

test("given an array with decimal numbers, returns the correct total sum", () => {
  expect(sum([1.5, 2.5, 3])).toEqual(7);
});

test("given an array containing non-number values, ignores them and sums the numbers", () => {
  expect(sum(["hey", 10, "hi", 60, 10, null, undefined])).toEqual(80);
});

test("given an array with only non-number values, returns 0", () => {
  expect(sum(["hey", null, undefined, true])).toEqual(0);
});
