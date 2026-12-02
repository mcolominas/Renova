export function joinValues(values, join = " ") {
  return values.filter(Boolean).join(join);
}
