type PlainObject = Record<string, unknown>;

/** Deep-merge `override` onto `base`. Nested objects merge; leaf values in override win. */
export function deepMerge<T extends PlainObject>(base: T, override: Partial<T>): T {
  const result = { ...base } as T;

  for (const key of Object.keys(override) as Array<keyof T>) {
    const baseValue = base[key];
    const overrideValue = override[key];

    if (
      overrideValue &&
      typeof overrideValue === "object" &&
      !Array.isArray(overrideValue) &&
      baseValue &&
      typeof baseValue === "object" &&
      !Array.isArray(baseValue)
    ) {
      result[key] = deepMerge(
        baseValue as PlainObject,
        overrideValue as PlainObject
      ) as T[keyof T];
    } else if (overrideValue !== undefined) {
      result[key] = overrideValue as T[keyof T];
    }
  }

  return result;
}
