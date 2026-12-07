const parseQueryString = require("./querystring.js");

test("parses querystring values containing =", () => {
  expect(parseQueryString("equation=x=y+1")).toEqual({
    equation: "x=y+1",
  });
});

test("returns an empty object for an empty string or lone ?", () => {
  expect(parseQueryString("")).toEqual({});
  expect(parseQueryString("?")).toEqual({});
});

test("parses multiple key-value pairs and strips a leading ?", () => {
  expect(parseQueryString("name=Ada&language=JavaScript")).toEqual({
    name: "Ada",
    language: "JavaScript",
  });
  expect(parseQueryString("?page=2&sort=asc")).toEqual({
    page: "2",
    sort: "asc",
  });
});

test("handles keys with empty values, keys without =, and extra & separators", () => {
  expect(parseQueryString("search=&filter=all")).toEqual({
    search: "",
    filter: "all",
  });
  expect(parseQueryString("debug&mode=test")).toEqual({
    debug: "",
    mode: "test",
  });
  expect(parseQueryString("a=1&&b=2&")).toEqual({
    a: "1",
    b: "2",
  });
});

test("decodes percent-encoded characters", () => {
  expect(parseQueryString("city=New%20York&tag=C%2B%2B")).toEqual({
    city: "New York",
    tag: "C++",
  });
});
