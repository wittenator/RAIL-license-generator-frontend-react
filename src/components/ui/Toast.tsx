import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import {
  Snackbar,
  Alert,
  AlertTitle,
  Button,
  Box,
} from '@mui/material';
import { AppError } from '../../types/errors';

interface Toast {
  id: string;
  error: AppError;
  duration?: number;
}

interface ToastContextType {
  showError: (error: AppError, duration?: number) => void;
  hideToast: (id: string) => void;
  clearAll: () => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

interface ToastProviderProps {
  children: ReactNode;
  maxToasts?: number;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ 
  children, 
  maxToasts = 3 
}) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const generateId = () => Math.random().toString(36).substring(2, 9);

  const showError = (error: AppError, duration = 6000) => {
    const id = generateId();
    const newToast: Toast = { id, error, duration };
    
    setToasts(prev => {
      const updated = [...prev, newToast];
      // Limit number of toasts
      return updated.slice(-maxToasts);
    });

    // Auto-hide after duration
    if (duration > 0) {
      setTimeout(() => {
        hideToast(id);
      }, duration);
    }
  };

  const hideToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const clearAll = () => {
    setToasts([]);
  };

  return (
    <ToastContext.Provider value={{ showError, hideToast, clearAll }}>
      {children}
      <ToastContainer toasts={toasts} onClose={hideToast} />
    </ToastContext.Provider>
  );
};

interface ToastContainerProps {
  toasts: Toast[];
  onClose: (id: string) => void;
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onClose }) => {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 24,
        right: 24,
        zIndex: 10000,
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
        maxWidth: { xs: '90vw', sm: 400 },
      }}
    >
      {toasts.map(toast => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onClose={() => onClose(toast.id)}
        />
      ))}
    </Box>
  );
};

interface ToastItemProps {
  toast: Toast;
  onClose: () => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, onClose }) => {
  const { error } = toast;

  const getSeverity = () => {
    switch (error.type) {
      case 'NETWORK_ERROR':
      case 'OFFLINE_ERROR':
        return 'warning';
      case 'SERVER_ERROR':
      case 'DATA_ERROR':
      case 'TIMEOUT_ERROR':
        return 'error';
      case 'VALIDATION_ERROR':
        return 'info';
      default:
        return 'error';
    }
  };

  const handleAction = () => {
    if (error.action) {
      error.action();
    }
    onClose();
  };

  return (
    <Alert
      severity={getSeverity()}
      onClose={onClose}
      action={
        error.actionLabel && error.action ? (
          <Button color="inherit" size="small" onClick={handleAction}>
            {error.actionLabel}
          </Button>
        ) : undefined
      }
      sx={{
        boxShadow: 3,
        '& .MuiAlert-message': {
          width: '100%',
        },
      }}
    >
      <AlertTitle>{error.message}</AlertTitle>
      {error.userMessage}
      {error.details && process.env.NODE_ENV === 'development' && (
        <Box sx={{ mt: 1, fontSize: '0.8rem', opacity: 0.8, fontFamily: 'monospace' }}>
          {error.details}
        </Box>
      )}
    </Alert>
  );
};

// Higher-order component for easy integration
export const withToast = <P extends object>(
  Component: React.ComponentType<P>
): React.FC<P> => {
  return (props: P) => (
    <ToastProvider>
      <Component {...props} />
    </ToastProvider>
  );
};