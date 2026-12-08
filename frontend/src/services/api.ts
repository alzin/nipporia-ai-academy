import axios from 'axios';
import { store } from '../store/store';
import { clearAuth, setCSRFToken } from '../store/slices/authSlice';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

api.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const csrfToken = state.auth.csrfToken;

    if (
      csrfToken &&
      !['GET', 'HEAD', 'OPTIONS'].includes(config.method?.toUpperCase() || '')
    ) {
      config.headers['X-CSRF-Token'] = csrfToken;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

let isRefreshing = false;
let refreshSubscribers: ((token: string | null) => void)[] = [];

function subscribeTokenRefresh(cb: (token: string | null) => void) {
  refreshSubscribers.push(cb);
}

function onRefreshed(token: string | null) {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    const url: string = originalRequest?.url || '';
    const isAuthEndpoint = /\/auth\/(refresh|login|logout|check)/.test(url);

    if (error.response?.status === 401 && originalRequest && !originalRequest._retry && !isAuthEndpoint) {
      originalRequest._retry = true;

      if (!isRefreshing) {
        isRefreshing = true;

        try {
          const response = await axios.post(
            `${API_URL}/auth/refresh`,
            {},
            { withCredentials: true }
          );

          const newCsrfToken = response.data.csrfToken;

          store.dispatch(setCSRFToken(newCsrfToken));

          onRefreshed(newCsrfToken);

          return api(originalRequest);
        } catch (refreshError) {
          isRefreshing = false;
          onRefreshed(null);

          const wasAuthenticated = store.getState().auth.isAuthenticated;
          store.dispatch(clearAuth());
          if (wasAuthenticated && window.location.pathname !== '/login') {
            window.location.href = '/login';
          }
          return Promise.reject(error);
        } finally {
          isRefreshing = false;
        }
      }

      return new Promise((resolve, reject) => {
        subscribeTokenRefresh((newCsrfToken: string | null) => {
          if (!newCsrfToken) {
            reject(error);
            return;
          }
          originalRequest.headers['X-CSRF-Token'] = newCsrfToken;
          resolve(api(originalRequest));
        });
      });
    }

    if (error.response?.status === 403 && error.response?.data?.error === 'SUBSCRIPTION_REQUIRED') {
      error.isSubscriptionRequired = true;
      error.response.data = {
        ...error.response.data,
        error: 'メンバーになると使えます。',
        message: 'メンバーになると使えます。',
      };
    }

    return Promise.reject(error);
  }
);

export default api;
