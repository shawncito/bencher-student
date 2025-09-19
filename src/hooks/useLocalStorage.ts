import { useContext, useState, useEffect, useCallback } from 'react';
import { SessionUser } from '@/lib/types';
import { store } from '@/store';

function useLocalStorage<T>(key: string, initialValue: T) {
  const { dispatch } = useContext(store);
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        const parsedItem = JSON.parse(item) as T;
        return parsedItem;
      }
      return initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        const parsedItem = JSON.parse(item) as T;
        dispatch({ type: 'SET_SESSION_USER', payload: parsedItem as SessionUser });
      }
    } catch (error) {
      console.error(error);
    }
  }, [key, dispatch]);

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
      dispatch({ type: 'SET_SESSION_USER', payload: valueToStore as SessionUser });
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue, dispatch]);

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === key && event.newValue) {
        const parsedItem = JSON.parse(event.newValue) as T;
        setStoredValue(parsedItem);
        dispatch({ type: 'SET_SESSION_USER', payload: parsedItem as SessionUser });
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [key, dispatch]);

  return [storedValue, setValue] as const;
}

export default useLocalStorage;