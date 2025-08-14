// Retry utility with exponential backoff and jitter

export interface RetryOptions {
  maxAttempts?: number;
  baseDelay?: number;
  maxDelay?: number;
  timeoutMs?: number;
  retryCondition?: (error: unknown) => boolean;
}

export interface RetryError extends Error {
  lastError: unknown;
  attempts: number;
}

// Add random jitter to prevent thundering herd
const addJitter = (delay: number): number => {
  return delay + Math.random() * 0.1 * delay;
};

// Check if error is retryable (network errors, 5xx, timeouts)
const isRetryableError = (error: unknown): boolean => {
  if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
    return true; // Network error
  }
  
  if (error instanceof Response) {
    return error.status >= 500 && error.status < 600; // Server errors
  }
  
  return false;
};

export async function withRetry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const {
    maxAttempts = 3,
    baseDelay = 1000,
    maxDelay = 10000,
    timeoutMs = 30000,
    retryCondition = isRetryableError,
  } = options;

  let lastError: unknown;
  
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      // Wrap with timeout
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error('Request timeout')), timeoutMs);
      });
      
      const result = await Promise.race([fn(), timeoutPromise]);
      return result;
    } catch (error) {
      lastError = error;
      
      // Don't retry on last attempt or non-retryable errors
      if (attempt === maxAttempts || !retryCondition(error)) {
        break;
      }
      
      // Calculate delay with exponential backoff and jitter
      const delay = Math.min(baseDelay * Math.pow(2, attempt - 1), maxDelay);
      const delayWithJitter = addJitter(delay);
      
      console.warn(`Attempt ${attempt} failed, retrying in ${delayWithJitter}ms:`, error);
      
      // Wait before retry
      await new Promise(resolve => setTimeout(resolve, delayWithJitter));
    }
  }
  
  // Create retry error with context
  const retryError: RetryError = new Error(
    `Failed after ${maxAttempts} attempts`
  ) as RetryError;
  retryError.lastError = lastError;
  retryError.attempts = maxAttempts;
  
  throw retryError;
}

// Utility for network status detection
export const getNetworkStatus = () => {
  return {
    online: navigator.onLine,
    connection: (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection,
  };
};

// Circuit breaker pattern for repeated failures
export class CircuitBreaker {
  private failures: number = 0;
  private lastFailureTime: number = 0;
  private state: 'CLOSED' | 'OPEN' | 'HALF_OPEN' = 'CLOSED';
  private failureThreshold: number;
  private recoveryTimeMs: number;
  
  constructor(
    failureThreshold: number = 5,
    recoveryTimeMs: number = 60000
  ) {
    this.failureThreshold = failureThreshold;
    this.recoveryTimeMs = recoveryTimeMs;
  }
  
  async execute<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === 'OPEN') {
      if (Date.now() - this.lastFailureTime < this.recoveryTimeMs) {
        throw new Error('Circuit breaker is OPEN');
      } else {
        this.state = 'HALF_OPEN';
      }
    }
    
    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }
  
  private onSuccess() {
    this.failures = 0;
    this.state = 'CLOSED';
  }
  
  private onFailure() {
    this.failures++;
    this.lastFailureTime = Date.now();
    
    if (this.failures >= this.failureThreshold) {
      this.state = 'OPEN';
    }
  }
  
  getState() {
    return {
      state: this.state,
      failures: this.failures,
      lastFailureTime: this.lastFailureTime,
    };
  }
}