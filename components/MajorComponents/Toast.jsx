'use client'
import useAppStore from '@/Store/useAppStore';
import { motion } from 'framer-motion'; // Optional: For smoother animation
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

const Toast = () => {
  const { toastQueue, removeToast,clearToast } = useAppStore();
  const [timeLeft, setTimeLeft] = useState(100); // Percentage of time left
  const [isClosing, setIsClosing] = useState(false);
  
  useEffect(() => {
    if (toastQueue.length === 0) return;
  
    // Set the countdown time to 2 seconds (2000 ms).
    const countdownDuration = 2500;  // 2 seconds in milliseconds
    const intervalTime = 60;  // 20 ms interval between each update
    const decrementAmount = 100 / (countdownDuration / intervalTime);  // Decrement by a percentage amount
  
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          setIsClosing(true);
          removeToast();
          return 0;
        }
        return prev - decrementAmount;
      });
    }, intervalTime);
  
    return () => clearInterval(timer); 
  }, [toastQueue, removeToast]);
  
  

  if (toastQueue.length === 0) return null;

  const { message, type } = toastQueue[0]; // Get the first toast in the queue

  const getToastStyle = () => {
    switch (type) {
      case 'success':
        return 'bg-green-500 text-white';
      case 'error':
        return 'bg-red-500 text-white';
      case 'info':
        return 'bg-blue-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  return (
    <motion.div
      className={`fixed z-[9999999999999999999999999999999] top-5 right-1 md:right-5 p-4 rounded-lg shadow-md ${getToastStyle()} transition-transform transform ${
        isClosing ? 'toast-slide-out' : 'toast-bounce'
      }`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex justify-between items-center">
        <span className="font-medium">{message}</span>
        <button
          onClick={() => {
            setIsClosing(true);
            setTimeout(() => removeToast(), 300); // Allow animation to finish before removing the toast
          }}
          className="ml-4 text-white font-bold"
        >
          <X />
        </button>
      </div>
      <div className="mt-2 w-full h-1 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gray-500"
          style={{
            width: `${timeLeft}%`,
            transition: 'width 50ms linear',
          }}
        ></div>
      </div>
    </motion.div>
  );
};

export default Toast;
