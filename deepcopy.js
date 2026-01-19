function deepClone(value) {
  if (value === null || typeof value !== "object") {
    return value; // primitive values
  }

  if (Array.isArray(value)) {
    return value.map(item => deepClone(item)); // clone each element
  }

  // plain object
  const copy = {};
  for (let key in value) {
    if (value.hasOwnProperty(key)) {
      copy[key] = deepClone(value[key]); // clone each property
    }
  }
  return copy;
}
