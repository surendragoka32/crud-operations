import { useCallback, useEffect, useState } from 'react';
import { userService } from '../services/UserService.js';

/**
 * useUsers
 *
 * Bridges the UserService to React state. Pages consume this hook instead
 * of talking to the service directly, so the components stay declarative
 * (Single Responsibility: components render, the hook manages state and
 * orchestrates calls).
 */
export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      await userService.ensureSeeded();
      setUsers(userService.getAllUsers());
    } catch (err) {
      setError(err.message || 'Failed to load users.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const removeUser = useCallback((id) => {
    userService.deleteUser(id);
    setUsers(userService.getAllUsers());
  }, []);

  return { users, isLoading, error, refresh, removeUser };
}
