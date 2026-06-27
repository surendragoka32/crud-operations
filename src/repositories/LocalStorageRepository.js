import IRepository from './IRepository.js';

/**
 * LocalStorageRepository
 *
 * Generic CRUD persistence backed by the browser's localStorage, storing
 * the entire collection as a single JSON string under `storageKey`.
 *
 * Single Responsibility: this class only knows how to read/write a JSON
 * array to localStorage. It does not know anything about "users" — that
 * domain knowledge lives in the service layer (UserService) which depends
 * on this class only through the IRepository contract, so the persistence
 * mechanism could be swapped for a real HTTP API later without touching
 * any component or page.
 */
export default class LocalStorageRepository extends IRepository {
  constructor(storageKey) {
    super();
    this.storageKey = storageKey;
  }

  _readAll() {
    try {
      const raw = window.localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch (error) {
      console.error(`Failed to read "${this.storageKey}" from localStorage`, error);
      return [];
    }
  }

  _writeAll(items) {
    window.localStorage.setItem(this.storageKey, JSON.stringify(items));
    return items;
  }

  /** Replaces the whole collection in one shot (used for seeding from JSON). */
  seed(items) {
    const existing = window.localStorage.getItem(this.storageKey);
    if (existing === null) {
      this._writeAll(items);
    }
    return this._readAll();
  }

  getAll() {
    return this._readAll();
  }

  getById(id) {
    return this._readAll().find((item) => item.id === id);
  }

  create(item) {
    const items = this._readAll();
    const newItem = {
      ...item,
      id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    };
    items.push(newItem);
    this._writeAll(items);
    return newItem;
  }

  update(id, partialItem) {
    const items = this._readAll();
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return null;

    const updated = { ...items[index], ...partialItem, id };
    items[index] = updated;
    this._writeAll(items);
    return updated;
  }

  remove(id) {
    const items = this._readAll();
    const next = items.filter((item) => item.id !== id);
    const removed = next.length !== items.length;
    this._writeAll(next);
    return removed;
  }
}
