// src/hooks/use-toast.ts
import { useState } from 'react';

export const useToast = () => {
  const [toast, setToast] = useState<{ title: string; description: string; variant: string } | null>(null);

  const showToast = (newToast: { title: string; description: string; variant: string }) => {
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
