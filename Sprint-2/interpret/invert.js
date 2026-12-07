function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    const invertedObj = {};

    for (const [key, value] of Object.entries(obj)) {
      invertedObj[value] = key;
    }

    return invertedObj;
  }

  return invertedObj;
}
exports = module.exports = invert;

// a) What is the current return value when invert is called with { a : 1 }
// Current return value: { key: 1 }

// b) What is the current return value when invert is called with { a: 1, b: 2 }
// Current return value: { key: 2 }

// c) What is the target return value when invert is called with {a : 1, b: 2}
// Target return value: { "1": "a", "2": "b" }

// c) What does Object.entries return? Why is it needed in this program?
//Object.entries(obj) returns an array of [key, value] pairs, becasue objects are not iterable directly with a for...of loop.

// d) Explain why the current return value is different from the target output
// this line invertedObj.key = value; creates a new property called key, and give it the value of 1, then in the next iteration overwrite its value to 2 and etc..

// e) Fix the implementation of invert (and write tests to prove it's fixed!)
