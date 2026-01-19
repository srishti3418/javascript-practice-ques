function isEqual(a, b, visited = new WeakMap()) {
  if (a === b) return true;

  // Handle non-objects
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") {
    return false;
  }

  // Circular reference check
  if (visited.has(a)) return visited.get(a) === b;
  visited.set(a, b);

  // Array / Object mismatch
  if (Array.isArray(a) !== Array.isArray(b)) return false;

  const keys1 = Object.keys(a);
  const keys2 = Object.keys(b);
  if (keys1.length !== keys2.length) return false;

  for (let key of keys1) {
    if (!keys2.includes(key)) return false;
    if (!isEqual(a[key], b[key], visited)) return false;
  }

  return true;
}