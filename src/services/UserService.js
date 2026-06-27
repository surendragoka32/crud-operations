import LocalStorageRepository from '../repositories/LocalStorageRepository.js';
import { validateUser } from '../models/userModel.js';

const STORAGE_KEY = 'crud-app:users';
const SEED_URL = '/data.json';

/**
 * UserService
 *
 * Owns all user-related business rules (validation before writes) and
 * delegates persistence to whatever repository it is given. The service
 * depends on the IRepository abstraction (here, a LocalStorageRepository
 * instance) rather than constructing it internally — this is Dependency
 * Inversion: pages/hooks talk to UserService, UserService talks to a
 * repository contract, and the concrete storage mechanism can change
 * without touching this class's public API.
 */
export default class UserService {
  constructor(repository) {
    this.repository = repository;
  }

  /**
   * Ensures the local store has data to show on first run by fetching the
   * bundled data.json seed file. This satisfies "load data from JSON" while
   * still allowing full CRUD persistence afterwards.
   */
  async ensureSeeded() {
    const existing = window.localStorage.getItem(STORAGE_KEY);
    if (existing !== null) return;

    try {
      const response = await fetch(SEED_URL);
      if (!response.ok) throw new Error(`Failed to load seed data (${response.status})`);
      const seedUsers = await response.json();
      this.repository.seed(seedUsers);
    } catch (error) {
      console.error('Could not seed users from data.json', error);
      this.repository.seed([]);
    }
  }

  getAllUsers() {
    return this.repository.getAll();
  }

  getUserById(id) {
    return this.repository.getById(id);
  }

  createUser(userData) {
    const errors = validateUser(userData);
    if (Object.keys(errors).length > 0) {
      const error = new Error('Validation failed');
      error.fieldErrors = errors;
      throw error;
    }
    return this.repository.create(userData);
  }

  updateUser(id, userData) {
    const errors = validateUser(userData);
    if (Object.keys(errors).length > 0) {
      const error = new Error('Validation failed');
      error.fieldErrors = errors;
      throw error;
    }
    return this.repository.update(id, userData);
  }

  deleteUser(id) {
    return this.repository.remove(id);
  }
}

/**
 * Singleton instance used across the app. Constructed here, once, by
 * injecting the LocalStorageRepository — the only place in the codebase
 * that wires a concrete repository to the service.
 */
export const userService = new UserService(new LocalStorageRepository(STORAGE_KEY));
