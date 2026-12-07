const createLookup = require("./lookup.js");

test("creates a country currency code lookup for multiple codes", () => {
  const pairs = [
    ["US", "USD"],
    ["CA", "CAD"],
    ["GB", "GBP"],
  ];

  expect(createLookup(pairs)).toEqual({
    US: "USD",
    CA: "CAD",
    GB: "GBP",
  });
});

test("creates a lookup for a single country-currency pair", () => {
  expect(createLookup([["JP", "JPY"]])).toEqual({ JP: "JPY" });
});

test("returns an empty object when given an empty array", () => {
  expect(createLookup([])).toEqual({});
});
