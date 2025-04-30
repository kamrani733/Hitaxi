/* eslint-disable @typescript-eslint/no-explicit-any */

const setItem = (key: string, value: any): void => {
  localStorage.setItem(key, JSON.stringify(value));
};

const getItem = (key: string): string | null | any => {
  if (localStorage.getItem(key)) return JSON.parse(localStorage.getItem(key)!);
  return null;
};
const getItemGeneric = (key: string): string | null => {
  if (localStorage.getItem(key)) return localStorage.getItem(key);
  return null;
};

const setItemGeneric = (key: string, value: any): void => {
  localStorage.setItem(key, value);
};

const removeItem = (key: string): void => {
  localStorage.removeItem(key); // Always remove the item, no check needed.
};

const clearStorage = (): void => {
  localStorage.clear();
};

export {
  setItem,
  getItem,
  removeItem,
  clearStorage,
  setItemGeneric,
  getItemGeneric,
};
