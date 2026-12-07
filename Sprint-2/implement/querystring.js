function parseQueryString(queryString) {
  const queryParams = {};

  if (typeof queryString !== "string") {
    return queryParams;
  }

  const cleanedQuery = queryString.startsWith("?")
    ? queryString.slice(1)
    : queryString;

  if (cleanedQuery.length === 0) {
    return queryParams;
  }

  const keyValuePairs = cleanedQuery.split("&");

  for (const pair of keyValuePairs) {
    if (pair.length === 0) {
      continue;
    }

    const separatorIndex = pair.indexOf("=");
    const rawKey = separatorIndex === -1 ? pair : pair.slice(0, separatorIndex);
    const rawValue =
      separatorIndex === -1 ? "" : pair.slice(separatorIndex + 1);

    const key = decodeURIComponent(rawKey);
    const value = decodeURIComponent(rawValue);

    queryParams[key] = value;
  }

  return queryParams;
}

module.exports = parseQueryString;
