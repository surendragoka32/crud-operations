import { useCallback, useEffect, useState } from 'react';
import { userService } from '../services/UserService.js';

/**
 * useUser
 *
 * Loads a single user record by id and exposes it alongside loading/error
 * state. Used by the Edit/Details page so it doesn't need to know how the
 * record is actually fetched or stored.
 */
export default function useUser(id) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const load = useCallback(async () => {
    setIsLoading(true);
    setNotFound(false);
    await userService.ensureSeeded();
    const found = userService.getUserById(id);
    if (!found) {
      setNotFound(true);
      setUser(null);
    } else {
      setUser(found);
    }
    setIsLoading(false);
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  return { user, isLoading, notFound, reload: load };
}
