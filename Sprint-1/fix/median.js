function compareNumbers(a, b) {
  return a - b;
}

function calculateMedian(list) {
  if (!Array.isArray(list)) {
    return null;
  }

  const numbers = [];

  for (const item of list) {
    if (typeof item === "number") {
      numbers.push(item);
    }
  }

  if (numbers.length === 0) {
    return null;
  }

  const sortedNumbers = numbers.toSorted(compareNumbers);
  const middleIndex = Math.floor(sortedNumbers.length / 2);

  if (sortedNumbers.length % 2 === 0) {
    const leftMiddle = sortedNumbers[middleIndex - 1];
    const rightMiddle = sortedNumbers[middleIndex];
    return (leftMiddle + rightMiddle) / 2;
  }

  return sortedNumbers[middleIndex];
}

module.exports = calculateMedian;
