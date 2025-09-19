// src/hooks/use-toast.ts
import { useState } from 'react';
export const useToast = () => {
    const [toast, setToast] = useState(null);
    const showToast = (newToast) => {
        setToast(newToast);
        setTimeout(() => {
            setToast(null);
        }, 3000); // Display the toast for 3 seconds
    };
    return {
        toast,
        showToast,
    };
};
