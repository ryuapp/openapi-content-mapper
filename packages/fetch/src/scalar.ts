export function serializeScalar(value: unknown) {
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  throw new TypeError("Expected a string, number, or boolean parameter value.");
}
