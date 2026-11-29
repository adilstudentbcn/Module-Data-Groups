const dedupe = require("./dedupe.js");

test("given an empty array, it returns an empty array", () => {
  expect(dedupe([])).toEqual([]);
});

test("given an array with no duplicates, it returns a copy of the original array", () => {
  const original = [1, 2, 3, 4];
  const result = dedupe(original);

  expect(result).toEqual([1, 2, 3, 4]);
  expect(result).not.toBe(original);
});

test("given an array with strings or numbers, removes duplicates preserving first occurrence", () => {
  expect(dedupe(["a", "a", "a", "b", "b", "c"])).toEqual(["a", "b", "c"]);
  expect(dedupe([5, 1, 1, 2, 3, 2, 5, 8])).toEqual([5, 1, 2, 3, 8]);
  expect(dedupe([1, 2, 1])).toEqual([1, 2]);
});
