
const islocal = false;

// export const WEBSITE_API_URL = islocal ? "http://127.0.0.1:8000/api" : "https://zodimithra.howincloud.com/api";
// export const MEDIA_URL = islocal ? "http://127.0.0.1:8000/storage" : "https://zodimithra.howincloud.com/storage";

export const WEBSITE_API_URL = islocal ? "http://zodiminds-backend.test/api" : "https://zodimithra.howincloud.com/api";
export const MEDIA_URL = islocal ? "http://zodiminds-backend.test/storage" : "https://zodimithra.howincloud.com/storage";

import axios from "axios";

const apiClient = axios.create({
  baseURL: WEBSITE_API_URL,
  headers: {
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use(
  async (config) => {
    try {
      const { store } = await import("@/store/index");
      const state = store.getState();
      const token = state.auth?.user?.token;

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.log(error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Prevent multiple simultaneous logouts when several requests 401 at once
let isHandling401 = false;

const handle401 = async () => {
  if (isHandling401) return;
  isHandling401 = true;
  try {
    const { store } = await import("@/store/index");
    const { logOut } = await import("@/store/auth/slice/auth-slice");
    const { toast } = await import("react-toastify");
    store.dispatch(logOut());
    toast.error("You have been logged in on another device. Please log in again.");
  } catch { }
  // Reset flag after navigation settles so future logins work correctly
  setTimeout(() => { isHandling401 = false; }, 5000);
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await handle401();
    }
    return Promise.reject(error);
  }
);

export default apiClient;

// astrologyApiClient now routes through the Laravel backend, which handles
// Prokerala OAuth token caching & proxying.
// The backend caches the token using Laravel Cache (TTL: 55 min) and
// auto-refreshes it on 401 responses.
export const astrologyApiClient = axios.create({
  baseURL: WEBSITE_API_URL,
  headers: {
    Accept: "application/json",
  },
});

astrologyApiClient.interceptors.request.use(
  async (config) => {
    try {
      const { store } = await import("@/store/index");
      const state = store.getState();
      const token = state.auth?.user?.token;

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.log(error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

astrologyApiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await handle401();
    }
    return Promise.reject(error);
  }
);
