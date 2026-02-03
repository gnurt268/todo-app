import React from 'react';
import { useApp } from '../../contexts/AppContext';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';

const Notification = () => {
  const { notification } = useApp();

  if (!notification) return null;

  const isError = notification.type === 'error';

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-in">
      <div className={`${isError ? 'bg-red-500' : 'bg-green-500'} text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2`}>
        {isError ? <ErrorIcon /> : <CheckCircleIcon />}
        <span>{notification.message}</span>
      </div>
    </div>
  );
};

export default Notification;