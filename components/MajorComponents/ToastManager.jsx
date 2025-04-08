'use client'
import useAppStore from '@/Store/useAppStore';
import { useEffect } from 'react';
import Toast from './Toast';

const ToastManager = () => {
  const { toastQueue, showToast } = useAppStore();

  

  return (
    <>
      <div className="fixed top-0 right-0 p-4 z-50">
        {toastQueue.length > 0 && <Toast />}
      </div>
    </>
  );
};

export default ToastManager;
