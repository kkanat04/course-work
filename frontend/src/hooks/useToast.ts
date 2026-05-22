import { useCallback, useRef, useState } from 'react';
import type { ToastMessage, ToastType } from '../types';

export const useToast = () => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const toastId = useRef(1);

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback(
    (type: ToastType, title: string, description?: string) => {
      const id = toastId.current;
      toastId.current += 1;

      setToasts((current) => [...current, { id, type, title, description }]);
      window.setTimeout(() => dismissToast(id), 4300);
    },
    [dismissToast],
  );

  return { dismissToast, notify, toasts };
};
