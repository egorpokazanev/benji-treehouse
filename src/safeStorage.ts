/**
 * Безопасная обёртка над localStorage для iOS Safari / WKWebView и ограниченных iframe.
 * При возникновении SecurityError, QuotaExceededError или отсутствии localStorage
 * автоматически использует резервное хранилище в оперативной памяти (in-memory fallback).
 */

const memoryStore: Record<string, string> = Object.create(null);

export function getItem(key: string): string | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const value = window.localStorage.getItem(key);
      if (value !== null) {
        memoryStore[key] = value;
        return value;
      }
    }
  } catch {
    // Fallback to in-memory store on iOS WKWebView / restricted iframe SecurityError
  }
  return Object.prototype.hasOwnProperty.call(memoryStore, key)
    ? memoryStore[key]
    : null;
}

export function setItem(key: string, value: string): void {
  const serialized = String(value);
  memoryStore[key] = serialized;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, serialized);
    }
  } catch {
    // Fallback to in-memory store on iOS WKWebView / QuotaExceededError / SecurityError
  }
}

export function removeItem(key: string): void {
  delete memoryStore[key];
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Fallback to in-memory store on iOS WKWebView / SecurityError
  }
}

export const safeStorage = {
  getItem,
  setItem,
  removeItem,
};

export default safeStorage;
