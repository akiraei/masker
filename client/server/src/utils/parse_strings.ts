/* eslint-disable @typescript-eslint/no-explicit-any */
export const toCamel = (str: string) =>
  str.replace(/[_-](\w)/g, (_, c) => c.toUpperCase());

export function camelcaseKeys(obj: Record<string, any>): Record<string, any> {
  const result: Record<string, any> = {};
  for (const key in obj) {
    const value = obj[key];
    const camelKey = toCamel(key);

    result[camelKey] =
      value !== null &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      !(value instanceof Date)
        ? camelcaseKeys(value)
        : value;
  }

  return result;
}

export const toSnake = (str: string) =>
  str
    .replace(/([A-Z])/g, "_$1")
    .replace(/-/g, "_")
    .toLowerCase();

export function snakecaseKeys(obj: Record<string, any>): Record<string, any> {
  const result: Record<string, any> = {};
  for (const key in obj) {
    const value = obj[key];
    const snakeKey = toSnake(key);

    result[snakeKey] =
      value !== null &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      !(value instanceof Date)
        ? snakecaseKeys(value)
        : value;
  }

  return result;
}

export const parsePhone = (phone: string | number) => {
  let target = "";

  if (typeof phone === "number") {
    target = phone.toString();
  } else {
    target = phone;
  }

  if (target.indexOf("-") > -1) {
    target = target.replace(/-/g, "");
  }

  if (target[0] !== "0") {
    target = "0" + target;
  }

  return target;
};
