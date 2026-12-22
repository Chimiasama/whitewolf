import React, { useEffect, useRef } from 'react';
import { CheckCircle, ExclamationCircle } from './ui/Icons';

export interface NotificationProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export const Notification: React.FC<NotificationProps> = ({
  message: sMessage,
  type: sType,
  onClose: fnOnClose,
}) => {
  const fnOnCloseRef = useRef(fnOnClose);
  useEffect(() => { fnOnCloseRef.current = fnOnClose; }, [fnOnClose]);

  useEffect(() => {
    const timer = setTimeout(() => fnOnCloseRef.current(), 3000);
    return () => clearTimeout(timer);
    // Restart auto-dismiss only when message or type changes, not on parent re-renders.
  }, [sMessage, sType]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-2xl border flex items-center gap-3 z-50 animate-fadeInUp ${
        sType === 'success' ? 'bg-gray-900 border-green-500 text-green-400' : 'bg-gray-900 border-red-500 text-red-400'
      }`}
    >
      {sType === 'success' ? <CheckCircle /> : <ExclamationCircle />}
      <span className="font-bold">{sMessage}</span>
    </div>
  );
};
