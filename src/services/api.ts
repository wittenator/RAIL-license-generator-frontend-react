import { Domain, Restriction, Source } from '../types';
import { withRetry, CircuitBreaker } from '../utils/retry';
import { classifyError, ErrorType, AppError } from '../types/errors';

// API Configuration
const API_BASE_URL = '//api.generator.licenses.ai/api/v1/license/';

const API_ENDPOINTS = {
  restrictions: 'restriction/',
  domains: 'domain/',
  sources: 'source/',
  generate: '', // Base URL for license generation
} as const;

// Circuit breaker for API calls
const apiCircuitBreaker = new CircuitBreaker(5, 60000); // 5 failures, 1 minute recovery

// Enhanced fetch wrapper with better error handling
async function fetchWithCors<T>(url: string, options: RequestInit = {}): Promise<T> {
  const fetchFn = async () => {
    const response = await fetch(url, {
      method: 'GET',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
    
    if (!response.ok) {
      throw response; // Throw response object for better error classification
    }
    
    const data = await response.json();
    
    // Validate response structure
    if (data === null || data === undefined) {
      throw new Error('Received null or undefined response');
    }
    
    return data;
  };

  try {
    return await apiCircuitBreaker.execute(() => 
      withRetry(fetchFn, {
        maxAttempts: 3,
        baseDelay: 1000,
        maxDelay: 8000,
        timeoutMs: 15000,
      })
    );
  } catch (error) {
    // Re-throw classified error for better handling
    const classifiedError = classifyError(error);
    throw classifiedError;
  }
}

// Check if backend is available
export async function checkBackendAvailability(): Promise<boolean> {
  try {
    await fetchWithCors(API_BASE_URL + API_ENDPOINTS.domains);
    return true;
  } catch (error) {
    console.error('Backend unavailable:', error);
    return false;
  }
}

// Fetch all API data concurrently
export async function fetchAllData(): Promise<{
  domains: Domain[];
  restrictions: Restriction[];
  sources: Source[];
}> {
  try {
    const [domains, restrictions, sources] = await Promise.all([
      fetchWithCors<Domain[]>(API_BASE_URL + API_ENDPOINTS.domains),
      fetchWithCors<Restriction[]>(API_BASE_URL + API_ENDPOINTS.restrictions),
      fetchWithCors<Source[]>(API_BASE_URL + API_ENDPOINTS.sources),
    ]);
    
    return { domains, restrictions, sources };
  } catch (error) {
    console.error('Failed to fetch API data:', error);
    throw error;
  }
}

// Generate license
export async function generateLicense(licenseData: any): Promise<any> {
  try {
    return await fetchWithCors(API_BASE_URL + API_ENDPOINTS.generate, {
      method: 'POST',
      body: JSON.stringify(licenseData),
    });
  } catch (error) {
    console.error('Failed to generate license:', error);
    throw error;
  }
}

// Individual fetch functions for specific data
export async function fetchDomains(): Promise<Domain[]> {
  return fetchWithCors<Domain[]>(API_BASE_URL + API_ENDPOINTS.domains);
}

export async function fetchRestrictions(): Promise<Restriction[]> {
  return fetchWithCors<Restriction[]>(API_BASE_URL + API_ENDPOINTS.restrictions);
}

export async function fetchSources(): Promise<Source[]> {
  return fetchWithCors<Source[]>(API_BASE_URL + API_ENDPOINTS.sources);
}