// Enhanced error types for better error handling

export const ErrorType = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
  DATA_ERROR: 'DATA_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR',
  OFFLINE_ERROR: 'OFFLINE_ERROR',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
} as const;

export type ErrorType = typeof ErrorType[keyof typeof ErrorType];

export interface AppError {
  type: ErrorType;
  message: string;
  details?: string;
  recoverable: boolean;
  userMessage: string;
  actionLabel?: string;
  action?: () => void;
}

export const createError = (
  type: ErrorType,
  message: string,
  details?: string,
  action?: () => void
): AppError => {
  const errorMap: Record<ErrorType, Omit<AppError, 'type' | 'message' | 'details' | 'action'>> = {
    [ErrorType.NETWORK_ERROR]: {
      recoverable: true,
      userMessage: 'Unable to connect to the server. Please check your internet connection.',
      actionLabel: 'Try Again',
    },
    [ErrorType.SERVER_ERROR]: {
      recoverable: true,
      userMessage: 'Our servers are experiencing issues. Please try again in a moment.',
      actionLabel: 'Retry',
    },
    [ErrorType.DATA_ERROR]: {
      recoverable: false,
      userMessage: 'We received unexpected data from the server. Please refresh the page.',
      actionLabel: 'Refresh Page',
    },
    [ErrorType.VALIDATION_ERROR]: {
      recoverable: false,
      userMessage: 'Please check your input and try again.',
    },
    [ErrorType.TIMEOUT_ERROR]: {
      recoverable: true,
      userMessage: 'The request took too long to complete. Please try again.',
      actionLabel: 'Try Again',
    },
    [ErrorType.OFFLINE_ERROR]: {
      recoverable: false,
      userMessage: 'You appear to be offline. Some features may not be available.',
    },
    [ErrorType.UNKNOWN_ERROR]: {
      recoverable: true,
      userMessage: 'Something unexpected happened. Please try again.',
      actionLabel: 'Try Again',
    },
  };

  return {
    type,
    message,
    details,
    action,
    ...errorMap[type],
  };
};

// Error classification utility
export const classifyError = (error: unknown): AppError => {
  // Network errors
  if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
    return createError(ErrorType.NETWORK_ERROR, 'Network request failed', error.message);
  }
  
  // Timeout errors
  if (error instanceof Error && error.message.includes('timeout')) {
    return createError(ErrorType.TIMEOUT_ERROR, 'Request timeout', error.message);
  }
  
  // HTTP errors
  if (error instanceof Response) {
    if (error.status >= 500) {
      return createError(
        ErrorType.SERVER_ERROR, 
        `Server error (${error.status})`,
        error.statusText
      );
    }
    if (error.status >= 400 && error.status < 500) {
      return createError(
        ErrorType.VALIDATION_ERROR,
        `Client error (${error.status})`,
        error.statusText
      );
    }
  }
  
  // Offline errors
  if (!navigator.onLine) {
    return createError(ErrorType.OFFLINE_ERROR, 'Device is offline');
  }
  
  // Unknown errors
  const message = error instanceof Error ? error.message : 'Unknown error occurred';
  return createError(ErrorType.UNKNOWN_ERROR, message, String(error));
};