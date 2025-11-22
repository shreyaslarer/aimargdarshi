import AsyncStorage from '@react-native-async-storage/async-storage';

// Auto-detect environment and use appropriate URL
// For Android emulator use: http://10.0.2.2:5000/api
// For iOS simulator use: http://localhost:5000/api
// For physical device use: http://YOUR_COMPUTER_IP:5000/api

// Try multiple URLs in order of preference
const POSSIBLE_URLS = [
  'http://10.188.58.16:5000/api',    // Physical device (your current network IP)
  'http://10.0.2.2:5000/api',        // Android emulator
  'http://localhost:5000/api',       // iOS simulator
];

const API_URL = POSSIBLE_URLS[0]; // Use first one by default

class ApiService {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async getHeaders(): Promise<HeadersInit> {
    const token = await AsyncStorage.getItem('token');
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  async get(endpoint: string) {
    const headers = await this.getHeaders();
    const url = `${this.baseURL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers,
      });
      return this.handleResponse(response);
    } catch (error) {
      // Silent fail for gamification endpoints
      if (endpoint.includes('/gamification/')) {
        throw error;
      }
      console.error(`❌ GET ${url} failed:`, error);
      throw error;
    }
  }

  async post(endpoint: string, data: any) {
    const headers = await this.getHeaders();
    const url = `${this.baseURL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(data),
      });
      return this.handleResponse(response);
    } catch (error) {
      // Silent fail for gamification endpoints
      if (endpoint.includes('/gamification/')) {
        throw error;
      }
      console.error(`❌ POST ${url} failed:`, error);
      throw error;
    }
  }

  async put(endpoint: string, data: any) {
    const headers = await this.getHeaders();
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
    });
    return this.handleResponse(response);
  }

  async delete(endpoint: string) {
    const headers = await this.getHeaders();
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'DELETE',
      headers,
    });
    return this.handleResponse(response);
  }

  private async handleResponse(response: Response) {
    const data = await response.json();
    if (!response.ok) {
      throw {
        response: {
          data,
          status: response.status,
        },
      };
    }
    return data;
  }

  // Test connection to backend
  async testConnection(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseURL.replace('/api', '')}/api/health`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      await response.json();
      return true;
    } catch (error) {
      return false;
    }
  }
}

const api = new ApiService(API_URL);

// Test connection on startup (silent)
api.testConnection().catch(() => {
  // Silent fail - app will work offline
});

export default api;
export { API_URL };
