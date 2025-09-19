import { useContext, useState, useEffect, useCallback } from 'react';
import { store } from '@/store';
function useLocalStorage(key, initialValue) {
    const { dispatch } = useContext(store);
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            if (item) {
                const parsedItem = JSON.parse(item);
                return parsedItem;
            }
            return initialValue;
        }
        catch (error) {
            console.error(error);
            return initialValue;
        }
    });
    useEffect(() => {
        try {
            const item = window.localStorage.getItem(key);
            if (item) {
                const parsedItem = JSON.parse(item);
                dispatch({ type: 'SET_SESSION_USER', payload: parsedItem });
            }
        }
        catch (error) {
            console.error(error);
        }
    }, [key, dispatch]);
    const setValue = useCallback((value) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
            dispatch({ type: 'SET_SESSION_USER', payload: valueToStore });
        }
        catch (error) {
            console.error(error);
        }
    }, [key, storedValue, dispatch]);
    useEffect(() => {
        const handleStorageChange = (event) => {
            if (event.key === key && event.newValue) {
                const parsedItem = JSON.parse(event.newValue);
                setStoredValue(parsedItem);
                dispatch({ type: 'SET_SESSION_USER', payload: parsedItem });
            }
        };
        window.addEventListener('storage', handleStorageChange);
        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, [key, dispatch]);
    return [storedValue, setValue];
}
export default useLocalStorage;
