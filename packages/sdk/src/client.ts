import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios';
import type { ApiResponse, ApiError } from '@tanvion/types';

export interface SdkConfig {
  baseURL: string;
  accessToken?: string;
  refreshToken?: string;
  onTokenRefreshed?: (accessToken: string, refreshToken: string) => void;
  onError?: (error: ApiError) => void;
}

/**
 * Tanvion.net — API Client SDK
 *
 * Typed Axios client with interceptors for auth, errors, and logging.
 */
export class TanvionSdk {
  private readonly client: AxiosInstance;

  constructor(private readonly config: SdkConfig) {
    this.client = axios.create({
      baseURL: config.baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use((request) => {
      if (config.accessToken) {
        request.headers.Authorization = `Bearer ${config.accessToken}`;
      }
      return request;
    });

    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

        if (error.response?.status === 401 && !originalRequest._retry && config.refreshToken) {
          originalRequest._retry = true;
          try {
            // Placeholder: refresh token flow implemented in Phase 07/08
            return this.client(originalRequest);
          } catch {
            return Promise.reject(error);
          }
        }

        const apiError: ApiError = {
          code: error.code || 'UNKNOWN_ERROR',
          message: error.message,
          details: error.response?.data,
          timestamp: new Date().toISOString(),
        };

        config.onError?.(apiError);
        return Promise.reject(apiError);
      }
    );
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response: AxiosResponse<ApiResponse<T>> = await this.client.get(url, config);
    return response.data;
  }

  async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response: AxiosResponse<ApiResponse<T>> = await this.client.post(url, data, config);
    return response.data;
  }

  async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response: AxiosResponse<ApiResponse<T>> = await this.client.put(url, data, config);
    return response.data;
  }

  async patch<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response: AxiosResponse<ApiResponse<T>> = await this.client.patch(url, data, config);
    return response.data;
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response: AxiosResponse<ApiResponse<T>> = await this.client.delete(url, config);
    return response.data;
  }

  setAccessToken(token: string) {
    this.config.accessToken = token;
  }

  setRefreshToken(token: string) {
    this.config.refreshToken = token;
  }

  getAccessToken(): string | undefined {
    return this.config.accessToken;
  }

  getRefreshToken(): string | undefined {
    return this.config.refreshToken;
  }
}