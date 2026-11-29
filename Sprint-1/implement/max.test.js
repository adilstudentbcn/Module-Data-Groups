const findMax = require("./max.js");

test("given an empty array, returns -Infinity", () => {
  expect(findMax([])).toEqual(-Infinity);
});

test("given an array with one number, returns that number", () => {
  expect(findMax([42])).toEqual(42);
});

test("given an array with both positive and negative numbers, returns the largest number", () => {
  expect(findMax([-10, 5, 25, -2])).toEqual(25);
});

test("given an array with just negative numbers, returns the closest one to zero", () => {
  expect(findMax([-20, -5, -100])).toEqual(-5);
});

test("given an array with decimal numbers, returns the largest decimal number", () => {
  expect(findMax([1.2, 3.75, 3.5])).toEqual(3.75);
});

test("given an array with non-number values, ignores them and returns the max", () => {
  expect(findMax(["hey", 10, "hi", 60, 10, null, undefined])).toEqual(60);
});

test("given an array with only non-number values, returns -Infinity", () => {
  expect(findMax(["hey", null, undefined, true])).toEqual(-Infinity);
});
