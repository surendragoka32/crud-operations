/**
 * IRepository
 *
 * JavaScript has no formal interfaces, so this base class documents and
 * enforces the contract every concrete repository must follow. Any class
 * extending it (LocalStorageRepository today, an ApiRepository tomorrow)
 * can be substituted without the rest of the app knowing the difference —
 * this is what gives the Dependency Inversion / Liskov Substitution
 * properties in the data layer.
 *
 * Concrete repositories must implement:
 *   - getAll(): Array<T>
 *   - getById(id): T | undefined
 *   - create(item): T
 *   - update(id, partialItem): T | null
 *   - remove(id): boolean
 */
export default class IRepository {
  getAll() {
    throw new Error('getAll() must be implemented by the repository');
  }

  getById(_id) {
    throw new Error('getById() must be implemented by the repository');
  }

  create(_item) {
    throw new Error('create() must be implemented by the repository');
  }

  update(_id, _partialItem) {
    throw new Error('update() must be implemented by the repository');
  }

  remove(_id) {
    throw new Error('remove() must be implemented by the repository');
  }
}
