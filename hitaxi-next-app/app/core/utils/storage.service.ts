const setItem = (key: string, value: any): void => {
  localStorage.setItem(key, JSON.stringify(value));
};

const getItem = (key: string): any | null => {
  const item = localStorage.getItem(key);
  if (item) {
    try {
      return JSON.parse(item);  
    } catch (error) {
      console.error("Invalid JSON in localStorage:", error);
      return null;
    }
  }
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
